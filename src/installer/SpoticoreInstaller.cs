using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Windows.Forms;

namespace SpoticoreInstaller
{
    internal class PatchStatus
    {
        public bool SpaExists;
        public bool IsPatched;
        public bool BackupExists;
        public bool StoreVersionDetected;
        public string SpaPath;
        public string BackupPath;
        public int LocalPluginCount;
        public string Summary;
    }

    internal static class SpoticorePatcher
    {
        private const string MarkerStart = "<!-- SPOTICORE_INJECTED:START -->";
        private const string MarkerEnd = "<!-- SPOTICORE_INJECTED:END -->";
        private const string LegacyMarkerStart = "<!-- SPOTCRAFT_INJECTED:START -->";
        private const string LegacyMarkerEnd = "<!-- SPOTCRAFT_INJECTED:END -->";

        public static string BaseDir
        {
            get { return AppDomain.CurrentDomain.BaseDirectory; }
        }

        public static string CoreCssPath
        {
            get { return Path.Combine(BaseDir, "src", "core", "spoticore.css"); }
        }

        public static string CoreJsPath
        {
            get { return Path.Combine(BaseDir, "src", "core", "spoticore.js"); }
        }

        public static string PluginsDir
        {
            get { return Path.Combine(BaseDir, "plugins"); }
        }

        public static string CommunityRegistryPath
        {
            get { return Path.Combine(BaseDir, "community", "registry.json"); }
        }

        public static string PreviewHtmlPath
        {
            get { return Path.Combine(BaseDir, "preview.html"); }
        }

        public static string DetectDefaultSpaPath()
        {
            string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            string classic = Path.Combine(appData, "Spotify", "Apps", "xpui.spa");
            if (File.Exists(classic)) return classic;

            string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string alt = Path.Combine(localAppData, "Spotify", "Apps", "xpui.spa");
            if (File.Exists(alt)) return alt;

            return classic;
        }

        public static bool IsMicrosoftStoreSpotifyInstalled()
        {
            try
            {
                string localPackages = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "Packages"
                );
                if (Directory.Exists(localPackages))
                {
                    string[] dirs = Directory.GetDirectories(localPackages, "SpotifyAB.SpotifyMusic*");
                    if (dirs.Length > 0) return true;
                }
            }
            catch { }
            return false;
        }

        public static List<string> GetLocalPluginFiles(string ext)
        {
            var result = new List<string>();
            if (!Directory.Exists(PluginsDir)) return result;
            string[] files = Directory.GetFiles(PluginsDir, "*" + ext, SearchOption.TopDirectoryOnly);
            Array.Sort(files, StringComparer.OrdinalIgnoreCase);
            result.AddRange(files);
            return result;
        }

        public static PatchStatus Inspect(string spaPath)
        {
            var st = new PatchStatus();
            st.SpaPath = spaPath;
            st.BackupPath = spaPath + ".spoticore.bak";
            st.SpaExists = File.Exists(spaPath);
            st.BackupExists = File.Exists(st.BackupPath);
            st.StoreVersionDetected = !st.SpaExists && IsMicrosoftStoreSpotifyInstalled();
            st.LocalPluginCount = GetLocalPluginFiles(".js").Count + GetLocalPluginFiles(".css").Count;

            if (!st.SpaExists)
            {
                if (st.StoreVersionDetected)
                {
                    st.Summary = "Microsoft Store Spotify algılandı (salt-okunur). Klasik Windows Spotify kurulumu gerekir.";
                }
                else
                {
                    st.Summary = "Spotify (xpui.spa) varsayılan konumda bulunamadı. Gözat ile seçebilirsin.";
                }
                return st;
            }

            try
            {
                st.IsPatched = IsSpaPatched(spaPath);
                if (st.IsPatched)
                {
                    st.Summary = "Spoticore Spotify içinde kurulu ve aktif.";
                }
                else if (st.BackupExists)
                {
                    st.Summary = "Spotify güncellenmiş görünüyor — tek tıkla Spoticore'ı yeniden uygula (ayarların korundu).";
                }
                else
                {
                    st.Summary = "Klasik Spotify bulundu — Spoticore kurulumuna hazır.";
                }
            }
            catch (Exception ex)
            {
                st.Summary = "xpui.spa okunurken hata: " + ex.Message;
            }
            return st;
        }

        private static bool IsSpaPatched(string spaPath)
        {
            using (var fs = new FileStream(spaPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
            using (var zip = new ZipArchive(fs, ZipArchiveMode.Read))
            {
                ZipArchiveEntry entry = zip.GetEntry("index.html");
                if (entry == null) return false;
                using (var sr = new StreamReader(entry.Open(), Encoding.UTF8))
                {
                    string html = sr.ReadToEnd();
                    return html.IndexOf(MarkerStart, StringComparison.Ordinal) >= 0 ||
                           html.IndexOf(LegacyMarkerStart, StringComparison.Ordinal) >= 0;
                }
            }
        }

        private static string StripExistingMarkers(string html)
        {
            string p1 = Regex.Escape(MarkerStart) + ".*?" + Regex.Escape(MarkerEnd);
            string p2 = Regex.Escape(LegacyMarkerStart) + ".*?" + Regex.Escape(LegacyMarkerEnd);
            html = Regex.Replace(html, p1, "", RegexOptions.Singleline);
            return Regex.Replace(html, p2, "", RegexOptions.Singleline);
        }

        private static string BuildUserPluginsJs()
        {
            var sb = new StringBuilder();
            sb.AppendLine("/* Spoticore Bundled Local User Plugins (JS) */");
            List<string> files = GetLocalPluginFiles(".js");
            foreach (string file in files)
            {
                string name = Path.GetFileName(file);
                string code = File.ReadAllText(file, Encoding.UTF8);
                sb.AppendLine("/* --- " + name + " --- */");
                sb.AppendLine("try {");
                sb.AppendLine(code);
                sb.AppendLine("} catch (err) { console.error('[Spoticore Plugin Error: " + name.Replace("'", "") + "]', err); }");
            }
            return sb.ToString();
        }

        private static string BuildUserPluginsCss()
        {
            var sb = new StringBuilder();
            sb.AppendLine("/* Spoticore Bundled Local User Plugins (CSS) */");
            List<string> files = GetLocalPluginFiles(".css");
            foreach (string file in files)
            {
                string name = Path.GetFileName(file);
                sb.AppendLine("/* --- " + name + " --- */");
                sb.AppendLine(File.ReadAllText(file, Encoding.UTF8));
            }
            return sb.ToString();
        }

        private static string BuildCommunityJs()
        {
            if (File.Exists(CommunityRegistryPath))
            {
                string rawJson = File.ReadAllText(CommunityRegistryPath, Encoding.UTF8);
                return "/* Spoticore Bundled Community Catalog */\nwindow.__SPOTICORE_COMMUNITY__ = " + rawJson + ";\n";
            }
            return "window.__SPOTICORE_COMMUNITY__ = { items: [] };\n";
        }

        private static void WriteZipEntry(ZipArchive zip, string entryName, string content)
        {
            ZipArchiveEntry existing = zip.GetEntry(entryName);
            if (existing != null) existing.Delete();
            ZipArchiveEntry created = zip.CreateEntry(entryName, CompressionLevel.Optimal);
            using (var sw = new StreamWriter(created.Open(), new UTF8Encoding(false)))
            {
                sw.Write(content);
            }
        }

        public static void Install(string spaPath, Action<string> log)
        {
            if (string.IsNullOrEmpty(spaPath) || !File.Exists(spaPath))
                throw new FileNotFoundException("xpui.spa bulunamadı: " + spaPath);
            if (!File.Exists(CoreCssPath))
                throw new FileNotFoundException("spoticore.css bulunamadı: " + CoreCssPath);
            if (!File.Exists(CoreJsPath))
                throw new FileNotFoundException("spoticore.js bulunamadı: " + CoreJsPath);

            string backupPath = spaPath + ".spoticore.bak";
            string legacyBackupPath = spaPath + ".spotcraft.bak";
            string tempPath = spaPath + ".spoticore.tmp";

            if (!File.Exists(backupPath) && File.Exists(legacyBackupPath))
            {
                log("Önceki yedek Spoticore yedeğine aktarılıyor -> " + Path.GetFileName(backupPath));
                File.Copy(legacyBackupPath, backupPath, true);
            }

            bool currentlyPatched = IsSpaPatched(spaPath);
            if (!currentlyPatched)
            {
                log("Orijinal xpui.spa yedekleniyor -> " + Path.GetFileName(backupPath));
                File.Copy(spaPath, backupPath, true);
            }
            else if (!File.Exists(backupPath))
            {
                log("Uyarı: Yedek bulunamadı, mevcut paket temizlenerek güncelleniyor.");
            }
            else
            {
                log("Mevcut temiz yedek kullanılıyor (güncelleme modu).");
            }

            string sourceZip = File.Exists(backupPath) ? backupPath : spaPath;
            File.Copy(sourceZip, tempPath, true);

            try
            {
                string coreCss = File.ReadAllText(CoreCssPath, Encoding.UTF8);
                string coreJs = File.ReadAllText(CoreJsPath, Encoding.UTF8);
                string commJs = BuildCommunityJs();
                string userJs = BuildUserPluginsJs();
                string userCss = BuildUserPluginsCss();

                int jsCount = GetLocalPluginFiles(".js").Count;
                int cssCount = GetLocalPluginFiles(".css").Count;
                log(string.Format("Çekirdek dosyalar ve {0} yerel eklenti (.js/.css) paketleniyor...", jsCount + cssCount));

                using (var zip = ZipFile.Open(tempPath, ZipArchiveMode.Update))
                {
                    ZipArchiveEntry indexEntry = zip.GetEntry("index.html");
                    if (indexEntry == null)
                        throw new InvalidDataException("xpui.spa içinde index.html bulunamadı.");

                    string html;
                    using (var sr = new StreamReader(indexEntry.Open(), Encoding.UTF8))
                    {
                        html = sr.ReadToEnd();
                    }

                    html = StripExistingMarkers(html);

                    string headInject =
                        MarkerStart +
                        "<link rel=\"stylesheet\" href=\"spoticore.css\">" +
                        "<link rel=\"stylesheet\" href=\"spoticore-user-plugins.css\">" +
                        MarkerEnd;

                    string bodyInject =
                        MarkerStart +
                        "<script defer src=\"spoticore-community.js\"></script>" +
                        "<script defer src=\"spoticore.js\"></script>" +
                        "<script defer src=\"spoticore-user-plugins.js\"></script>" +
                        MarkerEnd;

                    int headIdx = html.IndexOf("</head>", StringComparison.OrdinalIgnoreCase);
                    if (headIdx >= 0)
                    {
                        html = html.Insert(headIdx, headInject);
                    }
                    else
                    {
                        html = headInject + html;
                    }

                    int bodyIdx = html.IndexOf("</body>", StringComparison.OrdinalIgnoreCase);
                    if (bodyIdx >= 0)
                    {
                        html = html.Insert(bodyIdx, bodyInject);
                    }
                    else
                    {
                        html = html + bodyInject;
                    }

                    WriteZipEntry(zip, "index.html", html);
                    WriteZipEntry(zip, "spoticore.css", coreCss);
                    WriteZipEntry(zip, "spoticore.js", coreJs);
                    WriteZipEntry(zip, "spoticore-community.js", commJs);
                    WriteZipEntry(zip, "spoticore-user-plugins.css", userCss);
                    WriteZipEntry(zip, "spoticore-user-plugins.js", userJs);
                }

                // Verify integrity before replacing
                log("Paket bütünlüğü doğrulanıyor...");
                using (var verifyZip = ZipFile.OpenRead(tempPath))
                {
                    if (verifyZip.GetEntry("index.html") == null ||
                        verifyZip.GetEntry("spoticore.js") == null ||
                        verifyZip.GetEntry("spoticore.css") == null)
                    {
                        throw new InvalidDataException("Doğrulama başarısız: gerekli girdiler eksik.");
                    }
                }

                File.Copy(tempPath, spaPath, true);
                File.Delete(tempPath);
                log("Tamamlandı! Spoticore başarıyla Spotify içine kuruldu.");
            }
            catch
            {
                if (File.Exists(tempPath))
                {
                    try { File.Delete(tempPath); } catch { }
                }
                throw;
            }
        }

        public static void Restore(string spaPath, Action<string> log)
        {
            string backupPath = spaPath + ".spoticore.bak";
            if (!File.Exists(backupPath))
                throw new FileNotFoundException("Yedek dosyası bulunamadı: " + backupPath);

            log("Yedek bütünlüğü doğrulanıyor...");
            using (var verifyZip = ZipFile.OpenRead(backupPath))
            {
                if (verifyZip.GetEntry("index.html") == null)
                    throw new InvalidDataException("Yedek arşivi geçersiz görünüyor.");
            }

            File.Copy(backupPath, spaPath, true);
            log("Orijinal xpui.spa başarıyla geri yüklendi.");
        }

        public static string CloseSpotifyIfRunning(Action<string> log)
        {
            string exePath = null;
            Process[] procs = Process.GetProcessesByName("Spotify");
            if (procs.Length == 0) return null;

            log("Açık Spotify penceresi güvenli şekilde kapatılıyor...");
            foreach (Process p in procs)
            {
                try
                {
                    if (exePath == null && p.MainModule != null)
                        exePath = p.MainModule.FileName;
                }
                catch { }
                try
                {
                    if (!p.HasExited) p.CloseMainWindow();
                }
                catch { }
            }

            Thread.Sleep(1200);
            foreach (Process p in Process.GetProcessesByName("Spotify"))
            {
                try
                {
                    if (!p.HasExited)
                    {
                        p.Kill();
                        p.WaitForExit(3000);
                    }
                }
                catch { }
            }
            Thread.Sleep(400);
            return exePath;
        }

        public static void LaunchSpotify(string knownExePath, string spaPath, Action<string> log)
        {
            string exe = knownExePath;
            if (string.IsNullOrEmpty(exe) || !File.Exists(exe))
            {
                try
                {
                    DirectoryInfo appsDir = Directory.GetParent(spaPath);
                    if (appsDir != null && appsDir.Parent != null)
                    {
                        string candidate = Path.Combine(appsDir.Parent.FullName, "Spotify.exe");
                        if (File.Exists(candidate)) exe = candidate;
                    }
                }
                catch { }
            }
            if (!string.IsNullOrEmpty(exe) && File.Exists(exe))
            {
                log("Spotify yeniden başlatılıyor...");
                Process.Start(new ProcessStartInfo(exe) { UseShellExecute = true });
            }
        }
    }

    internal class MainForm : Form
    {
        private TextBox txtSpaPath;
        private Label lblStatus;
        private Label lblPluginsInfo;
        private CheckBox chkRestart;
        private TextBox txtLog;
        private Button btnInstall;
        private Button btnRestore;

        private readonly Color BgDark = Color.FromArgb(13, 17, 26);
        private readonly Color SurfaceDark = Color.FromArgb(22, 28, 42);
        private readonly Color TextLight = Color.FromArgb(241, 245, 249);
        private readonly Color TextMuted = Color.FromArgb(148, 163, 184);
        private readonly Color AccentGreen = Color.FromArgb(34, 197, 94);
        private readonly Color AccentBorder = Color.FromArgb(46, 58, 82);

        public MainForm()
        {
            Text = "Spoticore — Spotify İçi Eklenti & Tema Kurulumu";
            Size = new Size(680, 560);
            MinimumSize = new Size(640, 520);
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = BgDark;
            ForeColor = TextLight;
            Font = new Font("Segoe UI", 9.5f);

            BuildUI();
            txtSpaPath.Text = SpoticorePatcher.DetectDefaultSpaPath();
            RefreshStatus();
        }

        private void BuildUI()
        {
            // Header
            var pnlHeader = new Panel { Dock = DockStyle.Top, Height = 76, BackColor = Color.FromArgb(17, 22, 34), Padding = new Padding(20, 14, 20, 10) };
            var lblTitle = new Label
            {
                Text = "✦ Spoticore Kurulum & Eklenti Yöneticisi",
                Font = new Font("Segoe UI", 14f, FontStyle.Bold),
                ForeColor = AccentGreen,
                AutoSize = true,
                Location = new Point(20, 13)
            };
            var lblSub = new Label
            {
                Text = "Spotify'ın kendi içine yerleşen canlı tema, düzen ve kişisel eklenti merkezi (Crack içermez, %100 geri alınabilir)",
                Font = new Font("Segoe UI", 8.8f),
                ForeColor = TextMuted,
                AutoSize = true,
                Location = new Point(22, 43)
            };
            pnlHeader.Controls.Add(lblTitle);
            pnlHeader.Controls.Add(lblSub);
            Controls.Add(pnlHeader);

            // Content
            var pnlMain = new Panel { Dock = DockStyle.Fill, Padding = new Padding(20, 14, 20, 16) };
            Controls.Add(pnlMain);
            pnlMain.BringToFront();

            // Path row
            var lblPath = new Label { Text = "Spotify Arayüz Paketi (xpui.spa):", ForeColor = TextMuted, AutoSize = true, Location = new Point(20, 12) };
            txtSpaPath = new TextBox
            {
                Location = new Point(20, 34),
                Width = 515,
                BackColor = SurfaceDark,
                ForeColor = TextLight,
                BorderStyle = BorderStyle.FixedSingle,
                Font = new Font("Consolas", 9.2f)
            };
            txtSpaPath.TextChanged += delegate { RefreshStatus(); };

            var btnBrowse = CreateButton("Gözat...", new Point(544, 32), new Size(96, 28), SurfaceDark, TextLight);
            btnBrowse.Click += delegate
            {
                using (var dlg = new OpenFileDialog())
                {
                    dlg.Filter = "Spotify SPA Paketi (xpui.spa)|xpui.spa|Tüm Dosyalar|*.*";
                    dlg.Title = "xpui.spa dosyasını seç";
                    if (dlg.ShowDialog() == DialogResult.OK)
                    {
                        txtSpaPath.Text = dlg.FileName;
                        RefreshStatus();
                    }
                }
            };

            // Status card
            var pnlStatus = new Panel
            {
                Location = new Point(20, 74),
                Size = new Size(620, 82),
                BackColor = SurfaceDark,
                BorderStyle = BorderStyle.FixedSingle
            };
            lblStatus = new Label
            {
                Location = new Point(14, 12),
                Size = new Size(590, 38),
                ForeColor = TextLight,
                Font = new Font("Segoe UI", 9.5f, FontStyle.Bold)
            };
            lblPluginsInfo = new Label
            {
                Location = new Point(14, 52),
                Size = new Size(590, 22),
                ForeColor = TextMuted,
                Font = new Font("Segoe UI", 8.8f)
            };
            pnlStatus.Controls.Add(lblStatus);
            pnlStatus.Controls.Add(lblPluginsInfo);

            // Restart checkbox
            chkRestart = new CheckBox
            {
                Text = "Kurulum / geri yükleme sırasında Spotify'ı otomatik kapatıp yeniden başlat",
                Checked = true,
                AutoSize = true,
                ForeColor = TextLight,
                Location = new Point(20, 168)
            };

            // Primary buttons
            btnInstall = CreateButton("✦ Spoticore'ı Spotify'a Kur / Eklentileri Eşitle", new Point(20, 200), new Size(370, 42), AccentGreen, Color.FromArgb(4, 22, 10));
            btnInstall.Font = new Font("Segoe UI", 10f, FontStyle.Bold);
            btnInstall.Click += OnInstallClick;

            btnRestore = CreateButton("↺ Orijinal Spotify'a Dön", new Point(402, 200), new Size(238, 42), Color.FromArgb(55, 29, 36), Color.FromArgb(252, 165, 165));
            btnRestore.Font = new Font("Segoe UI", 9.5f, FontStyle.Bold);
            btnRestore.Click += OnRestoreClick;

            // Secondary buttons
            var btnPreview = CreateButton("🌐 Tarayıcıda Canlı Önizle (Spotify'a Dokunmadan Dene)", new Point(20, 252), new Size(370, 34), SurfaceDark, TextLight);
            btnPreview.Click += delegate
            {
                if (File.Exists(SpoticorePatcher.PreviewHtmlPath))
                {
                    Process.Start(new ProcessStartInfo(SpoticorePatcher.PreviewHtmlPath) { UseShellExecute = true });
                    AppendLog("Tarayıcı önizlemesi açıldı: preview.html");
                }
                else
                {
                    MessageBox.Show("preview.html bulunamadı.", "Spoticore", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                }
            };

            var btnPlugins = CreateButton("📁 plugins/ Klasörünü Aç", new Point(402, 252), new Size(238, 34), SurfaceDark, TextLight);
            btnPlugins.Click += delegate
            {
                Directory.CreateDirectory(SpoticorePatcher.PluginsDir);
                Process.Start(new ProcessStartInfo(SpoticorePatcher.PluginsDir) { UseShellExecute = true });
            };

            // Log output
            var lblLog = new Label { Text = "İşlem Günlüğü:", ForeColor = TextMuted, AutoSize = true, Location = new Point(20, 298) };
            txtLog = new TextBox
            {
                Location = new Point(20, 320),
                Size = new Size(620, 120),
                Multiline = true,
                ReadOnly = true,
                ScrollBars = ScrollBars.Vertical,
                BackColor = Color.FromArgb(9, 12, 19),
                ForeColor = Color.FromArgb(134, 239, 172),
                BorderStyle = BorderStyle.FixedSingle,
                Font = new Font("Consolas", 8.8f)
            };

            pnlMain.Controls.AddRange(new Control[]
            {
                lblPath, txtSpaPath, btnBrowse, pnlStatus, chkRestart,
                btnInstall, btnRestore, btnPreview, btnPlugins, lblLog, txtLog
            });
        }

        private Button CreateButton(string text, Point loc, Size size, Color bg, Color fg)
        {
            var btn = new Button
            {
                Text = text,
                Location = loc,
                Size = size,
                BackColor = bg,
                ForeColor = fg,
                FlatStyle = FlatStyle.Flat,
                Cursor = Cursors.Hand
            };
            btn.FlatAppearance.BorderColor = AccentBorder;
            btn.FlatAppearance.BorderSize = 1;
            return btn;
        }

        private void AppendLog(string msg)
        {
            string line = "[" + DateTime.Now.ToString("HH:mm:ss") + "] " + msg;
            txtLog.AppendText(line + Environment.NewLine);
        }

        private void RefreshStatus()
        {
            PatchStatus st = SpoticorePatcher.Inspect(txtSpaPath.Text.Trim());
            lblStatus.Text = (st.IsPatched ? "● " : (st.SpaExists ? "◆ " : "○ ")) + st.Summary;
            lblStatus.ForeColor = st.IsPatched ? AccentGreen : (st.SpaExists ? Color.FromArgb(56, 189, 248) : Color.FromArgb(250, 204, 21));
            lblPluginsInfo.Text = string.Format(
                "Yerel eklentiler (plugins/): {0} dosya   |   Yedek: {1}",
                st.LocalPluginCount,
                st.BackupExists ? "Var (Güvende)" : "Kurulumda otomatik alınacak"
            );
            btnInstall.Enabled = st.SpaExists;
            btnRestore.Enabled = st.SpaExists && st.BackupExists;
        }

        private void OnInstallClick(object sender, EventArgs e)
        {
            string spa = txtSpaPath.Text.Trim();
            try
            {
                string spotifyExe = null;
                if (chkRestart.Checked)
                {
                    spotifyExe = SpoticorePatcher.CloseSpotifyIfRunning(AppendLog);
                }
                SpoticorePatcher.Install(spa, AppendLog);
                if (chkRestart.Checked)
                {
                    SpoticorePatcher.LaunchSpotify(spotifyExe, spa, AppendLog);
                }
                RefreshStatus();
                MessageBox.Show(
                    "Spoticore Spotify içine kuruldu!\n\nSpotify açıldığında üst çubuktaki '✦ Spoticore' butonuna tıklayabilir veya Alt+M kısayolunu kullanabilirsin.",
                    "Spoticore Kuruldu",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
            }
            catch (Exception ex)
            {
                AppendLog("HATA: " + ex.Message);
                MessageBox.Show("Kurulum sırasında hata oluştu:\n" + ex.Message, "Spoticore Hata", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void OnRestoreClick(object sender, EventArgs e)
        {
            string spa = txtSpaPath.Text.Trim();
            try
            {
                string spotifyExe = null;
                if (chkRestart.Checked)
                {
                    spotifyExe = SpoticorePatcher.CloseSpotifyIfRunning(AppendLog);
                }
                SpoticorePatcher.Restore(spa, AppendLog);
                if (chkRestart.Checked)
                {
                    SpoticorePatcher.LaunchSpotify(spotifyExe, spa, AppendLog);
                }
                RefreshStatus();
                MessageBox.Show("Orijinal Spotify arayüzü geri yüklendi.", "Spoticore", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                AppendLog("HATA: " + ex.Message);
                MessageBox.Show("Geri yükleme hatası:\n" + ex.Message, "Spoticore Hata", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }

    internal static class Program
    {
        [STAThread]
        private static int Main(string[] args)
        {
            if (args != null && args.Length > 0)
            {
                return RunCli(args);
            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new MainForm());
            return 0;
        }

        private static int RunCli(string[] args)
        {
            try { Console.OutputEncoding = Encoding.UTF8; } catch { }
            string action = "status";
            string spaPath = SpoticorePatcher.DetectDefaultSpaPath();

            for (int i = 0; i < args.Length; i++)
            {
                string a = args[i].ToLowerInvariant();
                if (a == "--install") action = "install";
                else if (a == "--restore") action = "restore";
                else if (a == "--status") action = "status";
                else if (a == "--spa" && i + 1 < args.Length) { spaPath = args[++i]; }
            }

            try
            {
                if (action == "status")
                {
                    PatchStatus st = SpoticorePatcher.Inspect(spaPath);
                    Console.WriteLine("SPA_PATH=" + st.SpaPath);
                    Console.WriteLine("EXISTS=" + st.SpaExists);
                    Console.WriteLine("PATCHED=" + st.IsPatched);
                    Console.WriteLine("BACKUP=" + st.BackupExists);
                    Console.WriteLine("PLUGINS=" + st.LocalPluginCount);
                    Console.WriteLine("SUMMARY=" + st.Summary);
                    return 0;
                }
                if (action == "install")
                {
                    SpoticorePatcher.Install(spaPath, Console.WriteLine);
                    return 0;
                }
                if (action == "restore")
                {
                    SpoticorePatcher.Restore(spaPath, Console.WriteLine);
                    return 0;
                }
                Console.Error.WriteLine("Bilinmeyen komut. Kullanım: --install | --restore | --status [--spa <yol>]");
                return 1;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("ERROR: " + ex.Message);
                return 1;
            }
        }
    }
}
