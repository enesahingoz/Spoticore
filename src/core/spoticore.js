/**
 * Spoticore v1.0.0 — In-Spotify Personal Customization & Plugin Studio
 * Strictly visual, layout, theme, and personal UX customization.
 */
(function () {
  "use strict";

  if (window.__SPOTICORE_LOADED__) return;
  window.__SPOTICORE_LOADED__ = true;

  var STORAGE_KEY = "spoticore_state_v1";
  var DB_NAME = "SpoticoreDB";
  var DB_STORE = "assets";

  /* ========================================================================
     1. THEME PRESETS & DEFAULT STATE
     ======================================================================== */

  var PRESETS = {
    "midnight-glass": {
      name: "Gece Yarısı Cam",
      active: true,
      colors: {
        bgMain: "#0b0f19",
        bgSidebar: "#070a12",
        bgCard: "#141b2d",
        bgElevated: "#1c253d",
        bgPlayer: "#090d16",
        accent: "#22c55e",
        accent2: "#38bdf8",
        textMain: "#f1f5f9",
        textMuted: "#94a3b8",
        border: "#25314d"
      },
      gradient: "radial-gradient(circle at 15% 15%, rgba(34,197,94,0.16), transparent 45%), radial-gradient(circle at 85% 85%, rgba(56,189,248,0.16), transparent 50%)",
      glassAlpha: 0.78,
      radius: 14,
      cardRadius: 16
    },
    "crimson-noir": {
      name: "Kızıl Kadife",
      active: true,
      colors: {
        bgMain: "#12090d",
        bgSidebar: "#0c0508",
        bgCard: "#211118",
        bgElevated: "#2e1822",
        bgPlayer: "#0f070b",
        accent: "#f43f5e",
        accent2: "#fb923c",
        textMain: "#fff1f2",
        textMuted: "#cfa3b0",
        border: "#3d1e2b"
      },
      gradient: "radial-gradient(circle at 20% 20%, rgba(244,63,94,0.18), transparent 48%), radial-gradient(circle at 80% 75%, rgba(251,146,60,0.14), transparent 52%)",
      glassAlpha: 0.80,
      radius: 14,
      cardRadius: 16
    },
    "nordic-frost": {
      name: "Nordic Buz",
      active: true,
      colors: {
        bgMain: "#111824",
        bgSidebar: "#0d131d",
        bgCard: "#1b2638",
        bgElevated: "#243248",
        bgPlayer: "#0e1520",
        accent: "#5eead4",
        accent2: "#60a5fa",
        textMain: "#ecfeff",
        textMuted: "#94b0c7",
        border: "#2a3b55"
      },
      gradient: "radial-gradient(circle at 25% 10%, rgba(94,234,212,0.14), transparent 50%), radial-gradient(circle at 85% 90%, rgba(96,165,250,0.15), transparent 50%)",
      glassAlpha: 0.82,
      radius: 12,
      cardRadius: 14
    },
    "cyber-neon": {
      name: "Siber Neon",
      active: true,
      colors: {
        bgMain: "#090614",
        bgSidebar: "#06030d",
        bgCard: "#160f2e",
        bgElevated: "#211642",
        bgPlayer: "#080512",
        accent: "#e879f9",
        accent2: "#22d3ee",
        textMain: "#faf5ff",
        textMuted: "#b6a3d6",
        border: "#3b2369"
      },
      gradient: "radial-gradient(circle at 18% 22%, rgba(232,121,249,0.22), transparent 46%), radial-gradient(circle at 82% 82%, rgba(34,211,238,0.20), transparent 48%)",
      glassAlpha: 0.74,
      radius: 10,
      cardRadius: 12
    },
    "matcha-zen": {
      name: "Orman Huzuru",
      active: true,
      colors: {
        bgMain: "#0e1410",
        bgSidebar: "#090e0b",
        bgCard: "#18231b",
        bgElevated: "#213026",
        bgPlayer: "#0b100d",
        accent: "#86efac",
        accent2: "#bef264",
        textMain: "#f0fdf4",
        textMuted: "#9db8a6",
        border: "#283c2e"
      },
      gradient: "radial-gradient(circle at 15% 80%, rgba(134,239,172,0.15), transparent 50%), radial-gradient(circle at 85% 20%, rgba(190,242,100,0.10), transparent 45%)",
      glassAlpha: 0.84,
      radius: 16,
      cardRadius: 18
    },
    "sunset-amber": {
      name: "Gün Batımı",
      active: true,
      colors: {
        bgMain: "#160d18",
        bgSidebar: "#100912",
        bgCard: "#26162a",
        bgElevated: "#341e3a",
        bgPlayer: "#130b15",
        accent: "#fbbf24",
        accent2: "#f472b6",
        textMain: "#fffbeb",
        textMuted: "#cbb1c9",
        border: "#44284b"
      },
      gradient: "radial-gradient(circle at 20% 20%, rgba(251,191,36,0.16), transparent 45%), radial-gradient(circle at 80% 80%, rgba(244,114,182,0.18), transparent 52%)",
      glassAlpha: 0.80,
      radius: 16,
      cardRadius: 18
    },
    "pure-amoled": {
      name: "Saf AMOLED",
      active: true,
      colors: {
        bgMain: "#000000",
        bgSidebar: "#000000",
        bgCard: "#0c0c0f",
        bgElevated: "#141419",
        bgPlayer: "#000000",
        accent: "#1ed760",
        accent2: "#ffffff",
        textMain: "#ffffff",
        textMuted: "#8b8b96",
        border: "#1d1d24"
      },
      gradient: "none",
      glassAlpha: 0.96,
      radius: 10,
      cardRadius: 12
    },
    "original": {
      name: "Spotify Orijinal",
      active: false,
      colors: {
        bgMain: "#121212",
        bgSidebar: "#000000",
        bgCard: "#181818",
        bgElevated: "#242424",
        bgPlayer: "#000000",
        accent: "#1ed760",
        accent2: "#1ed760",
        textMain: "#ffffff",
        textMuted: "#b3b3b3",
        border: "#282828"
      },
      gradient: "none",
      glassAlpha: 1,
      radius: 8,
      cardRadius: 8
    }
  };

  function createDefaultState() {
    return {
      version: 1,
      personal: {
        displayName: "Kullanıcı",
        greeting: "Hoş geldin",
        motto: "Kendi müziğin, kendi tarzın.",
        avatarEmoji: "🎧"
      },
      studio: {
        mode: "page", // page (in-Spotify tab) | drawer | modal
        opacity: 0.97,
        triggerMode: "topbar", // topbar | shortcut
        activeTab: "community",
        lang: "tr" // tr | en | ru
      },
      theme: {
        active: true,
        preset: "midnight-glass",
        surfaceMode: "acrylic", // solid | glass | acrylic | mica | transparent | neon-glass
        colors: Object.assign({}, PRESETS["midnight-glass"].colors),
        wallpaperType: "gallery", // none | gallery | album | local | url | custom-gradient | gradient
        wallpaperGalleryId: "aurora-mesh",
        wallpaperUrl: "",
        wallpaperGradient: PRESETS["midnight-glass"].gradient,
        gradColor1: "#0b1120",
        gradColor2: "#164e63",
        gradColor3: "#3b0764",
        gradAngle: 135,
        bgFit: "cover", // cover | contain | repeat
        bgBlur: 14,
        bgDim: 0.44,
        bgBright: 1.0,
        bgContrast: 1.05,
        bgSat: 1.25,
        bgAnimated: true,
        glassAlpha: 0.56,
        alphaSidebar: 0.50,
        alphaMain: 0.54,
        alphaCard: 0.48,
        alphaPlayer: 0.66,
        panelBlur: 26,
        panelSat: 1.65,
        acrylicNoise: 0.08,
        glassRim: true,
        shadowDepth: 0.36,
        fontFamily: "inherit",
        customFont: "",
        fontScale: 1,
        radius: 14,
        cardRadius: 16,
        buttonShape: "pill", // pill | soft | sharp
        coverShape: "soft",  // soft | sharp | circle
        borderWidth: 1,
        sidebarGap: 8,
        customSidebarWidth: false,
        sidebarWidth: 270,
        winOpacity: 100,
        winBackdrop: "default" // default | acrylic | mica
      },
      layout: {
        playerStyle: "floating", // classic | floating | pill | compact | top
        density: "normal", // compact | normal | spacious
        scrollbar: "thin", // default | hidden | thin | accent
        hideBell: false,
        hideInstall: true,
        hideRight: false,
        hideFriends: false
      },
      plugins: {
        chameleon: { enabled: true, mode: "glow", opacity: 0.28 },
        vinyl: { enabled: true, speed: 14, centerHole: true },
        cinema: { enabled: true, showClock: true, vinylArt: true, showTopbarBtn: false },
        equalizer: { enabled: true, bars: 6 },
        personalBar: { enabled: false, showClock: true, showPomodoro: true },
        commandPalette: { enabled: true },
        smoothMotion: { enabled: true },
        coverLightbox: { enabled: true }
      },
      hiddenSelectors: [],
      customCSS: "/* Kendi özel CSS kurallarını buraya yazabilirsin — anında canlı uygulanır */\n",
      customPlugins: [],
      localPluginStates: {},
      profiles: {},
      community: {
        starredIds: [],
        userItems: [],
        remoteSources: [],
        bridgeUrl: "http://127.0.0.1:47891"
      }
    };
  }

  /* ========================================================================
     2. STATE & STORAGE HELPERS (localStorage + IndexedDB for Wallpapers)
     ======================================================================== */

  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    Object.keys(source).forEach(function (key) {
      var val = source[key];
      if (val && typeof val === "object" && !Array.isArray(val) && target[key] && typeof target[key] === "object" && !Array.isArray(target[key])) {
        deepMerge(target[key], val);
      } else {
        target[key] = val;
      }
    });
    return target;
  }

  function loadState() {
    var def = createDefaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("spotcraft_state_v1");
      if (raw) {
        var parsed = JSON.parse(raw);
        var merged = deepMerge(def, parsed);
        // Clean migration to native in-Spotify Tab + clickable Store icon next to Home (no floating button)
        if (!merged._migratedTabViewV3) {
          merged._migratedTabViewV3 = true;
          merged._migratedStoreIconV2 = true;
          merged.studio.mode = "page";
          merged.studio.triggerMode = "topbar";
          merged.plugins.personalBar.enabled = false;
          merged.plugins.cinema.showTopbarBtn = false;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch (e2) { /* ignore */ }
        }
        return merged;
      }
    } catch (e) {
      console.warn("[Spoticore] State okunamadı, varsayılan yükleniyor:", e);
    }
    def._migratedStoreIconV2 = true;
    def._migratedTabViewV3 = true;
    return def;
  }

  var state = loadState();
  var cachedLocalWallpaper = "";

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("[Spoticore] State kaydedilemedi:", e);
    }
  }

  function openAssetDB(cb) {
    if (!window.indexedDB) return cb(null);
    try {
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function (ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE);
        }
      };
      req.onsuccess = function () { cb(req.result); };
      req.onerror = function () { cb(null); };
    } catch (e) {
      cb(null);
    }
  }

  function saveWallpaperToDB(dataUrl, cb) {
    cachedLocalWallpaper = dataUrl || "";
    openAssetDB(function (db) {
      if (!db) { if (cb) cb(false); return; }
      try {
        var tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).put(dataUrl, "wallpaper");
        tx.oncomplete = function () { if (cb) cb(true); };
        tx.onerror = function () { if (cb) cb(false); };
      } catch (e) {
        if (cb) cb(false);
      }
    });
  }

  function loadWallpaperFromDB(cb) {
    openAssetDB(function (db) {
      if (!db) { cb(""); return; }
      try {
        var tx = db.transaction(DB_STORE, "readonly");
        var req = tx.objectStore(DB_STORE).get("wallpaper");
        req.onsuccess = function () {
          cachedLocalWallpaper = req.result || "";
          cb(cachedLocalWallpaper);
        };
        req.onerror = function () { cb(""); };
      } catch (e) {
        cb("");
      }
    });
  }

  /* ========================================================================
     3. UTILITIES
     ======================================================================== */

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hexToRgba(hex, alpha) {
    var clean = String(hex || "#22c55e").replace("#", "");
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var num = parseInt(clean, 16);
    if (isNaN(num)) return "rgba(34, 197, 94, " + alpha + ")";
    var r = (num >> 16) & 255;
    var g = (num >> 8) & 255;
    var b = num & 255;
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function formatTime(date) {
    var h = String(date.getHours()).padStart(2, "0");
    var m = String(date.getMinutes()).padStart(2, "0");
    return h + ":" + m;
  }

  function showToast(msg, type) {
    var box = document.getElementById("sc-toast-container");
    if (!box) {
      box = document.createElement("div");
      box.id = "sc-toast-container";
      document.body.appendChild(box);
    }
    var el = document.createElement("div");
    el.className = "sc-toast" + (type ? " " + type : "");
    el.textContent = tr(msg);
    box.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(function () { el.remove(); }, 260);
    }, 3000);
  }

  /* ========================================================================
     3.5 MULTI-LANGUAGE ENGINE (Türkçe / English / Русский)
     ======================================================================== */

  var I18N_EN = {
    // Tabs
    "Tema & Renk": "Theme & Colors",
    "Arka Plan & Cam": "Backdrop & Glass",
    "Topluluk": "Community",
    "Eklentiler": "Plugins",
    "Düzen": "Layout",
    "Kendi Eklentin": "Custom Plugins",
    "Canlı CSS": "Live CSS",
    "Profiller": "Profiles",
    "Ayarlar": "Settings",
    // Presets
    "Gece Yarısı Cam": "Midnight Glass",
    "Kızıl Kadife": "Crimson Noir",
    "Nordic Buz": "Nordic Frost",
    "Siber Neon": "Cyber Neon",
    "Orman Huzuru": "Matcha Zen",
    "Gün Batımı": "Sunset Amber",
    "Saf AMOLED": "Pure AMOLED",
    "Spotify Orijinal": "Spotify Original",
    // Surface Materials
    "Windows Acrylic": "Windows Acrylic",
    "Buzlu kumlu doku + yüksek blur": "Frosted grain texture + high blur",
    "Tam Transparan": "Full Transparent",
    "Arka plan tamamen görünür": "Background shines right through",
    "Buzlu Cam": "Frosted Glass",
    "Dengeli modern glassmorphism": "Balanced modern glassmorphism",
    "Windows Mica": "Windows Mica",
    "Yumuşak saten dokulu cam": "Soft satin-tinted glass",
    "Neon Cam": "Neon Glass",
    "Işıltılı vurgu kenarlı cam": "Glowing accent-rimmed glass",
    "Katı (Opak)": "Solid (Opaque)",
    "Klasik sıfır şeffaflık": "Classic zero transparency",
    // Wallpaper Gallery
    "Kuzey Işıkları": "Northern Lights",
    "Derin Okyanus": "Deep Ocean",
    "Sakura Bulutu": "Sakura Mist",
    "Kozmik Uzay": "Cosmic Space",
    "Volkanik Kor": "Volcanic Ember",
    "Zümrüt Sis": "Emerald Mist",
    "Obsidiyen Işık": "Obsidian Glow",
    // Theme Tab
    "Spoticore Tema Motoru": "Spoticore Theme Engine",
    "Kapatırsan Spotify orijinal renklerine anında döner": "Turn off to immediately restore original Spotify colors",
    "Hazır Temalar (Tek Tıkla Uygula)": "Ready Themes (1-Click Apply)",
    "Detaylı Renk Paleti": "Detailed Color Palette",
    "Ana Arka Plan": "Main Background",
    "Yan Menü": "Sidebar",
    "Kartlar": "Cards",
    "Üst Paneller": "Elevated Panels",
    "Oynatıcı Bar": "Player Bar",
    "Ana Vurgu": "Primary Accent",
    "İkincil Vurgu": "Secondary Accent",
    "Ana Metin": "Primary Text",
    "Soluk Metin": "Muted Text",
    "Kenarlıklar": "Borders",
    "Arka Plan, Duvar Kağıdı & Cam Efekti": "Background, Wallpaper & Glass Effect",
    "Yok": "None",
    "Gradyan": "Gradient",
    "Görsel URL": "Image URL",
    "PC'den Seç": "Pick from PC",
    "🖼️ Bilgisayardan Görsel Yükle": "🖼️ Upload Image from PC",
    "Görseli Kaldır": "Remove Image",
    "Panel Opaklığı (Cam Şeffaflığı)": "Panel Opacity (Glass Transparency)",
    "Cam Bulanıklığı (Glass Blur)": "Glass Blur",
    "Duvar Kağıdı Bulanıklığı": "Wallpaper Blur",
    "Arka Plan Karartma": "Background Dim",
    "Yazı Tipi & Köşe Geometrisi": "Typography & Corner Geometry",
    "Spotify Varsayılan": "Spotify Default",
    "Modern Sistem (Segoe UI)": "Modern System (Segoe UI)",
    "Kodlayıcı (Monospace)": "Developer (Monospace)",
    "Klasik Serif (Georgia)": "Classic Serif (Georgia)",
    "Yumuşak & Yuvarlak": "Soft & Rounded",
    "Özel Yazı Tipi Adı Gir...": "Enter Custom Font Name...",
    "Yazı Boyutu Ölçeği": "Font Scale",
    "Panel Köşe Yuvarlaklığı": "Panel Corner Radius",
    "Kart Köşe Yuvarlaklığı": "Card Corner Radius",
    "Kenarlık Kalınlığı": "Border Width",
    // Backdrop & Glass Tab
    "🪟 Yüzey Malzemesi (Acrylic / Transparan / Mica)": "🪟 Surface Material (Acrylic / Transparent / Mica)",
    "CSS yazmadan tek tıkla Windows Acrylic, Tam Transparan, Buzlu Cam veya Mica görünümüne geç.": "Switch to Windows Acrylic, Transparent, Frosted Glass or Mica in 1 click — zero CSS needed.",
    "🖼️ Arka Plan Kaynağı": "🖼️ Background Source",
    "📁 PC Görsel / GIF": "📁 PC Image / GIF",
    "🎵 Çalan Kapak": "🎵 Playing Cover",
    "✨ Hazır Galeri": "✨ Gallery",
    "🌈 Özel Gradyan": "🌈 Custom Gradient",
    "🔗 Görsel URL": "🔗 Image URL",
    "🚫 Yok": "🚫 None",
    "🎵 Şu an çalan şarkının albüm kapağı otomatik olarak tüm Spotify arka planına yumuşak geçişle uygulanır. Aşağıdan Bulanıklık ve Karartma ile mükemmel Acrylic görünümü yakala!": "🎵 The currently playing track's album art smoothly becomes your full Spotify background. Adjust Blur and Dim below for the perfect Acrylic look!",
    "Bilgisayardan Görsel veya Hareketli GIF Seç / Sürükle-Bırak": "Select or Drag & Drop Image or Animated GIF from PC",
    "PNG, JPG, WEBP, GIF destekler · Tamamen yerel (IndexedDB) saklanır": "Supports PNG, JPG, WEBP, GIF · Stored 100% locally (IndexedDB)",
    "🗑️ Yüklü Görseli Kaldır": "🗑️ Remove Uploaded Image",
    "1. Renk": "Color 1",
    "2. Renk": "Color 2",
    "3. Renk": "Color 3",
    "Gradyan Açısı": "Gradient Angle",
    "Hareketli Arka Plan Animasyonu": "Animated Background Motion",
    "Arka plana çok hafif, sinematik akış hareketi verir": "Adds subtle cinematic drift motion to the backdrop",
    "Görsel Yerleşimi": "Image Fit",
    "Ekranı Doldur": "Fill Screen",
    "Sığdır": "Contain",
    "Döşe": "Tile",
    "Arka Plan Bulanıklığı": "Background Blur",
    "Parlaklık": "Brightness",
    "Renk Doygunluğu": "Color Saturation",
    "Kontrast": "Contrast",
    "💎 İnce Transparanlık & Acrylic Ayarları (Bölge Bazlı)": "💎 Fine Transparency & Acrylic Controls (Per-Region)",
    "Tüm Paneller (Genel Opaklık)": "All Panels (Master Opacity)",
    "Sol & Sağ Menü Opaklığı": "Left & Right Sidebar Opacity",
    "Ana İçerik Alanı Opaklığı": "Main Content Area Opacity",
    "Albüm Kartları Opaklığı": "Album Cards Opacity",
    "Oynatma Çubuğu Opaklığı": "Player Bar Opacity",
    "Acrylic Cam Bulanıklığı": "Acrylic Glass Blur",
    "Acrylic Renk Canlılığı (Saturate)": "Acrylic Vibrancy (Saturate)",
    "Acrylic Kumlu Doku (Frost Grain)": "Acrylic Frost Grain (Noise)",
    "Panel Gölge Derinliği": "Panel Shadow Depth",
    "Cam Kenar Parıltısı (Specular Rim)": "Glass Specular Edge Rim",
    "Acrylic panellerin üst kenarında zarif ışık yansıması": "Subtle specular light reflection along glass panel edges",
    "🪟 Gerçek Windows Pencere Efekti (Python Köprüsü)": "🪟 Real Windows Window Effect (Python Bridge)",
    "🐍 Bağlı": "🐍 Connected",
    "○ Köprü Kapalı": "○ Bridge Offline",
    "Spotify Pencere Saydamlığı (Windows)": "Spotify Window Opacity (Windows)",
    "Varsayılan": "Default",
    "🪟 Pencereye Uygula": "🪟 Apply to Window",
    "↺ %100 Sıfırla": "↺ Reset 100%",
    // Community Tab
    "🌐 Spoticore Topluluk Merkezi": "🌐 Spoticore Community Hub",
    "🐍 Python Köprüsü Bağlı": "🐍 Python Bridge Online",
    "● Yerel Katalog": "● Local Catalog",
    "Tema, eklenti veya @yazar ara...": "Search themes, plugins, or @author...",
    "Popüler": "Popular",
    "En Çok İndirilen": "Most Downloaded",
    "En Yeni": "Newest",
    "🎨 Temalar": "🎨 Themes",
    "🧩 Eklentiler": "🧩 Plugins",
    "📐 Düzenler": "📐 Layouts",
    "✨ Paketler": "✨ Bundles",
    "⭐ Favoriler": "⭐ Favorites",
    "✅ Kurulu": "✅ Installed",
    "+ Tasarımını Paylaş": "+ Share Creation",
    "📥 Kod / Kaynak Ekle": "📥 Add Code / Feed",
    "🔄 Yenile": "🔄 Refresh",
    "Tema": "Theme",
    "Eklenti": "Plugin",
    "Tam Paket": "Bundle",
    "👁️ Dene": "👁️ Preview",
    "Uygula": "Apply",
    "✓ Aktif": "✓ Active",
    "Kur": "Install",
    "Kaldır": "Remove",
    "✓ Kalıcı Uygula": "✓ Keep Permanently",
    "↺ Geri Al": "↺ Revert",
    "Aramanla eşleşen topluluk tasarımı bulunamadı.": "No community creations matched your search.",
    "🚀 Kendi Tasarımını Toplulukta Paylaş": "🚀 Share Your Creation with the Community",
    "Kapat": "Close",
    "🎨 Şu Anki Temam": "🎨 My Current Theme",
    "✨ Tam Paketim (Tema + Düzen + Eklentiler)": "✨ My Full Bundle (Theme + Layout + Plugins)",
    "📐 Şu Anki Düzenim": "📐 My Current Layout",
    "🧩 Kendi Eklentim / Özel CSS": "🧩 My Custom Plugin / CSS",
    "Başlık (Örn: Gece Neon Temam)": "Title (e.g. Midnight Neon Theme)",
    "Kullanıcı adın (Örn: @enes)": "Your handle (e.g. @alex)",
    "Kısa açıklama": "Short description",
    "Etiketler (virgülle ayır: neon, cam, odak)": "Tags (comma-separated: neon, glass, focus)",
    "🌐 Toplulukta Yayınla": "🌐 Publish to Community",
    "🔗 Paylaşım Kodu Kopyala": "🔗 Copy Share Code",
    "📄 JSON İndir": "📄 Download JSON",
    "📥 Başkasının Tasarımını veya Topluluk Kaynağını Ekle": "📥 Import Share Code or Remote Community Feed",
    "Ekle": "Add",
    "Bağla": "Connect",
    "SC1:... kodunu buraya yapıştır": "Paste SC1:... share code here",
    // Built-in Plugins Tab
    "Dinamik Kapak Rengi (Chameleon)": "Dynamic Cover Color (Chameleon)",
    "Çalan şarkının albüm kapağından baskın rengi okuyup Spotify ortam ışığını ve vurguyu canlı uyarlar.": "Extracts the dominant color from the playing album art and adapts Spotify's ambient glow & accent live.",
    "Ortam Işığı": "Ambient Glow",
    "Işık + Vurgu Rengi": "Glow + Accent",
    "Ortam Işığı Yoğunluğu": "Ambient Glow Intensity",
    "Dönen Plak & Parlama": "Spinning Vinyl & Glow",
    "Şarkı çalarken albüm kapağını pürüzsüz dönen plağa çevirir, duraklatınca yavaşça durdurur.": "Turns the album cover into a smoothly spinning vinyl while playing and pauses smoothly when paused.",
    "Dönüş Hızı (düşük = daha hızlı)": "Spin Speed (lower = faster)",
    "Orta Plak Deliği": "Center Vinyl Spindle",
    "Sinema / Zen Modu (Alt+Z)": "Cinema / Zen Mode (Alt+Z)",
    "Üst çubuğa tek tıkla açılan, bulanık kapak arka planlı tam ekran odak oynatıcısı ekler.": "Immersive fullscreen Now Playing view with blurred album art backdrop, clock, and controls.",
    "Saati Göster": "Show Clock",
    "Plak Stilinde Kapak": "Vinyl Style Cover",
    "🎬 Sinema Modunu Şimdi Aç": "🎬 Open Cinema Mode Now",
    "Canlı Ekolayzer Barları": "Live Equalizer Bars",
    "Oynatma çubuğuna müzik çalarken hareketlenen estetik ekolayzer dalgaları ekler.": "Adds aesthetic animated equalizer bars to the player bar while music is playing.",
    "Çubuk Sayısı": "Bar Count",
    "Kişisel Karşılama, Saat & Pomodoro": "Personal Greeting, Clock & Pomodoro",
    "Spotify üst çubuğuna sana özel karşılama mesajı, canlı saat ve 25 dakikalık odak zamanlayıcısı ekler.": "Adds a custom greeting, live digital clock, and 25-minute Pomodoro timer to the top bar.",
    "Canlı Saat": "Live Clock",
    "Pomodoro Zamanlayıcı": "Pomodoro Timer",
    "Hızlı Komut Paleti (Alt+K)": "Quick Command Palette (Alt+K)",
    "Spotlight tarzı hızlı arama ile tema, profil ve düzen komutlarına anında ulaş.": "Spotlight-style quick command launcher for themes, profiles, and layout actions.",
    "⌘ Komut Paletini Aç": "⌘ Open Command Palette",
    "Akıcı Hareket & Mikro Animasyonlar": "Smooth Motion & Micro-Animations",
    "Albüm kartlarına yumuşak yükselme, parlama ve satır geçiş efektleri kazandırır.": "Adds smooth hover lift, glow transitions, and interactive row effects on cards.",
    "HD Kapak Büyüteç & Renk Çıkarıcı": "HD Cover Lightbox & Color Picker",
    "Oynatma çubuğundaki kapak görseline tıklayınca HD açar ve kapağın renklerini tek tıkla temana uygular.": "Click the playing cover art to view it in HD and apply its colors to your theme in 1 click.",
    // Layout Tab
    "Oynatma Çubuğu Stili": "Player Bar Style",
    "Klasik": "Classic",
    "Yüzen Ada": "Floating Island",
    "Kapsül": "Glass Pill",
    "Kompakt": "Compact",
    "Üstte": "Top Docked",
    "Liste Yoğunluğu & Kaydırma Çubuğu": "List Density & Scrollbar",
    "Şarkı Satır Yüksekliği": "Track Row Density",
    "Sıkışık": "Compact",
    "Normal": "Normal",
    "Ferah": "Spacious",
    "Kaydırma Çubuğu": "Scrollbar",
    "İnce": "Thin",
    "Vurgulu": "Accent",
    "Gizli": "Hidden",
    "Panel Boşluğu (Gap)": "Panel Gap",
    "Özel Sol Menü Genişliği": "Custom Left Sidebar Width",
    "Sol Menü Genişliği": "Left Sidebar Width",
    "Görsel Biçimlendirme (CSS Yazmadan!)": "Visual Styling (No CSS Needed!)",
    "Albüm Kapağı Şekli": "Album Cover Shape",
    "Keskin Kare": "Sharp Square",
    "Yumuşak": "Soft Rounded",
    "Yuvarlak": "Circle",
    "Buton Şekli": "Button Shape",
    "Keskin": "Sharp",
    "Arayüz Temizleyici (Gereksizleri Gizle)": "UI Declutter (Hide Clutter)",
    "\"Yenilikler\" Zilini Gizle": "Hide \"What's New\" Bell",
    "\"Uygulamayı Yükle\" Butonunu Gizle": "Hide \"Install App\" Button",
    "Sağ Paneli Gizle": "Hide Right Sidebar",
    "Arkadaş Aktivitesi Butonunu Gizle": "Hide Friend Activity Button",
    "🎯 Görsel Öğe Seçici (Alt+I)": "🎯 Visual Element Picker (Alt+I)",
    "Spotify'dan Öğe Seç": "Pick Element from Spotify",
    "Spotify arayüzündeki istediğin herhangi bir butonu, kutuyu veya bölümü tıklayarak tek hamlede gizleyebilirsin.": "Click any button, box, or section inside Spotify to hide it cleanly in one click.",
    "Henüz özel olarak gizlenen öğe yok.": "No custom hidden elements yet.",
    // Custom Plugins Tab
    "+ Yeni Eklenti": "+ New Plugin",
    "+ Şablon: Şarkı Bildirimi": "+ Template: Track Toast",
    "+ Şablon: Üst Bar Butonu": "+ Template: Topbar Button",
    "+ Şablon: Neon Efekt": "+ Template: Neon Glow",
    "✏️ Düzenle": "✏️ Edit",
    "📄 .js İndir (plugins/)": "📄 Export .js (plugins/)",
    "🗑️ Sil": "🗑️ Delete",
    "✏️ Eklenti Düzenleyici": "✏️ Plugin Editor",
    "Eklenti Adı": "Plugin Name",
    "CSS Kodu (Anında canlı uygulanır)": "CSS Code (Applies live instantly)",
    "💾 Kaydet & Çalıştır": "💾 Save & Run",
    "📦 Paketli Yerel Eklentiler (plugins/ klasörü)": "📦 Bundled Local Plugins (plugins/ folder)",
    "Henüz kendi yazdığın eklenti yok. Aşağıdan şablonla veya sıfırdan oluşturabilirsin.": "No custom plugins yet. Create one from a template or from scratch.",
    // Live CSS Tab
    "💻 Canlı CSS Stüdyosu": "💻 Live CSS Studio",
    "Temizle": "Clear",
    "Yazdığın her CSS kuralı tuşa bastığın anda doğrudan Spotify üzerinde canlı görünür.": "Every CSS rule you type applies live on Spotify as you type.",
    // Profiles Tab
    "👤 Kişiye Özel Kimlik": "👤 Personal Identity",
    "Adın / Lakabın": "Your Name / Handle",
    "Karşılama (Örn: Hoş geldin)": "Greeting (e.g. Welcome back)",
    "Sinema Modu Mottosu": "Cinema Mode Motto",
    "🌟 Kayıtlı Kişisel Profillerin": "🌟 Saved Personal Profiles",
    "Profil adı (Örn: Gece Kodlama)": "Profile name (e.g. Night Coding)",
    "Kaydet": "Save",
    "Sil": "Delete",
    "Tema + Düzen + Eklentiler": "Theme + Layout + Plugins",
    "Henüz kayıtlı profilin yok. Şu anki tasarımını bir isim verip aşağıdan kaydedebilirsin.": "No saved profiles yet. Name and save your current setup below.",
    "📦 Kişisel Yedek (Tamamen Sendeki Dosyada)": "📦 Personal Backup (100% Local File)",
    "⬇️ Yedeği Dışa Aktar": "⬇️ Export Backup",
    "⬆️ Yedekten İçe Aktar": "⬆️ Import Backup",
    // Settings Tab
    "🌐 Dil / Language / Язык": "🌐 Language",
    "Spoticore Görünüm & Mağaza Butonu": "Spoticore View & Store Button",
    "Açılış Modu": "View Mode",
    "Spotify İçi Sekme": "In-Spotify Tab",
    "Orta Pencere": "Center Modal",
    "Üst Çubuk Mağaza İkonu": "Topbar Store Icon",
    "Ana Sayfa Yanında": "Next to Home",
    "Sadece Alt+M": "Shortcut Only (Alt+M)",
    "Yan Panel Opaklığı": "Side Drawer Opacity",
    "Klavye Kısayolları": "Keyboard Shortcuts",
    "Hızlı Komut Paleti": "Command Palette",
    "Sinema / Zen Modu": "Cinema / Zen Mode",
    "Görsel Öğe Seçici": "Element Picker",
    "Sistem Tanılama (Canlı)": "Live Diagnostics",
    "Üst Çubuk (Topbar)": "Topbar",
    "Oynatma Çubuğu": "Player Bar",
    "Albüm Kapağı": "Album Art",
    "IndexedDB (Duvar Kağıdı)": "IndexedDB (Wallpaper)",
    "Canlı JS Eklenti Eval": "Live JS Plugin Eval",
    "Python Topluluk Köprüsü": "Python Community Bridge",
    "● Bağlı": "● Connected",
    "○ Bekleniyor / Kısıtlı": "○ Waiting / Restricted",
    "Sıfırlama": "Reset",
    "🎨 Sadece Temayı Sıfırla": "🎨 Reset Theme Only",
    "⚠️ Tüm Spoticore Ayarlarını Sıfırla": "⚠️ Factory Reset Spoticore",
    // Overlays
    "💿 Plak": "💿 Vinyl",
    "✕ Çıkış (ESC)": "✕ Exit (ESC)",
    "Şarkı Bekleniyor": "Waiting for Track",
    "Spotify üzerinden bir parça çal": "Play a track in Spotify",
    "Komut, tema, eklenti veya profil ara... (ESC ile kapat)": "Search commands, themes, plugins, or profiles... (ESC to close)",
    "İptal (ESC)": "Cancel (ESC)",
    "Spoticore Mağaza": "Spoticore Store",
    "Yan Panel Moduna Geç (Canlı Ayar İçin)": "Switch to Side Drawer (Live Tweaking)",
    "Spotify İçi Sekme Moduna Geç": "Switch to In-Spotify Tab"
  };

  var I18N_RU = {
    // Tabs
    "Tema & Renk": "Тема и цвета",
    "Arka Plan & Cam": "Фон и стекло",
    "Topluluk": "Сообщество",
    "Eklentiler": "Плагины",
    "Düzen": "Макет",
    "Kendi Eklentin": "Свои плагины",
    "Canlı CSS": "Живой CSS",
    "Profiller": "Профили",
    "Ayarlar": "Настройки",
    // Presets
    "Gece Yarısı Cam": "Полночное стекло",
    "Kızıl Kadife": "Алый бархат",
    "Nordic Buz": "Нордический лёд",
    "Siber Neon": "Кибер-неон",
    "Orman Huzuru": "Лесной дзен",
    "Gün Batımı": "Янтарный закат",
    "Saf AMOLED": "Чистый AMOLED",
    "Spotify Orijinal": "Оригинал Spotify",
    // Surface Materials
    "Windows Acrylic": "Windows Acrylic",
    "Buzlu kumlu doku + yüksek blur": "Матовое зерно + сильное размытие",
    "Tam Transparan": "Полная прозрачность",
    "Arka plan tamamen görünür": "Фон полностью виден сквозь панели",
    "Buzlu Cam": "Матовое стекло",
    "Dengeli modern glassmorphism": "Сбалансированный глассморфизм",
    "Windows Mica": "Windows Mica",
    "Yumuşak saten dokulu cam": "Мягкое сатиновое стекло",
    "Neon Cam": "Неоновое стекло",
    "Işıltılı vurgu kenarlı cam": "Стекло со светящейся рамкой",
    "Katı (Opak)": "Плотный (без стекла)",
    "Klasik sıfır şeffaflık": "Классика без прозрачности",
    // Wallpaper Gallery
    "Kuzey Işıkları": "Северное сияние",
    "Derin Okyanus": "Глубокий океан",
    "Sakura Bulutu": "Облако сакуры",
    "Kozmik Uzay": "Космос",
    "Volkanik Kor": "Вулканический жар",
    "Zümrüt Sis": "Изумрудный туман",
    "Obsidiyen Işık": "Обсидиан",
    // Theme Tab
    "Spoticore Tema Motoru": "Движок тем Spoticore",
    "Kapatırsan Spotify orijinal renklerine anında döner": "Отключите, чтобы мгновенно вернуть стандартные цвета Spotify",
    "Hazır Temalar (Tek Tıkla Uygula)": "Готовые темы (в 1 клик)",
    "Detaylı Renk Paleti": "Детальная палитра цветов",
    "Ana Arka Plan": "Основной фон",
    "Yan Menü": "Боковая панель",
    "Kartlar": "Карточки",
    "Üst Paneller": "Верхние панели",
    "Oynatıcı Bar": "Панель плеера",
    "Ana Vurgu": "Основной акцент",
    "İkincil Vurgu": "Второй акцент",
    "Ana Metin": "Основной текст",
    "Soluk Metin": "Приглушённый текст",
    "Kenarlıklar": "Границы",
    "Arka Plan, Duvar Kağıdı & Cam Efekti": "Фон, обои и эффект стекла",
    "Yok": "Нет",
    "Gradyan": "Градиент",
    "Görsel URL": "URL картинки",
    "PC'den Seç": "С ПК",
    "🖼️ Bilgisayardan Görsel Yükle": "🖼️ Загрузить с ПК",
    "Görseli Kaldır": "Удалить обои",
    "Panel Opaklığı (Cam Şeffaflığı)": "Прозрачность панелей",
    "Cam Bulanıklığı (Glass Blur)": "Размытие стекла",
    "Duvar Kağıdı Bulanıklığı": "Размытие обоев",
    "Arka Plan Karartma": "Затемнение фона",
    "Yazı Tipi & Köşe Geometrisi": "Шрифт и скругление углов",
    "Spotify Varsayılan": "По умолчанию Spotify",
    "Modern Sistem (Segoe UI)": "Системный (Segoe UI)",
    "Kodlayıcı (Monospace)": "Моноширинный (Код)",
    "Klasik Serif (Georgia)": "Классический (Georgia)",
    "Yumuşak & Yuvarlak": "Мягкий и округлый",
    "Özel Yazı Tipi Adı Gir...": "Введите название шрифта...",
    "Yazı Boyutu Ölçeği": "Масштаб шрифта",
    "Panel Köşe Yuvarlaklığı": "Скругление панелей",
    "Kart Köşe Yuvarlaklığı": "Скругление карточек",
    "Kenarlık Kalınlığı": "Толщина рамок",
    // Backdrop & Glass Tab
    "🪟 Yüzey Malzemesi (Acrylic / Transparan / Mica)": "🪟 Материал поверхности (Acrylic / Прозрачность / Mica)",
    "CSS yazmadan tek tıkla Windows Acrylic, Tam Transparan, Buzlu Cam veya Mica görünümüne geç.": "Переключайтесь на Windows Acrylic, прозрачность, стекло или Mica в 1 клик без CSS.",
    "🖼️ Arka Plan Kaynağı": "🖼️ Источник фона",
    "📁 PC Görsel / GIF": "📁 Фото / GIF с ПК",
    "🎵 Çalan Kapak": "🎵 Обложка трека",
    "✨ Hazır Galeri": "✨ Галерея",
    "🌈 Özel Gradyan": "🌈 Свой градиент",
    "🔗 Görsel URL": "🔗 Ссылка URL",
    "🚫 Yok": "🚫 Нет",
    "🎵 Şu an çalan şarkının albüm kapağı otomatik olarak tüm Spotify arka planına yumuşak geçişle uygulanır. Aşağıdan Bulanıklık ve Karartma ile mükemmel Acrylic görünümü yakala!": "🎵 Обложка текущего трека плавно становится фоном всего Spotify. Настройте размытие и затемнение ниже для идеального Acrylic!",
    "Bilgisayardan Görsel veya Hareketli GIF Seç / Sürükle-Bırak": "Выберите или перетащите картинку / анимированный GIF с ПК",
    "PNG, JPG, WEBP, GIF destekler · Tamamen yerel (IndexedDB) saklanır": "PNG, JPG, WEBP, GIF · Хранится локально (IndexedDB)",
    "🗑️ Yüklü Görseli Kaldır": "🗑️ Удалить загруженный фон",
    "1. Renk": "Цвет 1",
    "2. Renk": "Цвет 2",
    "3. Renk": "Цвет 3",
    "Gradyan Açısı": "Угол градиента",
    "Hareketli Arka Plan Animasyonu": "Анимация фона",
    "Arka plana çok hafif, sinematik akış hareketi verir": "Добавляет плавное кинематографичное движение фона",
    "Görsel Yerleşimi": "Масштаб изображения",
    "Ekranı Doldur": "Заполнить",
    "Sığdır": "Вписать",
    "Döşe": "Плиткой",
    "Arka Plan Bulanıklığı": "Размытие фона",
    "Parlaklık": "Яркость",
    "Renk Doygunluğu": "Насыщенность",
    "Kontrast": "Контрастность",
    "💎 İnce Transparanlık & Acrylic Ayarları (Bölge Bazlı)": "💎 Тонкая настройка прозрачности и Acrylic",
    "Tüm Paneller (Genel Opaklık)": "Все панели (общая непрозрачность)",
    "Sol & Sağ Menü Opaklığı": "Боковые панели",
    "Ana İçerik Alanı Opaklığı": "Главная область",
    "Albüm Kartları Opaklığı": "Карточки альбомов",
    "Oynatma Çubuğu Opaklığı": "Панель плеера",
    "Acrylic Cam Bulanıklığı": "Размытие Acrylic",
    "Acrylic Renk Canlılığı (Saturate)": "Насыщенность Acrylic",
    "Acrylic Kumlu Doku (Frost Grain)": "Зернистость Acrylic",
    "Panel Gölge Derinliği": "Глубина теней",
    "Cam Kenar Parıltısı (Specular Rim)": "Блик на гранях стекла",
    "Acrylic panellerin üst kenarında zarif ışık yansıması": "Тонкий световой блик по верхнему краю стеклянных панелей",
    "🪟 Gerçek Windows Pencere Efekti (Python Köprüsü)": "🪟 Прозрачность окна Windows (Python-мост)",
    "🐍 Bağlı": "🐍 Подключён",
    "○ Köprü Kapalı": "○ Мост выключен",
    "Spotify Pencere Saydamlığı (Windows)": "Прозрачность окна Spotify (Windows)",
    "Varsayılan": "По умолчанию",
    "🪟 Pencereye Uygula": "🪟 Применить к окну",
    "↺ %100 Sıfırla": "↺ Сбросить 100%",
    // Community Tab
    "🌐 Spoticore Topluluk Merkezi": "🌐 Сообщество Spoticore",
    "🐍 Python Köprüsü Bağlı": "🐍 Python-мост подключён",
    "● Yerel Katalog": "● Локальный каталог",
    "Tema, eklenti veya @yazar ara...": "Поиск тем, плагинов или @автора...",
    "Popüler": "Популярные",
    "En Çok İndirilen": "По скачиваниям",
    "En Yeni": "Новые",
    "🎨 Temalar": "🎨 Темы",
    "🧩 Eklentiler": "🧩 Плагины",
    "📐 Düzenler": "📐 Макеты",
    "✨ Paketler": "✨ Наборы",
    "⭐ Favoriler": "⭐ Избранное",
    "✅ Kurulu": "✅ Установлено",
    "+ Tasarımını Paylaş": "+ Поделиться",
    "📥 Kod / Kaynak Ekle": "📥 Код / Источник",
    "🔄 Yenile": "🔄 Обновить",
    "Tema": "Тема",
    "Eklenti": "Плагин",
    "Tam Paket": "Набор",
    "👁️ Dene": "👁️ Предпросмотр",
    "Uygula": "Применить",
    "✓ Aktif": "✓ Активно",
    "Kur": "Установить",
    "Kaldır": "Удалить",
    "✓ Kalıcı Uygula": "✓ Сохранить",
    "↺ Geri Al": "↺ Отменить",
    "Aramanla eşleşen topluluk tasarımı bulunamadı.": "Ничего не найдено по вашему запросу.",
    "🚀 Kendi Tasarımını Toplulukta Paylaş": "🚀 Поделиться своим дизайном",
    "Kapat": "Закрыть",
    "🎨 Şu Anki Temam": "🎨 Моя текущая тема",
    "✨ Tam Paketim (Tema + Düzen + Eklentiler)": "✨ Полный набор (Тема + Макет + Плагины)",
    "📐 Şu Anki Düzenim": "📐 Мой текущий макет",
    "🧩 Kendi Eklentim / Özel CSS": "🧩 Мой плагин / Свой CSS",
    "Başlık (Örn: Gece Neon Temam)": "Название (напр. Ночной неон)",
    "Kullanıcı adın (Örn: @enes)": "Ваш ник (напр. @ivan)",
    "Kısa açıklama": "Краткое описание",
    "Etiketler (virgülle ayır: neon, cam, odak)": "Теги через запятую (неон, стекло)",
    "🌐 Toplulukta Yayınla": "🌐 Опубликовать",
    "🔗 Paylaşım Kodu Kopyala": "🔗 Скопировать код",
    "📄 JSON İndir": "📄 Скачать JSON",
    "📥 Başkasının Tasarımını veya Topluluk Kaynağını Ekle": "📥 Добавить код обмена или источник",
    "Ekle": "Добавить",
    "Bağla": "Подключить",
    "SC1:... kodunu buraya yapıştır": "Вставьте код SC1:... сюда",
    // Built-in Plugins Tab
    "Dinamik Kapak Rengi (Chameleon)": "Динамический цвет обложки (Хамелеон)",
    "Çalan şarkının albüm kapağından baskın rengi okuyup Spotify ortam ışığını ve vurguyu canlı uyarlar.": "Извлекает цвет обложки текущего трека и динамически подстраивает подсветку и акцент Spotify.",
    "Ortam Işığı": "Фоновое свечение",
    "Işık + Vurgu Rengi": "Свечение + акцент",
    "Ortam Işığı Yoğunluğu": "Яркость свечения",
    "Dönen Plak & Parlama": "Вращающийся винил и свечение",
    "Şarkı çalarken albüm kapağını pürüzsüz dönen plağa çevirir, duraklatınca yavaşça durdurur.": "Превращает обложку в плавно вращающуюся пластинку при воспроизведении.",
    "Dönüş Hızı (düşük = daha hızlı)": "Скорость вращения (меньше = быстрее)",
    "Orta Plak Deliği": "Центр пластинки",
    "Sinema / Zen Modu (Alt+Z)": "Режим Кино / Дзен (Alt+Z)",
    "Üst çubuğa tek tıkla açılan, bulanık kapak arka planlı tam ekran odak oynatıcısı ekler.": "Полноэкранный плеер с размытой обложкой, часами и управлением.",
    "Saati Göster": "Показать часы",
    "Plak Stilinde Kapak": "Обложка в стиле винила",
    "🎬 Sinema Modunu Şimdi Aç": "🎬 Открыть режим Кино",
    "Canlı Ekolayzer Barları": "Живой эквалайзер",
    "Oynatma çubuğuna müzik çalarken hareketlenen estetik ekolayzer dalgaları ekler.": "Добавляет анимированные полосы эквалайзера на панель плеера.",
    "Çubuk Sayısı": "Количество полос",
    "Kişisel Karşılama, Saat & Pomodoro": "Приветствие, часы и Помодоро",
    "Spotify üst çubuğuna sana özel karşılama mesajı, canlı saat ve 25 dakikalık odak zamanlayıcısı ekler.": "Добавляет личное приветствие, часы и таймер Помодоро на 25 минут.",
    "Canlı Saat": "Часы",
    "Pomodoro Zamanlayıcı": "Таймер Помодоро",
    "Hızlı Komut Paleti (Alt+K)": "Палитра команд (Alt+K)",
    "Spotlight tarzı hızlı arama ile tema, profil ve düzen komutlarına anında ulaş.": "Быстрый поиск тем, профилей и действий в стиле Spotlight.",
    "⌘ Komut Paletini Aç": "⌘ Открыть палитру команд",
    "Akıcı Hareket & Mikro Animasyonlar": "Плавная анимация",
    "Albüm kartlarına yumuşak yükselme, parlama ve satır geçiş efektleri kazandırır.": "Добавляет плавный подъём карточек, свечение и мягкие переходы.",
    "HD Kapak Büyüteç & Renk Çıkarıcı": "HD-обложка и пипетка цветов",
    "Oynatma çubuğundaki kapak görseline tıklayınca HD açar ve kapağın renklerini tek tıkla temana uygular.": "Нажмите на обложку трека, чтобы открыть её в HD и взять цвета в тему.",
    // Layout Tab
    "Oynatma Çubuğu Stili": "Стиль панели плеера",
    "Klasik": "Классика",
    "Yüzen Ada": "Плавающий",
    "Kapsül": "Капсула",
    "Kompakt": "Компактный",
    "Üstte": "Сверху",
    "Liste Yoğunluğu & Kaydırma Çubuğu": "Плотность списка и прокрутка",
    "Şarkı Satır Yüksekliği": "Высота строк треков",
    "Sıkışık": "Плотный",
    "Normal": "Обычный",
    "Ferah": "Свободный",
    "Kaydırma Çubuğu": "Полоса прокрутки",
    "İnce": "Тонкая",
    "Vurgulu": "Акцентная",
    "Gizli": "Скрытая",
    "Panel Boşluğu (Gap)": "Отступ между панелями",
    "Özel Sol Menü Genişliği": "Своя ширина левого меню",
    "Sol Menü Genişliği": "Ширина левого меню",
    "Görsel Biçimlendirme (CSS Yazmadan!)": "Визуальная настройка (без CSS!)",
    "Albüm Kapağı Şekli": "Форма обложек",
    "Keskin Kare": "Острые углы",
    "Yumuşak": "Скруглённые",
    "Yuvarlak": "Круглые",
    "Buton Şekli": "Форма кнопок",
    "Keskin": "Острые",
    "Arayüz Temizleyici (Gereksizleri Gizle)": "Очистка интерфейса",
    "\"Yenilikler\" Zilini Gizle": "Скрыть колокольчик «Новинки»",
    "\"Uygulamayı Yükle\" Butonunu Gizle": "Скрыть кнопку «Установить»",
    "Sağ Paneli Gizle": "Скрыть правую панель",
    "Arkadaş Aktivitesi Butonunu Gizle": "Скрыть кнопку «Друзья»",
    "🎯 Görsel Öğe Seçici (Alt+I)": "🎯 Выбор элемента (Alt+I)",
    "Spotify'dan Öğe Seç": "Выбрать элемент в Spotify",
    "Spotify arayüzündeki istediğin herhangi bir butonu, kutuyu veya bölümü tıklayarak tek hamlede gizleyebilirsin.": "Нажмите на любой элемент интерфейса Spotify, чтобы скрыть его в один клик.",
    "Henüz özel olarak gizlenen öğe yok.": "Скрытых элементов пока нет.",
    // Custom Plugins Tab
    "+ Yeni Eklenti": "+ Новый плагин",
    "+ Şablon: Şarkı Bildirimi": "+ Шаблон: Уведомление трека",
    "+ Şablon: Üst Bar Butonu": "+ Шаблон: Кнопка в шапке",
    "+ Şablon: Neon Efekt": "+ Шаблон: Неон-эффект",
    "✏️ Düzenle": "✏️ Изменить",
    "📄 .js İndir (plugins/)": "📄 Скачать .js (plugins/)",
    "🗑️ Sil": "🗑️ Удалить",
    "✏️ Eklenti Düzenleyici": "✏️ Редактор плагина",
    "Eklenti Adı": "Название плагина",
    "CSS Kodu (Anında canlı uygulanır)": "CSS-код (применяется мгновенно)",
    "💾 Kaydet & Çalıştır": "💾 Сохранить и запустить",
    "📦 Paketli Yerel Eklentiler (plugins/ klasörü)": "📦 Локальные плагины (папка plugins/)",
    "Henüz kendi yazdığın eklenti yok. Aşağıdan şablonla veya sıfırdan oluşturabilirsin.": "Своих плагинов пока нет. Создайте новый или выберите шаблон.",
    // Live CSS Tab
    "💻 Canlı CSS Stüdyosu": "💻 Живой CSS-редактор",
    "Temizle": "Очистить",
    "Yazdığın her CSS kuralı tuşa bastığın anda doğrudan Spotify üzerinde canlı görünür.": "Любое правило CSS применяется на Spotify в реальном времени.",
    // Profiles Tab
    "👤 Kişiye Özel Kimlik": "👤 Личный профиль",
    "Adın / Lakabın": "Ваше имя / ник",
    "Karşılama (Örn: Hoş geldin)": "Приветствие (напр. Привет)",
    "Sinema Modu Mottosu": "Девиз для режима Кино",
    "🌟 Kayıtlı Kişisel Profillerin": "🌟 Сохранённые профили",
    "Profil adı (Örn: Gece Kodlama)": "Название профиля (напр. Ночной код)",
    "Kaydet": "Сохранить",
    "Sil": "Удалить",
    "Tema + Düzen + Eklentiler": "Тема + Макет + Плагины",
    "Henüz kayıtlı profilin yok. Şu anki tasarımını bir isim verip aşağıdan kaydedebilirsin.": "Сохранённых профилей пока нет. Задайте имя и сохраните текущие настройки ниже.",
    "📦 Kişisel Yedek (Tamamen Sendeki Dosyada)": "📦 Личная резервная копия",
    "⬇️ Yedeği Dışa Aktar": "⬇️ Экспорт копии",
    "⬆️ Yedekten İçe Aktar": "⬆️ Импорт копии",
    // Settings Tab
    "🌐 Dil / Language / Язык": "🌐 Язык интерфейса",
    "Spoticore Görünüm & Mağaza Butonu": "Вид Spoticore и кнопка Магазина",
    "Açılış Modu": "Режим открытия",
    "Spotify İçi Sekme": "Вкладка внутри Spotify",
    "Orta Pencere": "Центральное окно",
    "Üst Çubuk Mağaza İkonu": "Иконка Магазина сверху",
    "Ana Sayfa Yanında": "Рядом с Главной",
    "Sadece Alt+M": "Только Alt+M",
    "Yan Panel Opaklığı": "Непрозрачность боковой панели",
    "Klavye Kısayolları": "Горячие клавиши",
    "Hızlı Komut Paleti": "Палитра команд",
    "Sinema / Zen Modu": "Режим Кино / Дзен",
    "Görsel Öğe Seçici": "Выбор элемента",
    "Sistem Tanılama (Canlı)": "Диагностика системы",
    "Üst Çubuk (Topbar)": "Верхняя панель",
    "Oynatma Çubuğu": "Панель плеера",
    "Albüm Kapağı": "Обложка альбома",
    "IndexedDB (Duvar Kağıdı)": "IndexedDB (Обои)",
    "Canlı JS Eklenti Eval": "Живой JS-плагин Eval",
    "Python Topluluk Köprüsü": "Python-мост сообщества",
    "● Bağlı": "● Подключено",
    "○ Bekleniyor / Kısıtlı": "○ Ожидание / Ограничено",
    "Sıfırlama": "Сброс",
    "🎨 Sadece Temayı Sıfırla": "🎨 Сбросить только тему",
    "⚠️ Tüm Spoticore Ayarlarını Sıfırla": "⚠️ Полный сброс Spoticore",
    // Overlays
    "💿 Plak": "💿 Винил",
    "✕ Çıkış (ESC)": "✕ Выход (ESC)",
    "Şarkı Bekleniyor": "Ожидание трека",
    "Spotify üzerinden bir parça çal": "Включите трек в Spotify",
    "Komut, tema, eklenti veya profil ara... (ESC ile kapat)": "Поиск команд, тем, плагинов или профилей... (ESC)",
    "İptal (ESC)": "Отмена (ESC)",
    "Spoticore Mağaza": "Магазин Spoticore",
    "Yan Panel Moduna Geç (Canlı Ayar İçin)": "Боковая панель (живая настройка)",
    "Spotify İçi Sekme Moduna Geç": "Вкладка внутри Spotify"
  };

  function getLang() {
    var l = (state.studio && state.studio.lang) || "tr";
    return (l === "en" || l === "ru") ? l : "tr";
  }

  function tr(text) {
    if (!text) return text;
    var lang = getLang();
    if (lang === "tr") return text;
    var dict = lang === "ru" ? I18N_RU : I18N_EN;
    var trimmed = String(text).trim();
    if (dict[trimmed]) return text.replace(trimmed, dict[trimmed]);

    // Dynamic parameterized strings
    var mAll = /^Tümü \((\d+)\)$/.exec(trimmed);
    if (mAll) return lang === "ru" ? ("Все (" + mAll[1] + ")") : ("All (" + mAll[1] + ")");

    var mOwn = /^Kendi Eklentilerin \((\d+)\)$/.exec(trimmed);
    if (mOwn) return lang === "ru" ? ("Ваши плагины (" + mOwn[1] + ")") : ("Your Custom Plugins (" + mOwn[1] + ")");

    var prefixMap = lang === "ru"
      ? [
          ["🎨 Tema uygulandı: ", "🎨 Тема применена: "],
          ["🪟 Yüzey uygulandı: ", "🪟 Поверхность применена: "],
          ["✅ Topluluk paketi uygulandı: ", "✅ Применено из сообщества: "],
          ["👁️ Canlı önizleniyor: ", "👁️ Предпросмотр: "],
          ["👁️ Önizleniyor:", "👁️ Предпросмотр:"],
          ["✅ Kalıcı olarak uygulandı: ", "✅ Сохранено навсегда: "],
          ["🗑️ Eklenti kaldırıldı: ", "🗑️ Плагин удалён: "],
          ["💾 Profil kaydedildi: ", "💾 Профиль сохранён: "],
          ["✨ Profile geçildi: ", "✨ Переключено на профиль: "],
          ["🗑️ Profil silindi: ", "🗑️ Профиль удалён: "],
          ["🚀 Topluluk akışında yayınlandı: ", "🚀 Опубликовано в сообществе: "],
          ["🎉 Topluluk tasarımı eklendi: ", "🎉 Дизайн добавлен: "],
          ["👁️ Gizlendi: ", "👁️ Скрыто: "],
          ["🎨 Vurgu rengi kapaktan uygulandı: ", "🎨 Акцент взят с обложки: "],
          ["⚡ Şablon eklendi: ", "⚡ Шаблон добавлен: "],
          ["Tema Uygula: ", "Применить тему: "],
          ["Profile Geç: ", "Профиль: "]
        ]
      : [
          ["🎨 Tema uygulandı: ", "🎨 Theme applied: "],
          ["🪟 Yüzey uygulandı: ", "🪟 Surface applied: "],
          ["✅ Topluluk paketi uygulandı: ", "✅ Community item applied: "],
          ["👁️ Canlı önizleniyor: ", "👁️ Live preview: "],
          ["👁️ Önizleniyor:", "👁️ Previewing:"],
          ["✅ Kalıcı olarak uygulandı: ", "✅ Saved permanently: "],
          ["🗑️ Eklenti kaldırıldı: ", "🗑️ Plugin removed: "],
          ["💾 Profil kaydedildi: ", "💾 Profile saved: "],
          ["✨ Profile geçildi: ", "✨ Switched to profile: "],
          ["🗑️ Profil silindi: ", "🗑️ Profile deleted: "],
          ["🚀 Topluluk akışında yayınlandı: ", "🚀 Published to community: "],
          ["🎉 Topluluk tasarımı eklendi: ", "🎉 Community item imported: "],
          ["👁️ Gizlendi: ", "👁️ Hidden: "],
          ["🎨 Vurgu rengi kapaktan uygulandı: ", "🎨 Accent applied from cover: "],
          ["⚡ Şablon eklendi: ", "⚡ Template added: "],
          ["Tema Uygula: ", "Apply Theme: "],
          ["Profile Geç: ", "Switch Profile: "]
        ];

    for (var i = 0; i < prefixMap.length; i++) {
      if (trimmed.indexOf(prefixMap[i][0]) === 0) {
        return prefixMap[i][1] + trimmed.slice(prefixMap[i][0].length);
      }
    }
    return text;
  }

  function applyI18nToNode(rootEl) {
    if (!rootEl || getLang() === "tr") return;
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement) continue;
      var tag = node.parentElement.tagName;
      if (tag === "CODE" || tag === "TEXTAREA" || tag === "STYLE" || tag === "SCRIPT") continue;
      var orig = node.nodeValue;
      if (!orig || !orig.trim()) continue;
      var next = tr(orig);
      if (next !== orig) node.nodeValue = next;
    }
    rootEl.querySelectorAll("[placeholder], [title]").forEach(function (el) {
      var ph = el.getAttribute("placeholder");
      if (ph) {
        var nph = tr(ph);
        if (nph !== ph) el.setAttribute("placeholder", nph);
      }
      var ti = el.getAttribute("title");
      if (ti) {
        var nti = tr(ti);
        if (nti !== ti) el.setAttribute("title", nti);
      }
    });
  }

  function setLanguage(lang) {
    if (lang !== "tr" && lang !== "en" && lang !== "ru") return;
    state.studio.lang = lang;
    saveState();
    syncLangButtons();
    renderTabs();
    renderStudioContent();
    syncStudioClasses();
    var trig = document.getElementById("sc-nav-studio-btn");
    if (trig) trig.title = tr("Spoticore Mağaza");
  }

  function syncLangButtons() {
    var lang = getLang();
    document.querySelectorAll("#sc-lang-seg button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
  }

  function ensureStyleTag(id, css) {
    var tag = document.getElementById(id);
    if (!tag) {
      tag = document.createElement("style");
      tag.id = id;
      document.head.appendChild(tag);
    }
    tag.textContent = css || "";
    return tag;
  }

  function testEvalSupport() {
    try {
      var fn = new Function("return 42;");
      return fn() === 42;
    } catch (e) {
      return false;
    }
  }

  var cspAllowsEval = testEvalSupport();

  /* ========================================================================
     4. PUBLIC PLUGIN SDK (window.Spoticore)
     ======================================================================== */

  var listeners = {};
  var localPlugins = [];
  var activeCustomCleanups = {};
  var customTopbarButtons = {};

  function emit(eventName, payload) {
    var list = listeners[eventName] || [];
    for (var i = 0; i < list.length; i++) {
      try { list[i](payload); } catch (e) { console.error("[Spoticore] Event error:", e); }
    }
  }

  var SpoticoreAPI = {
    version: "1.0.0",
    ready: true,
    on: function (eventName, fn) {
      if (!listeners[eventName]) listeners[eventName] = [];
      listeners[eventName].push(fn);
      return function () {
        listeners[eventName] = (listeners[eventName] || []).filter(function (f) { return f !== fn; });
      };
    },
    toast: showToast,
    injectCSS: function (id, css) {
      ensureStyleTag("sc-sdk-css-" + id, css);
    },
    removeCSS: function (id) {
      var el = document.getElementById("sc-sdk-css-" + id);
      if (el) el.remove();
    },
    addTopbarButton: function (opts) {
      if (!opts || !opts.id) return;
      customTopbarButtons[opts.id] = opts;
      syncTopbarElements();
    },
    removeTopbarButton: function (id) {
      delete customTopbarButtons[id];
      var el = document.getElementById("sc-custom-tb-" + id);
      if (el) el.remove();
    },
    getTrack: function () {
      return Object.assign({}, currentTrack);
    },
    isPlaying: function () {
      return currentIsPlaying;
    },
    openStudio: function (tab) {
      if (tab) state.studio.activeTab = tab;
      openStudio();
    },
    toggleCinema: function () {
      toggleCinemaMode();
    },
    storage: {
      get: function (key, fallback) {
        try {
          var v = localStorage.getItem("spoticore_plugin_" + key);
          return v !== null ? JSON.parse(v) : fallback;
        } catch (e) { return fallback; }
      },
      set: function (key, val) {
        try {
          localStorage.setItem("spoticore_plugin_" + key, JSON.stringify(val));
        } catch (e) { /* ignore */ }
      }
    },
    registerLocalPlugin: function (plugin) {
      if (!plugin || !plugin.id) return;
      if (localPlugins.some(function (p) { return p.id === plugin.id; })) return;
      localPlugins.push(plugin);
      if (typeof state.localPluginStates[plugin.id] === "undefined") {
        state.localPluginStates[plugin.id] = !!plugin.defaultEnabled;
      }
      if (state.localPluginStates[plugin.id]) {
        try {
          if (typeof plugin.onEnable === "function") plugin.onEnable(SpoticoreAPI);
        } catch (e) {
          console.error("[Spoticore] Yerel eklenti hatası (" + plugin.id + "):", e);
        }
      }
      if (studioOpen && state.studio.activeTab === "custom") {
        renderStudioContent();
      }
    }
  };

  window.Spoticore = SpoticoreAPI;

  /* ========================================================================
     5. THEME, WALLPAPER & LAYOUT ENGINE
     ======================================================================== */

  var SURFACE_PRESETS = {
    acrylic: {
      name: "Windows Acrylic",
      sub: "Buzlu kumlu doku + yüksek blur",
      alpha: 0.52, alphaSidebar: 0.46, alphaMain: 0.52, alphaCard: 0.45, alphaPlayer: 0.64,
      panelBlur: 30, panelSat: 1.75, acrylicNoise: 0.09, glassRim: true, bgDim: 0.42
    },
    transparent: {
      name: "Tam Transparan",
      sub: "Arka plan tamamen görünür",
      alpha: 0.22, alphaSidebar: 0.18, alphaMain: 0.22, alphaCard: 0.24, alphaPlayer: 0.34,
      panelBlur: 10, panelSat: 1.30, acrylicNoise: 0.02, glassRim: true, bgDim: 0.28
    },
    glass: {
      name: "Buzlu Cam",
      sub: "Dengeli modern glassmorphism",
      alpha: 0.64, alphaSidebar: 0.60, alphaMain: 0.66, alphaCard: 0.58, alphaPlayer: 0.74,
      panelBlur: 22, panelSat: 1.45, acrylicNoise: 0.03, glassRim: true, bgDim: 0.48
    },
    mica: {
      name: "Windows Mica",
      sub: "Yumuşak saten dokulu cam",
      alpha: 0.78, alphaSidebar: 0.74, alphaMain: 0.80, alphaCard: 0.74, alphaPlayer: 0.84,
      panelBlur: 38, panelSat: 1.25, acrylicNoise: 0.04, glassRim: true, bgDim: 0.58
    },
    "neon-glass": {
      name: "Neon Cam",
      sub: "Işıltılı vurgu kenarlı cam",
      alpha: 0.46, alphaSidebar: 0.42, alphaMain: 0.48, alphaCard: 0.44, alphaPlayer: 0.60,
      panelBlur: 24, panelSat: 1.65, acrylicNoise: 0.05, glassRim: true, bgDim: 0.40
    },
    solid: {
      name: "Katı (Opak)",
      sub: "Klasik sıfır şeffaflık",
      alpha: 1.0, alphaSidebar: 1.0, alphaMain: 1.0, alphaCard: 1.0, alphaPlayer: 1.0,
      panelBlur: 0, panelSat: 1.0, acrylicNoise: 0.0, glassRim: false, bgDim: 0.90
    }
  };

  var WALLPAPER_GALLERY = [
    {
      id: "aurora-mesh",
      name: "Kuzey Işıkları",
      css: "radial-gradient(circle at 15% 20%, #10b981 0%, transparent 45%), radial-gradient(circle at 82% 24%, #38bdf8 0%, transparent 46%), radial-gradient(circle at 55% 88%, #8b5cf6 0%, transparent 52%), linear-gradient(135deg, #060b16, #0d162a)"
    },
    {
      id: "cyber-grid",
      name: "Siber Neon",
      css: "radial-gradient(circle at 20% 80%, #ec4899 0%, transparent 45%), radial-gradient(circle at 82% 18%, #06b6d4 0%, transparent 46%), radial-gradient(circle at 50% 50%, #4c1d95 0%, transparent 60%), linear-gradient(135deg, #070312, #120829)"
    },
    {
      id: "deep-ocean",
      name: "Derin Okyanus",
      css: "radial-gradient(circle at 25% 15%, #0284c7 0%, transparent 50%), radial-gradient(circle at 80% 82%, #0d9488 0%, transparent 52%), linear-gradient(160deg, #040d18, #082032, #040b14)"
    },
    {
      id: "sakura-mist",
      name: "Sakura Bulutu",
      css: "radial-gradient(circle at 22% 25%, #f472b6 0%, transparent 48%), radial-gradient(circle at 78% 76%, #fbbf24 0%, transparent 45%), linear-gradient(135deg, #1b0d1e, #2a132c)"
    },
    {
      id: "cosmic-nebula",
      name: "Kozmik Uzay",
      css: "radial-gradient(circle at 18% 72%, #6366f1 0%, transparent 48%), radial-gradient(circle at 78% 22%, #d946ef 0%, transparent 44%), radial-gradient(circle at 48% 44%, #1e1b4b 0%, transparent 58%), linear-gradient(135deg, #050510, #0d0a24)"
    },
    {
      id: "amber-ember",
      name: "Volkanik Kor",
      css: "radial-gradient(circle at 20% 82%, #f97316 0%, transparent 48%), radial-gradient(circle at 82% 20%, #e11d48 0%, transparent 46%), linear-gradient(145deg, #14080a, #240f12)"
    },
    {
      id: "emerald-forest",
      name: "Zümrüt Sis",
      css: "radial-gradient(circle at 20% 25%, #22c55e 0%, transparent 46%), radial-gradient(circle at 82% 78%, #14b8a6 0%, transparent 48%), linear-gradient(135deg, #05110b, #0c2117)"
    },
    {
      id: "minimal-obsidian",
      name: "Obsidiyen Işık",
      css: "radial-gradient(circle at 50% 0%, rgba(148,163,184,0.28) 0%, transparent 55%), linear-gradient(180deg, #0b0e14, #05070b)"
    }
  ];

  function ensureWallpaperLayer() {
    var layer = document.getElementById("sc-wallpaper-layer");
    if (!layer && document.body) {
      layer = document.createElement("div");
      layer.id = "sc-wallpaper-layer";
      layer.innerHTML =
        '<div class="sc-wp-image"></div>' +
        '<div class="sc-wp-gradient"></div>' +
        '<div class="sc-wp-dim"></div>' +
        '<div class="sc-wp-noise"></div>' +
        '<div class="sc-wp-chameleon"></div>';
      document.body.insertBefore(layer, document.body.firstChild);
    } else if (layer && !layer.querySelector(".sc-wp-noise")) {
      var n = document.createElement("div");
      n.className = "sc-wp-noise";
      layer.appendChild(n);
    }
  }

  function applySurfacePreset(modeKey) {
    var sp = SURFACE_PRESETS[modeKey];
    if (!sp) return;
    var t = state.theme;
    t.surfaceMode = modeKey;
    t.active = true;
    t.glassAlpha = sp.alpha;
    t.alphaSidebar = sp.alphaSidebar;
    t.alphaMain = sp.alphaMain;
    t.alphaCard = sp.alphaCard;
    t.alphaPlayer = sp.alphaPlayer;
    t.panelBlur = sp.panelBlur;
    t.panelSat = sp.panelSat;
    t.acrylicNoise = sp.acrylicNoise;
    t.glassRim = sp.glassRim;
    t.bgDim = sp.bgDim;
    saveState();
    applyThemeAndLayout();
    if (studioOpen) renderStudioContent();
    showToast("🪟 Yüzey uygulandı: " + sp.name);
  }

  function sendWindowEffectToBridge() {
    if (!communityState.bridgeOnline || typeof window.fetch !== "function") return;
    var url = (state.community && state.community.bridgeUrl) || "http://127.0.0.1:47891";
    window.fetch(url + "/api/window/effect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        opacity: state.theme.winOpacity,
        backdrop: state.theme.winBackdrop
      })
    }).then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok) showToast("🪟 Windows pencere efekti uygulandı (%" + state.theme.winOpacity + ")");
      }).catch(function () { /* ignore */ });
  }

  function applyThemeAndLayout() {
    ensureWallpaperLayer();
    var root = document.documentElement;
    var t = state.theme;
    var l = state.layout;
    var p = state.plugins;

    root.setAttribute("data-sc-theme-active", t.active ? "1" : "0");
    root.style.setProperty("--sc-bg-main", t.colors.bgMain);
    root.style.setProperty("--sc-bg-sidebar", t.colors.bgSidebar);
    root.style.setProperty("--sc-bg-card", t.colors.bgCard);
    root.style.setProperty("--sc-bg-elevated", t.colors.bgElevated);
    root.style.setProperty("--sc-bg-player", t.colors.bgPlayer);

    var effectiveAccent = t.colors.accent;
    if (p.chameleon.enabled && p.chameleon.mode === "accent" && lastChameleonColor) {
      effectiveAccent = lastChameleonColor;
    }
    root.style.setProperty("--sc-accent", effectiveAccent);
    root.style.setProperty("--sc-accent-2", t.colors.accent2);
    root.style.setProperty("--sc-text-main", t.colors.textMain);
    root.style.setProperty("--sc-text-muted", t.colors.textMuted);
    root.style.setProperty("--sc-border", hexToRgba(t.colors.border, 0.55));
    root.style.setProperty("--sc-glow", hexToRgba(effectiveAccent, 0.36));

    // Wallpaper handling (gallery / album / local / url / custom-gradient / gradient / none)
    var bgImg = "none";
    var bgGrad = "none";
    if (t.wallpaperType === "url" && t.wallpaperUrl) {
      bgImg = 'url("' + t.wallpaperUrl.replace(/"/g, '\\"') + '")';
    } else if (t.wallpaperType === "local" && cachedLocalWallpaper) {
      bgImg = 'url("' + cachedLocalWallpaper + '")';
    } else if (t.wallpaperType === "album" && currentTrack.cover) {
      bgImg = 'url("' + currentTrack.cover.replace(/"/g, '\\"') + '")';
    } else if (t.wallpaperType === "gallery") {
      var gal = WALLPAPER_GALLERY.find(function (g) { return g.id === t.wallpaperGalleryId; }) || WALLPAPER_GALLERY[0];
      bgGrad = gal ? gal.css : "none";
    } else if (t.wallpaperType === "custom-gradient") {
      bgGrad = "linear-gradient(" + (t.gradAngle || 135) + "deg, " + (t.gradColor1 || "#0b1120") + ", " + (t.gradColor2 || "#164e63") + ", " + (t.gradColor3 || "#3b0764") + ")";
    } else if (t.wallpaperType === "gradient") {
      bgGrad = t.wallpaperGradient || "none";
    }

    root.style.setProperty("--sc-bg-image", bgImg);
    root.style.setProperty("--sc-bg-gradient", bgGrad);
    root.style.setProperty("--sc-bg-size", t.bgFit === "repeat" ? "auto" : (t.bgFit || "cover"));
    root.style.setProperty("--sc-bg-repeat", t.bgFit === "repeat" ? "repeat" : "no-repeat");
    root.style.setProperty("--sc-bg-blur", t.bgBlur + "px");
    root.style.setProperty("--sc-bg-dim", String(t.bgDim));
    root.style.setProperty("--sc-bg-bright", String(t.bgBright == null ? 1 : t.bgBright));
    root.style.setProperty("--sc-bg-contrast", String(t.bgContrast == null ? 1 : t.bgContrast));
    root.style.setProperty("--sc-bg-sat", String(t.bgSat));
    root.setAttribute("data-sc-bg-anim", t.bgAnimated ? "1" : "0");

    // Surface Material & Independent Panel Transparencies (Acrylic / Mica / Transparent)
    root.setAttribute("data-sc-surface", t.surfaceMode || "acrylic");
    root.setAttribute("data-sc-glass-rim", t.glassRim ? "1" : "0");
    root.style.setProperty("--sc-glass-alpha", String(t.glassAlpha));
    root.style.setProperty("--sc-alpha-sidebar", String(t.alphaSidebar == null ? t.glassAlpha : t.alphaSidebar));
    root.style.setProperty("--sc-alpha-main", String(t.alphaMain == null ? t.glassAlpha : t.alphaMain));
    root.style.setProperty("--sc-alpha-card", String(t.alphaCard == null ? t.glassAlpha : t.alphaCard));
    root.style.setProperty("--sc-alpha-player", String(t.alphaPlayer == null ? Math.min(t.glassAlpha + 0.12, 0.98) : t.alphaPlayer));
    root.style.setProperty("--sc-panel-blur", t.panelBlur + "px");
    root.style.setProperty("--sc-panel-sat", String(t.panelSat == null ? 1.45 : t.panelSat));
    root.style.setProperty("--sc-acrylic-noise", String(t.acrylicNoise == null ? 0.06 : t.acrylicNoise));
    root.style.setProperty("--sc-shadow-depth", String(t.shadowDepth == null ? 0.36 : t.shadowDepth));

    // Typography & geometry
    var font = t.fontFamily === "custom" ? (t.customFont || "inherit") : t.fontFamily;
    root.style.setProperty("--sc-font-family", font);
    root.style.setProperty("--sc-font-scale", String(t.fontScale));
    root.style.setProperty("--sc-radius", t.radius + "px");
    root.style.setProperty("--sc-card-radius", t.cardRadius + "px");
    root.style.setProperty("--sc-btn-radius", t.buttonShape === "sharp" ? "4px" : (t.buttonShape === "soft" ? "10px" : "999px"));
    root.style.setProperty("--sc-cover-radius", t.coverShape === "sharp" ? "2px" : (t.coverShape === "circle" ? "50%" : Math.max(4, t.cardRadius - 4) + "px"));
    root.setAttribute("data-sc-cover-shape", t.coverShape || "soft");
    root.style.setProperty("--sc-border-width", t.borderWidth + "px");
    root.style.setProperty("--sc-sidebar-gap", t.sidebarGap + "px");
    root.setAttribute("data-sc-custom-sidebar-w", t.customSidebarWidth ? "1" : "0");
    root.style.setProperty("--sc-sidebar-width", (t.sidebarWidth || 270) + "px");

    // Studio opacity
    root.style.setProperty("--sc-ui-studio-opacity", String(state.studio.opacity));

    // Layout attributes
    root.setAttribute("data-sc-player-style", l.playerStyle);
    root.setAttribute("data-sc-density", l.density);
    root.setAttribute("data-sc-scrollbar", l.scrollbar);
    root.setAttribute("data-sc-hide-bell", l.hideBell ? "1" : "0");
    root.setAttribute("data-sc-hide-install", l.hideInstall ? "1" : "0");
    root.setAttribute("data-sc-hide-right", l.hideRight ? "1" : "0");
    root.setAttribute("data-sc-hide-friends", l.hideFriends ? "1" : "0");

    // Built-in plugin attributes
    root.setAttribute("data-sc-vinyl", p.vinyl.enabled ? "1" : "0");
    root.setAttribute("data-sc-vinyl-hole", p.vinyl.centerHole ? "1" : "0");
    root.style.setProperty("--sc-vinyl-speed", p.vinyl.speed + "s");
    root.setAttribute("data-sc-chameleon", p.chameleon.enabled ? "1" : "0");
    root.style.setProperty("--sc-chameleon-opacity", String(p.chameleon.opacity));
    root.setAttribute("data-sc-motion", p.smoothMotion.enabled ? "1" : "0");
    root.setAttribute("data-sc-lightbox", p.coverLightbox.enabled ? "1" : "0");

    // Hidden elements from Element Picker
    var hideCss = (state.hiddenSelectors || [])
      .filter(Boolean)
      .map(function (sel) { return sel + " { display: none !important; }"; })
      .join("\n");
    ensureStyleTag("sc-hidden-elements-css", hideCss);

    // Custom Raw CSS
    ensureStyleTag("sc-user-custom-css", state.customCSS || "");

    // Sync widgets
    syncFloatingTrigger();
    syncTopbarElements();
    syncEqualizerWidget();
    if (studioOpen && state.studio.mode === "page") {
      setTimeout(syncPageBounds, 40);
    }
  }

  /* ========================================================================
     6. LIVE SPOTIFY TRACK & PLAYBACK OBSERVER + CHAMELEON COLOR SYNC
     ======================================================================== */

  var currentTrack = { title: "", artist: "", cover: "" };
  var currentIsPlaying = false;
  var lastChameleonColor = "";
  var extractedSwatches = [];

  function hashColorFromString(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h |= 0;
    }
    var hue = Math.abs(h) % 360;
    return hslToHex(hue, 72, 56);
  }

  function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    var a = s * Math.min(l, 1 - l);
    var f = function (n) {
      var k = (n + h / 30) % 12;
      var color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, "0");
    };
    return "#" + f(0) + f(8) + f(4);
  }

  function extractColorsFromCover(coverUrl, fallbackSeed) {
    if (!coverUrl) return;
    try {
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        try {
          var canvas = document.createElement("canvas");
          canvas.width = 24;
          canvas.height = 24;
          var ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, 24, 24);
          var data = ctx.getImageData(0, 0, 24, 24).data;
          var buckets = [];
          for (var i = 0; i < data.length; i += 16) {
            var r = data[i], g = data[i + 1], b = data[i + 2];
            var max = Math.max(r, g, b), min = Math.min(r, g, b);
            var sat = max === 0 ? 0 : (max - min) / max;
            var bright = (r + g + b) / 3;
            if (bright > 35 && bright < 235) {
              buckets.push({ r: r, g: g, b: b, score: sat * 2 + (bright / 255) * 0.4 });
            }
          }
          buckets.sort(function (a, b) { return b.score - a.score; });
          var top = buckets[0] || { r: 34, g: 197, b: 94 };
          var toHex = function (c) {
            return "#" + [c.r, c.g, c.b].map(function (n) { return n.toString(16).padStart(2, "0"); }).join("");
          };
          lastChameleonColor = toHex(top);
          extractedSwatches = [];
          [0, Math.floor(buckets.length * 0.25), Math.floor(buckets.length * 0.5), Math.floor(buckets.length * 0.75)]
            .forEach(function (idx) {
              if (buckets[idx]) {
                var hx = toHex(buckets[idx]);
                if (extractedSwatches.indexOf(hx) === -1) extractedSwatches.push(hx);
              }
            });
          document.documentElement.style.setProperty("--sc-chameleon-color", lastChameleonColor);
          if (state.plugins.chameleon.enabled && state.plugins.chameleon.mode === "accent") {
            applyThemeAndLayout();
          }
        } catch (err) {
          // CORS tainted canvas fallback
          lastChameleonColor = hashColorFromString(fallbackSeed || coverUrl);
          extractedSwatches = [lastChameleonColor, state.theme.colors.accent, state.theme.colors.accent2];
          document.documentElement.style.setProperty("--sc-chameleon-color", lastChameleonColor);
        }
      };
      img.onerror = function () {
        lastChameleonColor = hashColorFromString(fallbackSeed || coverUrl);
        document.documentElement.style.setProperty("--sc-chameleon-color", lastChameleonColor);
      };
      img.src = coverUrl;
    } catch (e) {
      lastChameleonColor = hashColorFromString(fallbackSeed || "spotify");
      document.documentElement.style.setProperty("--sc-chameleon-color", lastChameleonColor);
    }
  }

  function pollSpotifyState() {
    var titleEl = document.querySelector('[data-testid="context-item-info-title"]') ||
                  document.querySelector('[data-testid="now-playing-widget"] a[data-testid="context-item-link"]');
    var artistEl = document.querySelector('[data-testid="context-item-info-subtitles"]');
    var coverEl = document.querySelector('[data-testid="now-playing-widget"] [data-testid="cover-art-image"]') ||
                  document.querySelector('[data-testid="now-playing-bar"] img');
    var playBtn = document.querySelector('[data-testid="control-button-playpause"]');

    var title = titleEl ? titleEl.textContent.trim() : "";
    var artist = artistEl ? artistEl.textContent.trim() : "";
    var cover = coverEl ? (coverEl.currentSrc || coverEl.src || "") : "";

    var playing = false;
    if (playBtn) {
      var label = (playBtn.getAttribute("aria-label") || playBtn.getAttribute("title") || "").toLowerCase();
      var simAttr = playBtn.getAttribute("data-sc-sim-playing");
      if (simAttr !== null) {
        playing = simAttr === "1";
      } else {
        playing = label.indexOf("pause") !== -1 || label.indexOf("duraklat") !== -1;
      }
    }

    if (playing !== currentIsPlaying) {
      currentIsPlaying = playing;
      document.documentElement.setAttribute("data-sc-playing", playing ? "1" : "0");
      emit("playStateChange", { isPlaying: playing });
      updateCinemaView();
    }

    if (title !== currentTrack.title || artist !== currentTrack.artist || cover !== currentTrack.cover) {
      currentTrack = { title: title, artist: artist, cover: cover };
      emit("trackChange", Object.assign({}, currentTrack));
      if (cover) {
        extractColorsFromCover(cover, title + artist);
      }
      if (state.theme.wallpaperType === "album") {
        applyThemeAndLayout();
      }
      updateCinemaView();
    }
  }

  /* ========================================================================
     7. SPOTIFY DOM INJECTION (Topbar Button, Personal Pill, Equalizer)
     ======================================================================== */

  var pomoSeconds = 25 * 60;
  var pomoRunning = false;
  var pomoInterval = null;

  function formatMMSS(sec) {
    var m = String(Math.floor(sec / 60)).padStart(2, "0");
    var s = String(sec % 60).padStart(2, "0");
    return m + ":" + s;
  }

  function togglePomodoro() {
    if (pomoRunning) {
      pomoRunning = false;
      clearInterval(pomoInterval);
      pomoInterval = null;
      showToast("⏱ Pomodoro duraklatıldı");
    } else {
      pomoRunning = true;
      showToast("🎯 Pomodoro başladı (25 dk odak)");
      pomoInterval = setInterval(function () {
        pomoSeconds--;
        if (pomoSeconds <= 0) {
          pomoRunning = false;
          clearInterval(pomoInterval);
          pomoInterval = null;
          pomoSeconds = 25 * 60;
          showToast("🎉 Pomodoro tamamlandı! Kısa bir mola zamanı.");
        }
        updatePersonalPillClock();
      }, 1000);
    }
    updatePersonalPillClock();
  }

  function resetPomodoro() {
    pomoRunning = false;
    clearInterval(pomoInterval);
    pomoInterval = null;
    pomoSeconds = 25 * 60;
    updatePersonalPillClock();
    showToast("⏱ Pomodoro 25:00 olarak sıfırlandı");
  }

  function updatePersonalPillClock() {
    var clockEl = document.getElementById("sc-personal-clock");
    if (clockEl) clockEl.textContent = formatTime(new Date());
    var pomoBtn = document.getElementById("sc-personal-pomo");
    if (pomoBtn) {
      pomoBtn.textContent = (pomoRunning ? "⏸ " : "🍅 ") + formatMMSS(pomoSeconds);
      pomoBtn.classList.toggle("running", pomoRunning);
    }
    var cinemaClock = document.getElementById("sc-cinema-clock");
    if (cinemaClock) cinemaClock.textContent = formatTime(new Date());
  }

  var STORE_ICON_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M4.6 3.2H19.4C20.1 3.2 20.7 3.65 20.9 4.3L22 8.5A2.5 2.5 0 0 1 17 8.5A2.5 2.5 0 0 1 12 8.5A2.5 2.5 0 0 1 7 8.5A2.5 2.5 0 0 1 2 8.5L3.1 4.3C3.3 3.65 3.9 3.2 4.6 3.2Z"/>' +
    '<path d="M4.2 12.4H19.8V19.2C19.8 20.1 19.1 20.8 18.2 20.8H14.4V16C14.4 15.45 13.95 15 13.4 15H10.6C10.05 15 9.6 15.45 9.6 16V20.8H5.8C4.9 20.8 4.2 20.1 4.2 19.2Z"/>' +
    "</svg>";

  function findHomeButton() {
    return (
      document.querySelector('button[data-testid="home-button"]') ||
      document.querySelector('[data-testid="global-nav-bar"] button[aria-label="Ana Sayfa"]') ||
      document.querySelector('[data-testid="global-nav-bar"] button[aria-label="Ana sayfa"]') ||
      document.querySelector('[data-testid="global-nav-bar"] button[aria-label="Home"]')
    );
  }

  function findGlobalNavTarget() {
    return (
      document.querySelector('[data-testid="global-nav-bar"] .sc-nav-anchor') ||
      document.querySelector('[data-testid="global-nav-bar"]') ||
      document.querySelector(".Root__globalNav") ||
      document.querySelector("header[data-testid='topbar']")
    );
  }

  function syncTopbarElements() {
    var nav = findGlobalNavTarget();
    var homeBtn = findHomeButton();

    // 1. Personal Pill (only if user explicitly enables it in Plugins)
    var existingPill = document.getElementById("sc-personal-pill");
    if (nav && state.plugins.personalBar.enabled) {
      if (!existingPill) {
        existingPill = document.createElement("div");
        existingPill.id = "sc-personal-pill";
        existingPill.className = "sc-personal-pill";
        nav.appendChild(existingPill);
      }
      var p = state.personal;
      var structKey = [p.avatarEmoji, p.greeting, p.displayName, state.plugins.personalBar.showClock, state.plugins.personalBar.showPomodoro].join("|");
      if (existingPill._structKey !== structKey) {
        existingPill._structKey = structKey;
        var html = '<span>' + escapeHtml(p.avatarEmoji || "🎧") + " " + escapeHtml(p.greeting || "Hoş geldin") + ", <strong>" + escapeHtml(p.displayName || "Kullanıcı") + "</strong></span>";
        if (state.plugins.personalBar.showClock) {
          html += '<span class="sc-p-clock" id="sc-personal-clock">' + formatTime(new Date()) + "</span>";
        }
        if (state.plugins.personalBar.showPomodoro) {
          html += '<button type="button" class="sc-p-pomo' + (pomoRunning ? " running" : "") + '" id="sc-personal-pomo" title="Başlat/Duraklat (Sağ tık: Sıfırla)">' + (pomoRunning ? "⏸ " : "🍅 ") + formatMMSS(pomoSeconds) + "</button>";
        }
        existingPill.innerHTML = html;
        var pomoBtn = document.getElementById("sc-personal-pomo");
        if (pomoBtn) {
          pomoBtn.onclick = togglePomodoro;
          pomoBtn.oncontextmenu = function (e) { e.preventDefault(); resetPomodoro(); };
        }
      }
    } else if (existingPill) {
      existingPill.remove();
    }

    // 2. Cinema Quick Icon Button (icon-only, optional)
    var existingCinemaBtn = document.getElementById("sc-nav-cinema-btn");
    if (nav && state.plugins.cinema.enabled && state.plugins.cinema.showTopbarBtn) {
      if (!existingCinemaBtn) {
        existingCinemaBtn = document.createElement("button");
        existingCinemaBtn.id = "sc-nav-cinema-btn";
        existingCinemaBtn.type = "button";
        existingCinemaBtn.className = "sc-nav-trigger";
        existingCinemaBtn.title = "Sinema / Zen Modu (Alt+Z)";
        existingCinemaBtn.textContent = "🎬";
        existingCinemaBtn.onclick = toggleCinemaMode;
        nav.appendChild(existingCinemaBtn);
      }
    } else if (existingCinemaBtn) {
      existingCinemaBtn.remove();
    }

    // 3. Custom Plugin Topbar Buttons (icon-only compact)
    if (nav) {
      Object.keys(customTopbarButtons).forEach(function (id) {
        var opts = customTopbarButtons[id];
        var btnId = "sc-custom-tb-" + id;
        var btn = document.getElementById(btnId);
        if (!btn) {
          btn = document.createElement("button");
          btn.id = btnId;
          btn.type = "button";
          btn.className = "sc-nav-trigger";
          nav.appendChild(btn);
        }
        var nextText = opts.icon || "✦";
        if (btn.textContent !== nextText) btn.textContent = nextText;
        btn.title = opts.title || opts.label || id;
        btn.onclick = function () {
          if (typeof opts.onClick === "function") opts.onClick(SpoticoreAPI);
        };
      });
    }

    // 4. Main Spoticore Storefront Circle Button — Mounted on document.body (position: fixed)
    //    Pinned pixel-perfectly to the LEFT of Spotify's Home button so Spotify's #global-nav-bar
    //    DOM tree is NEVER mutated (zero overlap with Search / Bell / Avatar, 100% clickable!).
    var showTopbar = state.studio.triggerMode !== "shortcut";
    var trigger = document.getElementById("sc-nav-studio-btn");
    if (showTopbar && homeBtn) {
      if (!trigger) {
        trigger = document.createElement("button");
        trigger.id = "sc-nav-studio-btn";
        trigger.type = "button";
        trigger.className = "sc-store-circle-btn";
        trigger.setAttribute("aria-label", "Spoticore Mağaza");
        trigger.title = "Spoticore Mağaza";
        trigger.style.setProperty("-webkit-app-region", "no-drag", "important");
        trigger.style.setProperty("app-region", "no-drag", "important");
        trigger.innerHTML = STORE_ICON_SVG;
        trigger.addEventListener("mousedown", function (ev) {
          ev.stopPropagation();
        });
        trigger.addEventListener("pointerdown", function (ev) {
          ev.stopPropagation();
        });
        trigger.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          handleStoreButtonToggle();
        });
        document.body.appendChild(trigger);
      } else if (trigger.parentElement !== document.body) {
        document.body.appendChild(trigger);
      }
      trigger.classList.toggle("active", studioOpen);
      positionStoreButton(homeBtn, trigger);
    } else if (trigger) {
      trigger.remove();
    }
  }

  var homeResizeObserver = null;
  var observedHomeEl = null;

  function positionStoreButton(homeBtn, trigger) {
    var hb = homeBtn || findHomeButton();
    var tr = trigger || document.getElementById("sc-nav-studio-btn");
    if (!hb || !tr) return;
    var r = hb.getBoundingClientRect();
    if (!r || r.width < 10 || r.height < 10) return;

    var size = Math.round(r.height);
    var left = Math.round(r.left - size - 8);
    if (left < 8) left = Math.round(r.right + 8);
    var top = Math.round(r.top);

    tr.style.top = top + "px";
    tr.style.left = left + "px";
    tr.style.width = size + "px";
    tr.style.height = size + "px";
    tr.style.minWidth = size + "px";
    tr.style.minHeight = size + "px";

    if (typeof window.ResizeObserver === "function" && observedHomeEl !== hb) {
      if (homeResizeObserver) homeResizeObserver.disconnect();
      observedHomeEl = hb;
      homeResizeObserver = new window.ResizeObserver(function () {
        positionStoreButton();
      });
      homeResizeObserver.observe(hb);
      if (hb.parentElement) homeResizeObserver.observe(hb.parentElement);
    }
  }

  window.addEventListener("resize", function () {
    positionStoreButton();
  });

  var lastStoreToggleTs = 0;
  function handleStoreButtonToggle() {
    var now = Date.now();
    if (now - lastStoreToggleTs < 180) return;
    lastStoreToggleTs = now;
    toggleStudio();
  }

  // Capture-phase fallback so Spotify's global nav listeners can never swallow clicks on our Store button
  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#sc-nav-studio-btn")) {
      ev.preventDefault();
      ev.stopPropagation();
      handleStoreButtonToggle();
    }
  }, true);

  function syncFloatingTrigger() {
    var btn = document.getElementById("sc-floating-trigger");
    if (btn) btn.remove();
  }

  function syncEqualizerWidget() {
    var existing = document.getElementById("sc-eq-widget");
    var host = document.querySelector('[data-testid="now-playing-widget"]');
    if (!state.plugins.equalizer.enabled || !host) {
      if (existing) existing.remove();
      return;
    }
    var count = Math.max(4, Math.min(12, Number(state.plugins.equalizer.bars) || 6));
    if (!existing || existing.childElementCount !== count) {
      if (existing) existing.remove();
      existing = document.createElement("div");
      existing.id = "sc-eq-widget";
      existing.className = "sc-eq-widget";
      existing.title = "Spoticore Ekolayzer";
      var barsHtml = "";
      for (var i = 0; i < count; i++) {
        var dur = (0.55 + ((i * 19) % 7) * 0.11).toFixed(2);
        var delay = ((i * 0.13) % 0.7).toFixed(2);
        barsHtml += '<span class="sc-eq-bar" style="--d:' + dur + "s;--delay:-" + delay + 's"></span>';
      }
      existing.innerHTML = barsHtml;
      host.appendChild(existing);
    }
  }

  /* ========================================================================
     8. CINEMA MODE, COVER LIGHTBOX, COMMAND PALETTE & ELEMENT PICKER
     ======================================================================== */

  var cinemaOpen = false;

  function ensureCinemaOverlay() {
    var el = document.getElementById("sc-cinema-overlay");
    if (el) return el;
    el = document.createElement("div");
    el.id = "sc-cinema-overlay";
    el.innerHTML =
      '<div class="sc-cinema-bg" id="sc-cinema-bg"></div>' +
      '<div class="sc-cinema-vignette"></div>' +
      '<div class="sc-cinema-top">' +
      '  <div><div class="sc-cinema-clock" id="sc-cinema-clock">' + formatTime(new Date()) + '</div><div class="sc-cinema-motto" id="sc-cinema-motto"></div></div>' +
      '  <div class="sc-btn-group">' +
      '    <button type="button" class="sc-btn" id="sc-cinema-vinyl-toggle">💿 Plak</button>' +
      '    <button type="button" class="sc-btn" id="sc-cinema-close">✕ Çıkış (ESC)</button>' +
      '  </div>' +
      '</div>' +
      '<div class="sc-cinema-main">' +
      '  <img class="sc-cinema-art" id="sc-cinema-art" alt="Kapak">' +
      '  <div><div class="sc-cinema-title" id="sc-cinema-title">Şarkı Bekleniyor</div><div class="sc-cinema-artist" id="sc-cinema-artist">Spotify üzerinden bir parça çal</div></div>' +
      '  <div class="sc-cinema-controls">' +
      '    <button type="button" class="sc-cinema-btn" id="sc-cinema-prev" title="Önceki">⏮</button>' +
      '    <button type="button" class="sc-cinema-btn primary" id="sc-cinema-play" title="Çal / Duraklat">▶</button>' +
      '    <button type="button" class="sc-cinema-btn" id="sc-cinema-next" title="Sonraki">⏭</button>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(el);

    document.getElementById("sc-cinema-close").onclick = function () { toggleCinemaMode(false); };
    document.getElementById("sc-cinema-vinyl-toggle").onclick = function () {
      state.plugins.cinema.vinylArt = !state.plugins.cinema.vinylArt;
      saveState();
      updateCinemaView();
    };
    document.getElementById("sc-cinema-prev").onclick = function () {
      var b = document.querySelector('[data-testid="control-button-skip-back"]');
      if (b) b.click();
    };
    document.getElementById("sc-cinema-play").onclick = function () {
      var b = document.querySelector('[data-testid="control-button-playpause"]');
      if (b) b.click();
    };
    document.getElementById("sc-cinema-next").onclick = function () {
      var b = document.querySelector('[data-testid="control-button-skip-forward"]');
      if (b) b.click();
    };
    return el;
  }

  function updateCinemaView() {
    if (!cinemaOpen) return;
    var bg = document.getElementById("sc-cinema-bg");
    var art = document.getElementById("sc-cinema-art");
    var title = document.getElementById("sc-cinema-title");
    var artist = document.getElementById("sc-cinema-artist");
    var play = document.getElementById("sc-cinema-play");
    var clock = document.getElementById("sc-cinema-clock");
    var motto = document.getElementById("sc-cinema-motto");
    if (!art) return;

    if (currentTrack.cover) {
      bg.style.backgroundImage = 'url("' + currentTrack.cover + '")';
      art.src = currentTrack.cover;
      art.style.display = "block";
    } else {
      art.style.display = "none";
    }
    art.classList.toggle("vinyl", !!state.plugins.cinema.vinylArt);
    title.textContent = currentTrack.title || "Parça Seçilmedi";
    artist.textContent = currentTrack.artist || "Spotify'dan bir şarkı başlat";
    play.textContent = currentIsPlaying ? "⏸" : "▶";
    clock.style.display = state.plugins.cinema.showClock ? "block" : "none";
    clock.textContent = formatTime(new Date());
    motto.textContent = state.personal.motto || "";
  }

  function toggleCinemaMode(force) {
    var el = ensureCinemaOverlay();
    cinemaOpen = typeof force === "boolean" ? force : !cinemaOpen;
    el.classList.toggle("open", cinemaOpen);
    if (cinemaOpen) updateCinemaView();
  }

  /* Cover HD Lightbox */
  function openCoverLightbox() {
    if (!state.plugins.coverLightbox.enabled || !currentTrack.cover) return;
    var ov = document.getElementById("sc-lightbox-overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "sc-lightbox-overlay";
      ov.onclick = function (e) { if (e.target === ov) ov.classList.remove("open"); };
      document.body.appendChild(ov);
    }
    var swatches = (extractedSwatches.length ? extractedSwatches : [lastChameleonColor || state.theme.colors.accent])
      .map(function (hex) {
        return '<button type="button" class="sc-chip" data-apply-hex="' + escapeHtml(hex) + '">' +
          '<span style="width:12px;height:12px;border-radius:50%;background:' + escapeHtml(hex) + ';display:inline-block"></span>' +
          escapeHtml(hex) + ' (Vurgu Yap)</button>';
      }).join("");

    ov.innerHTML =
      '<div class="sc-lightbox-card">' +
      '  <img src="' + escapeHtml(currentTrack.cover) + '" alt="Kapak">' +
      '  <div style="text-align:center"><div style="font-size:17px;font-weight:700">' + escapeHtml(currentTrack.title) + '</div>' +
      '  <div style="font-size:13px;color:#94a3b8;margin-top:3px">' + escapeHtml(currentTrack.artist) + '</div></div>' +
      '  <div class="sc-chip-list" style="justify-content:center">' + swatches + '</div>' +
      '  <button type="button" class="sc-btn" id="sc-lb-close">Kapat</button>' +
      '</div>';

    ov.querySelectorAll("[data-apply-hex]").forEach(function (btn) {
      btn.onclick = function () {
        var hx = btn.getAttribute("data-apply-hex");
        state.theme.colors.accent = hx;
        state.theme.active = true;
        saveState();
        applyThemeAndLayout();
        showToast("🎨 Vurgu rengi kapaktan uygulandı: " + hx);
      };
    });
    document.getElementById("sc-lb-close").onclick = function () { ov.classList.remove("open"); };
    ov.classList.add("open");
  }

  document.addEventListener("click", function (e) {
    if (!state.plugins.coverLightbox.enabled || pickerActive) return;
    var img = e.target && e.target.closest ? e.target.closest('[data-testid="now-playing-widget"] [data-testid="cover-art-image"]') : null;
    if (img) {
      e.preventDefault();
      e.stopPropagation();
      openCoverLightbox();
    }
  }, true);

  /* Interactive Element Picker */
  var pickerActive = false;
  var pickerHovered = null;

  function buildSmartSelector(el) {
    if (!el || el === document.body || el === document.documentElement) return "";
    var testId = el.getAttribute("data-testid");
    if (testId) return '[data-testid="' + testId.replace(/"/g, '\\"') + '"]';
    if (el.id && !/^sc-|^spoticore/.test(el.id)) return "#" + el.id;
    var cls = Array.from(el.classList || []).filter(function (c) { return c && c.indexOf("sc-picker") === -1; });
    if (cls.length) return el.tagName.toLowerCase() + "." + cls.slice(0, 2).join(".");
    var parent = el.parentElement;
    if (parent && parent !== document.body) {
      var pSel = buildSmartSelector(parent);
      if (pSel) return pSel + " > " + el.tagName.toLowerCase();
    }
    return el.tagName.toLowerCase();
  }

  function isSpoticoreNode(el) {
    return !!(el && el.closest && el.closest("#spoticore-studio, #sc-picker-hud, #sc-cmd-overlay, #sc-cinema-overlay, #sc-lightbox-overlay, #sc-toast-container, #sc-floating-trigger"));
  }

  function ensurePickerHud() {
    var hud = document.getElementById("sc-picker-hud");
    if (hud) return hud;
    hud = document.createElement("div");
    hud.id = "sc-picker-hud";
    hud.innerHTML =
      '<span>🎯 <strong>Öğe Seçici:</strong> Gizlemek için herhangi bir Spotify öğesine tıkla</span>' +
      '<span id="sc-picker-selector">...</span>' +
      '<button type="button" class="sc-btn sc-btn-sm sc-btn-danger" id="sc-picker-cancel">İptal (ESC)</button>';
    document.body.appendChild(hud);
    document.getElementById("sc-picker-cancel").onclick = stopElementPicker;
    return hud;
  }

  function startElementPicker() {
    pickerActive = true;
    closeStudio();
    ensurePickerHud().classList.add("open");
    showToast("🎯 Öğe Seçici aktif — gizlemek istediğin öğeye tıkla");
  }

  function stopElementPicker() {
    pickerActive = false;
    if (pickerHovered) {
      pickerHovered.classList.remove("sc-picker-highlight");
      pickerHovered = null;
    }
    var hud = document.getElementById("sc-picker-hud");
    if (hud) hud.classList.remove("open");
  }

  document.addEventListener("mousemove", function (e) {
    if (!pickerActive) return;
    var target = e.target;
    if (isSpoticoreNode(target)) return;
    if (pickerHovered && pickerHovered !== target) {
      pickerHovered.classList.remove("sc-picker-highlight");
    }
    pickerHovered = target;
    pickerHovered.classList.add("sc-picker-highlight");
    var selEl = document.getElementById("sc-picker-selector");
    if (selEl) selEl.textContent = buildSmartSelector(target);
  }, true);

  document.addEventListener("click", function (e) {
    if (!pickerActive) return;
    if (isSpoticoreNode(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    var sel = buildSmartSelector(e.target);
    stopElementPicker();
    if (sel) {
      if (state.hiddenSelectors.indexOf(sel) === -1) {
        state.hiddenSelectors.push(sel);
        saveState();
        applyThemeAndLayout();
        showToast("👁️ Gizlendi: " + sel);
      }
      state.studio.activeTab = "layout";
      openStudio();
    }
  }, true);

  /* Command Palette (Alt+K) */
  var cmdOpen = false;
  var cmdSelectedIndex = 0;

  function getCommands() {
    var cmds = [
      { label: "Spoticore Stüdyo'yu Aç / Kapat", cat: "Stüdyo", run: toggleStudio },
      { label: "Sinema / Zen Modunu Aç / Kapat", cat: "Eklenti", run: function () { toggleCinemaMode(); } },
      { label: "Görsel Öğe Seçiciyi Başlat (Gizle/Özelleştir)", cat: "Düzen", run: startElementPicker },
      { label: "Tema Stüdyosuna Git", cat: "Sekme", run: function () { state.studio.activeTab = "theme"; openStudio(); } },
      { label: "Arka Plan & Acrylic Cam Stüdyosuna Git", cat: "Sekme", run: function () { state.studio.activeTab = "backdrop"; openStudio(); } },
      { label: "Yüzey: Windows Acrylic Uygula", cat: "Cam", run: function () { applySurfacePreset("acrylic"); } },
      { label: "Yüzey: Tam Transparan Uygula", cat: "Cam", run: function () { applySurfacePreset("transparent"); } },
      { label: "Yüzey: Windows Mica Uygula", cat: "Cam", run: function () { applySurfacePreset("mica"); } },
      { label: "Arka Plan: Çalan Şarkı Kapağı Yap", cat: "Arka Plan", run: function () { state.theme.wallpaperType = "album"; state.theme.active = true; saveState(); applyThemeAndLayout(); showToast("🎵 Çalan albüm kapağı arka plan yapıldı!"); } },
      { label: "Topluluk Merkezine Git (Temalar & Eklentiler)", cat: "Topluluk", run: function () { state.studio.activeTab = "community"; openStudio(); } },
      { label: "Eklenti Merkezine Git", cat: "Sekme", run: function () { state.studio.activeTab = "plugins"; openStudio(); } },
      { label: "Canlı CSS Editörüne Git", cat: "Sekme", run: function () { state.studio.activeTab = "css"; openStudio(); } },
      { label: "Kendi Eklentilerin Sekmesine Git", cat: "Sekme", run: function () { state.studio.activeTab = "custom"; openStudio(); } },
      { label: "Pomodoro Başlat / Duraklat", cat: "Odak", run: togglePomodoro },
      { label: "Oynatma Çubuğu: Yüzen Ada", cat: "Düzen", run: function () { state.layout.playerStyle = "floating"; saveState(); applyThemeAndLayout(); showToast("📐 Yüzen Ada uygulandı"); } },
      { label: "Oynatma Çubuğu: Cam Kapsül (Pill)", cat: "Düzen", run: function () { state.layout.playerStyle = "pill"; saveState(); applyThemeAndLayout(); showToast("📐 Cam Kapsül uygulandı"); } },
      { label: "Oynatma Çubuğu: Üst Çubuk", cat: "Düzen", run: function () { state.layout.playerStyle = "top"; saveState(); applyThemeAndLayout(); showToast("📐 Üst Çubuk uygulandı"); } },
      { label: "Oynatma Çubuğu: Klasik", cat: "Düzen", run: function () { state.layout.playerStyle = "classic"; saveState(); applyThemeAndLayout(); showToast("📐 Klasik düzen uygulandı"); } }
    ];
    Object.keys(PRESETS).forEach(function (key) {
      cmds.push({
        label: "Tema Uygula: " + PRESETS[key].name,
        cat: "Tema",
        run: function () { applyPreset(key); }
      });
    });
    Object.keys(state.profiles || {}).forEach(function (pName) {
      cmds.push({
        label: "Profile Geç: " + pName,
        cat: "Profil",
        run: function () { loadProfile(pName); }
      });
    });
    return cmds;
  }

  function ensureCmdOverlay() {
    var ov = document.getElementById("sc-cmd-overlay");
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = "sc-cmd-overlay";
    ov.innerHTML =
      '<div class="sc-cmd-box">' +
      '  <input type="text" class="sc-cmd-input" id="sc-cmd-input" placeholder="Komut, tema, eklenti veya profil ara... (ESC ile kapat)">' +
      '  <div class="sc-cmd-list" id="sc-cmd-list"></div>' +
      '</div>';
    ov.onclick = function (e) { if (e.target === ov) toggleCommandPalette(false); };
    document.body.appendChild(ov);

    var input = document.getElementById("sc-cmd-input");
    input.oninput = function () {
      cmdSelectedIndex = 0;
      renderCommandList(input.value);
    };
    input.onkeydown = function (e) {
      var list = document.querySelectorAll("#sc-cmd-list .sc-cmd-item");
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelectedIndex = Math.min(list.length - 1, cmdSelectedIndex + 1);
        renderCommandList(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelectedIndex = Math.max(0, cmdSelectedIndex - 1);
        renderCommandList(input.value);
      } else if (e.key === "Enter" && list[cmdSelectedIndex]) {
        e.preventDefault();
        list[cmdSelectedIndex].click();
      }
    };
    return ov;
  }

  function renderCommandList(query) {
    var listEl = document.getElementById("sc-cmd-list");
    if (!listEl) return;
    var q = (query || "").toLowerCase().trim();
    var filtered = getCommands().filter(function (c) {
      return !q || c.label.toLowerCase().indexOf(q) !== -1 || c.cat.toLowerCase().indexOf(q) !== -1;
    });
    listEl.innerHTML = "";
    filtered.slice(0, 14).forEach(function (cmd, idx) {
      var item = document.createElement("div");
      item.className = "sc-cmd-item" + (idx === cmdSelectedIndex ? " selected" : "");
      item.innerHTML = '<span>' + escapeHtml(cmd.label) + '</span><span class="sc-cmd-cat">' + escapeHtml(cmd.cat) + '</span>';
      item.onclick = function () {
        toggleCommandPalette(false);
        cmd.run();
      };
      listEl.appendChild(item);
    });
  }

  function toggleCommandPalette(force) {
    if (!state.plugins.commandPalette.enabled && force !== false) return;
    var ov = ensureCmdOverlay();
    cmdOpen = typeof force === "boolean" ? force : !cmdOpen;
    ov.classList.toggle("open", cmdOpen);
    if (cmdOpen) {
      var inp = document.getElementById("sc-cmd-input");
      inp.value = "";
      cmdSelectedIndex = 0;
      renderCommandList("");
      setTimeout(function () { inp.focus(); }, 20);
    }
  }

  /* ========================================================================
     9. CUSTOM USER PLUGINS RUNTIME
     ======================================================================== */

  function syncCustomPlugins() {
    // Cleanup previously run custom plugins
    Object.keys(activeCustomCleanups).forEach(function (id) {
      try {
        if (typeof activeCustomCleanups[id] === "function") activeCustomCleanups[id]();
      } catch (e) { /* ignore */ }
      delete activeCustomCleanups[id];
    });

    // Remove stale custom plugin CSS tags
    document.querySelectorAll('style[id^="sc-cplug-css-"]').forEach(function (s) { s.remove(); });

    (state.customPlugins || []).forEach(function (plug) {
      if (!plug.enabled) return;
      if (plug.css) {
        ensureStyleTag("sc-cplug-css-" + plug.id, plug.css);
      }
      if (plug.js && plug.js.trim()) {
        if (cspAllowsEval) {
          try {
            var runner = new Function("Spoticore", plug.js);
            var cleanup = runner(SpoticoreAPI);
            if (typeof cleanup === "function") {
              activeCustomCleanups[plug.id] = cleanup;
            }
          } catch (err) {
            console.error("[Spoticore] Özel eklenti hatası (" + plug.name + "):", err);
          }
        }
      }
    });
  }

  /* ========================================================================
     10. PRESETS & PROFILES ACTIONS
     ======================================================================== */

  function applyPreset(key) {
    var pr = PRESETS[key];
    if (!pr) return;
    state.theme.preset = key;
    state.theme.active = pr.active;
    state.theme.colors = Object.assign({}, pr.colors);
    state.theme.wallpaperGradient = pr.gradient;
    if (state.theme.wallpaperType === "gradient" || state.theme.wallpaperType === "none") {
      state.theme.wallpaperType = pr.gradient === "none" ? "none" : "gradient";
    }
    state.theme.radius = pr.radius;
    state.theme.cardRadius = pr.cardRadius;
    saveState();
    applyThemeAndLayout();
    if (studioOpen) renderStudioContent();
    showToast("🎨 Tema uygulandı: " + pr.name);
  }

  function saveCurrentAsProfile(name) {
    var clean = (name || "").trim();
    if (!clean) return;
    state.profiles[clean] = {
      savedAt: new Date().toISOString(),
      theme: JSON.parse(JSON.stringify(state.theme)),
      layout: JSON.parse(JSON.stringify(state.layout)),
      plugins: JSON.parse(JSON.stringify(state.plugins)),
      hiddenSelectors: JSON.parse(JSON.stringify(state.hiddenSelectors)),
      customCSS: state.customCSS
    };
    saveState();
    if (studioOpen) renderStudioContent();
    showToast("💾 Profil kaydedildi: " + clean);
  }

  function loadProfile(name) {
    var prof = state.profiles[name];
    if (!prof) return;
    state.theme = deepMerge(createDefaultState().theme, JSON.parse(JSON.stringify(prof.theme)));
    state.layout = deepMerge(createDefaultState().layout, JSON.parse(JSON.stringify(prof.layout)));
    state.plugins = deepMerge(createDefaultState().plugins, JSON.parse(JSON.stringify(prof.plugins)));
    state.hiddenSelectors = JSON.parse(JSON.stringify(prof.hiddenSelectors || []));
    state.customCSS = prof.customCSS || "";
    saveState();
    applyThemeAndLayout();
    if (studioOpen) renderStudioContent();
    showToast("✨ Profile geçildi: " + name);
  }

  function exportPersonalBundle() {
    var payload = JSON.stringify(state, null, 2);
    var blob = new Blob([payload], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "spoticore-kisisel-yedek.spoticore.json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast("📦 Kişisel yedeğin dışa aktarıldı");
  }

  function exportPluginAsLocalFile(plug) {
    var code =
      "/** Spoticore Yerel Eklenti: " + plug.name + " */\n" +
      "(function () {\n" +
      "  function register(SC) {\n" +
      "    SC.registerLocalPlugin({\n" +
      "      id: " + JSON.stringify("user-" + plug.id) + ",\n" +
      "      name: " + JSON.stringify(plug.name) + ",\n" +
      "      description: " + JSON.stringify(plug.description || "") + ",\n" +
      "      defaultEnabled: true,\n" +
      "      onEnable: function (Spoticore) {\n" +
      (plug.css ? "        Spoticore.injectCSS(" + JSON.stringify(plug.id) + ", " + JSON.stringify(plug.css) + ");\n" : "") +
      "        this._cleanup = (function(Spoticore) {\n" + (plug.js || "") + "\n        })(Spoticore);\n" +
      "      },\n" +
      "      onDisable: function (Spoticore) {\n" +
      "        Spoticore.removeCSS(" + JSON.stringify(plug.id) + ");\n" +
      "        if (typeof this._cleanup === 'function') this._cleanup();\n" +
      "      }\n" +
      "    });\n" +
      "  }\n" +
      "  if (window.Spoticore && window.Spoticore.ready) register(window.Spoticore);\n" +
      "  else { window.__SPOTICORE_LOCAL_QUEUE__ = window.__SPOTICORE_LOCAL_QUEUE__ || []; window.__SPOTICORE_LOCAL_QUEUE__.push(register); }\n" +
      "})();\n";
    var blob = new Blob([code], { type: "application/javascript" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = plug.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".js";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast("📄 plugins/ klasörüne koyup Spoticore-Kurulum.exe ile eşitle!");
  }

  /* ========================================================================
     11. IN-SPOTIFY STUDIO PANEL UI
     ======================================================================== */

  var studioOpen = false;
  var editingCustomPluginId = null;

  var TABS = [
    { id: "theme", icon: "🎨", label: "Tema & Renk" },
    { id: "backdrop", icon: "🖼️", label: "Arka Plan & Cam" },
    { id: "community", icon: "🌐", label: "Topluluk" },
    { id: "plugins", icon: "🧩", label: "Eklentiler" },
    { id: "layout", icon: "📐", label: "Düzen" },
    { id: "custom", icon: "⚡", label: "Kendi Eklentin" },
    { id: "css", icon: "💻", label: "Canlı CSS" },
    { id: "profiles", icon: "👤", label: "Profiller" },
    { id: "settings", icon: "⚙️", label: "Ayarlar" }
  ];

  function ensureStudioShell() {
    var studio = document.getElementById("spoticore-studio");
    if (studio) return studio;

    var backdrop = document.createElement("div");
    backdrop.id = "spoticore-backdrop";
    backdrop.onclick = closeStudio;
    document.body.appendChild(backdrop);

    studio = document.createElement("aside");
    studio.id = "spoticore-studio";
    studio.setAttribute("role", "dialog");
    studio.setAttribute("aria-label", "Spoticore");
    studio.innerHTML =
      '<div class="sc-nav-strip">' +
      '  <nav class="sc-tabs" id="sc-tabs"></nav>' +
      '  <div class="sc-nav-strip-actions">' +
      '    <div class="sc-lang-seg" id="sc-lang-seg" title="Dil / Language / Язык">' +
      '      <button type="button" data-lang="tr">TR</button>' +
      '      <button type="button" data-lang="en">EN</button>' +
      '      <button type="button" data-lang="ru">RU</button>' +
      '    </div>' +
      '    <button type="button" class="sc-icon-btn" id="sc-hdr-mode" title="Yan Panel Moduna Geç (Canlı Ayar İçin)">◧</button>' +
      '    <button type="button" class="sc-icon-btn" id="sc-hdr-close" title="Kapat">✕</button>' +
      '  </div>' +
      '</div>' +
      '<div class="sc-body">' +
      '  <div class="sc-content" id="sc-content"></div>' +
      '</div>';
    document.body.appendChild(studio);

    document.getElementById("sc-hdr-close").onclick = closeStudio;
    document.getElementById("sc-hdr-mode").onclick = function () {
      state.studio.mode = state.studio.mode === "page" ? "drawer" : "page";
      saveState();
      syncStudioClasses();
    };
    studio.querySelectorAll("#sc-lang-seg button").forEach(function (b) {
      b.onclick = function () {
        setLanguage(b.getAttribute("data-lang"));
      };
    });
    syncLangButtons();
    return studio;
  }

  var mainViewResizeObserver = null;
  var observedMainViewEl = null;

  function findMainViewContainer() {
    return (
      document.querySelector(".Root__main-view") ||
      document.querySelector(".main-view-container") ||
      document.querySelector("main")
    );
  }

  function syncPageBounds() {
    var studio = document.getElementById("spoticore-studio");
    if (!studio || state.studio.mode !== "page") return;
    var mainView = findMainViewContainer();
    if (mainView) {
      var rect = mainView.getBoundingClientRect();
      if (rect.width > 120 && rect.height > 120) {
        studio.style.top = Math.round(rect.top) + "px";
        studio.style.left = Math.round(rect.left) + "px";
        studio.style.width = Math.round(rect.width) + "px";
        studio.style.height = Math.round(rect.height) + "px";
        studio.style.right = "auto";
        studio.style.bottom = "auto";
      }
      if (typeof window.ResizeObserver === "function" && observedMainViewEl !== mainView) {
        if (mainViewResizeObserver) mainViewResizeObserver.disconnect();
        observedMainViewEl = mainView;
        mainViewResizeObserver = new window.ResizeObserver(function () {
          if (studioOpen && state.studio.mode === "page") syncPageBounds();
        });
        mainViewResizeObserver.observe(mainView);
      }
    } else {
      studio.style.top = "64px";
      studio.style.left = "16px";
      studio.style.width = "calc(100vw - 32px)";
      studio.style.height = "calc(100vh - 154px)";
      studio.style.right = "auto";
      studio.style.bottom = "auto";
    }
  }

  function syncStudioClasses() {
    var studio = ensureStudioShell();
    var backdrop = document.getElementById("spoticore-backdrop");
    var mode = state.studio.mode || "page";
    studio.classList.remove("mode-page", "mode-drawer", "mode-modal");
    studio.classList.add(mode === "modal" ? "mode-modal" : (mode === "drawer" ? "mode-drawer" : "mode-page"));
    if (mode === "page") {
      syncPageBounds();
    } else {
      studio.style.top = "";
      studio.style.left = "";
      studio.style.width = "";
      studio.style.height = "";
      studio.style.right = "";
      studio.style.bottom = "";
    }
    studio.classList.toggle("open", studioOpen);
    backdrop.classList.toggle("open", studioOpen);
    backdrop.classList.toggle("drawer-mode", mode === "drawer");
    backdrop.classList.toggle("page-mode", mode === "page");
    var modeBtn = document.getElementById("sc-hdr-mode");
    if (modeBtn) {
      modeBtn.textContent = mode === "page" ? "◧" : "⛶";
      modeBtn.title = tr(mode === "page" ? "Yan Panel Moduna Geç (Canlı Ayar İçin)" : "Spotify İçi Sekme Moduna Geç");
    }
    syncLangButtons();
    var trig = document.getElementById("sc-nav-studio-btn");
    if (trig) trig.classList.toggle("active", studioOpen);
  }

  window.addEventListener("resize", function () {
    if (studioOpen && state.studio.mode === "page") syncPageBounds();
  });

  // Auto-close native Spotify tab when user clicks Home, Search, or Left Library sidebar
  document.addEventListener("click", function (e) {
    if (!studioOpen || state.studio.mode !== "page") return;
    if (!e.target || !e.target.closest) return;
    if (e.target.closest("#spoticore-studio") || e.target.closest("#sc-nav-studio-btn")) return;
    if (
      e.target.closest('button[data-testid="home-button"]') ||
      e.target.closest('[data-testid="search-input"]') ||
      e.target.closest('form[role="search"]') ||
      e.target.closest("#Desktop_LeftSidebar_Id") ||
      e.target.closest(".Root__nav-bar")
    ) {
      closeStudio();
    }
  }, true);

  window.addEventListener("popstate", function () {
    if (studioOpen && state.studio.mode === "page") closeStudio();
  });

  function openStudio() {
    studioOpen = true;
    ensureStudioShell();
    renderTabs();
    renderStudioContent();
    syncStudioClasses();
  }

  function closeStudio() {
    studioOpen = false;
    syncStudioClasses();
  }

  function toggleStudio() {
    if (studioOpen) closeStudio();
    else openStudio();
  }

  function renderTabs() {
    var tabsEl = document.getElementById("sc-tabs");
    if (!tabsEl) return;
    var enabledPluginsCount = Object.keys(state.plugins).filter(function (k) { return state.plugins[k].enabled; }).length;
    var customCount = (state.customPlugins || []).length + localPlugins.length;
    var commCount = getAllCommunityItems().length;

    tabsEl.innerHTML = TABS.map(function (t) {
      var badge = "";
      if (t.id === "community") badge = '<span class="sc-tab-badge">' + commCount + "</span>";
      if (t.id === "plugins") badge = '<span class="sc-tab-badge">' + enabledPluginsCount + "</span>";
      if (t.id === "custom" && customCount > 0) badge = '<span class="sc-tab-badge">' + customCount + "</span>";
      return '<button type="button" class="sc-tab' + (state.studio.activeTab === t.id ? " active" : "") + '" data-tab="' + t.id + '">' +
        '<span>' + t.icon + "</span><span>" + escapeHtml(tr(t.label)) + "</span>" + badge + "</button>";
    }).join("");

    tabsEl.querySelectorAll(".sc-tab").forEach(function (btn) {
      btn.onclick = function () {
        state.studio.activeTab = btn.getAttribute("data-tab");
        saveState();
        renderTabs();
        renderStudioContent();
      };
    });
  }

  function renderStudioContent() {
    var el = document.getElementById("sc-content");
    if (!el) return;
    var tab = state.studio.activeTab;
    if (tab === "theme") renderThemeTab(el);
    else if (tab === "backdrop") renderBackdropTab(el);
    else if (tab === "community") renderCommunityTab(el);
    else if (tab === "plugins") renderPluginsTab(el);
    else if (tab === "layout") renderLayoutTab(el);
    else if (tab === "custom") renderCustomPluginsTab(el);
    else if (tab === "css") renderCssTab(el);
    else if (tab === "profiles") renderProfilesTab(el);
    else if (tab === "settings") renderSettingsTab(el);
    applyI18nToNode(el);
  }

  /* Helper UI builders */
  function makeSwitchHtml(id, checked) {
    return '<label class="sc-switch"><input type="checkbox" id="' + id + '"' + (checked ? " checked" : "") + '><span class="sc-switch-track"></span></label>';
  }

  function makeSliderHtml(id, label, min, max, step, val, unit) {
    return '<div class="sc-slider-wrap">' +
      '<div class="sc-slider-head"><span>' + label + '</span><span class="sc-slider-val" id="' + id + '-val">' + val + (unit || "") + "</span></div>" +
      '<input type="range" class="sc-range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '">' +
      "</div>";
  }

  /* ---- TAB 1: THEME & COLORS ---- */
  function renderThemeTab(container) {
    var t = state.theme;
    var presetCards = Object.keys(PRESETS).map(function (key) {
      var p = PRESETS[key];
      return '<button type="button" class="sc-preset-card' + (t.preset === key ? " active" : "") + '" data-preset="' + key + '">' +
        '<div class="sc-preset-swatches">' +
        '<span style="background:' + p.colors.bgMain + '"></span>' +
        '<span style="background:' + p.colors.bgCard + '"></span>' +
        '<span style="background:' + p.colors.accent + '"></span>' +
        '<span style="background:' + p.colors.accent2 + '"></span>' +
        "</div>" +
        '<div class="sc-preset-name">' + escapeHtml(p.name) + "</div>" +
        "</button>";
    }).join("");

    var colorFields = [
      ["bgMain", "Ana Arka Plan"],
      ["bgSidebar", "Yan Menü"],
      ["bgCard", "Kartlar"],
      ["bgElevated", "Üst Paneller"],
      ["bgPlayer", "Oynatıcı Bar"],
      ["accent", "Ana Vurgu"],
      ["accent2", "İkincil Vurgu"],
      ["textMain", "Ana Metin"],
      ["textMuted", "Soluk Metin"],
      ["border", "Kenarlıklar"]
    ];

    var colorInputs = colorFields.map(function (f) {
      var val = t.colors[f[0]] || "#121212";
      return '<div class="sc-color-item">' +
        '<span class="sc-color-label">' + f[1] + "</span>" +
        '<div class="sc-color-input-wrap">' +
        '<span class="sc-color-hex" id="sc-hex-' + f[0] + '">' + escapeHtml(val) + "</span>" +
        '<input type="color" data-color-key="' + f[0] + '" value="' + escapeHtml(val) + '">' +
        "</div></div>";
    }).join("");

    container.innerHTML =
      '<div class="sc-section">' +
      '  <div class="sc-row">' +
      '    <div class="sc-row-label"><span class="sc-row-title">Spoticore Tema Motoru</span><span class="sc-row-sub">Kapatırsan Spotify orijinal renklerine anında döner</span></div>' +
      makeSwitchHtml("sc-theme-active-toggle", t.active) +
      '  </div>' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Hazır Temalar (Tek Tıkla Uygula)</div>' +
      '  <div class="sc-preset-grid">' + presetCards + '</div>' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Detaylı Renk Paleti</div>' +
      '  <div class="sc-color-grid">' + colorInputs + '</div>' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Arka Plan, Duvar Kağıdı & Cam Efekti</div>' +
      '  <div class="sc-seg" id="sc-wp-type-seg">' +
      '    <button type="button" data-val="none"' + (t.wallpaperType === "none" ? ' class="active"' : "") + '>Yok</button>' +
      '    <button type="button" data-val="gradient"' + (t.wallpaperType === "gradient" ? ' class="active"' : "") + '>Gradyan</button>' +
      '    <button type="button" data-val="url"' + (t.wallpaperType === "url" ? ' class="active"' : "") + '>Görsel URL</button>' +
      '    <button type="button" data-val="local"' + (t.wallpaperType === "local" ? ' class="active"' : "") + '>PC\'den Seç</button>' +
      '  </div>' +
      (t.wallpaperType === "url"
        ? '<input type="text" class="sc-input" id="sc-wp-url" placeholder="https://... görsel bağlantısı yapıştır" value="' + escapeHtml(t.wallpaperUrl) + '">'
        : "") +
      (t.wallpaperType === "local"
        ? '<div class="sc-btn-group"><label class="sc-btn sc-btn-primary" style="cursor:pointer">🖼️ Bilgisayardan Görsel Yükle<input type="file" id="sc-wp-file" accept="image/*" style="display:none"></label>' +
          (cachedLocalWallpaper ? '<button type="button" class="sc-btn sc-btn-danger" id="sc-wp-clear">Görseli Kaldır</button>' : "") + "</div>"
        : "") +
      makeSliderHtml("sc-sl-glass", "Panel Opaklığı (Cam Şeffaflığı)", 0.25, 1.0, 0.02, t.glassAlpha, "") +
      makeSliderHtml("sc-sl-panelblur", "Cam Bulanıklığı (Glass Blur)", 0, 36, 1, t.panelBlur, "px") +
      makeSliderHtml("sc-sl-bgblur", "Duvar Kağıdı Bulanıklığı", 0, 40, 1, t.bgBlur, "px") +
      makeSliderHtml("sc-sl-bgdim", "Arka Plan Karartma", 0, 0.95, 0.02, t.bgDim, "") +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Yazı Tipi & Köşe Geometrisi</div>' +
      '  <select class="sc-select" id="sc-font-select">' +
      '    <option value="inherit"' + (t.fontFamily === "inherit" ? " selected" : "") + '>Spotify Varsayılan</option>' +
      '    <option value="\'Segoe UI\', system-ui, sans-serif"' + (t.fontFamily.indexOf("Segoe") !== -1 ? " selected" : "") + '>Modern Sistem (Segoe UI)</option>' +
      '    <option value="\'JetBrains Mono\', Consolas, monospace"' + (t.fontFamily.indexOf("Mono") !== -1 ? " selected" : "") + '>Kodlayıcı (Monospace)</option>' +
      '    <option value="Georgia, \'Times New Roman\', serif"' + (t.fontFamily.indexOf("Georgia") !== -1 ? " selected" : "") + '>Klasik Serif (Georgia)</option>' +
      '    <option value="\'Trebuchet MS\', \'Arial Rounded MT Bold\', sans-serif"' + (t.fontFamily.indexOf("Trebuchet") !== -1 ? " selected" : "") + '>Yumuşak & Yuvarlak</option>' +
      '    <option value="custom"' + (t.fontFamily === "custom" ? " selected" : "") + '>Özel Yazı Tipi Adı Gir...</option>' +
      '  </select>' +
      (t.fontFamily === "custom"
        ? '<input type="text" class="sc-input" id="sc-custom-font" placeholder="Örn: Poppins, Outfit, Montserrat" value="' + escapeHtml(t.customFont) + '">'
        : "") +
      makeSliderHtml("sc-sl-fontscale", "Yazı Boyutu Ölçeği", 0.85, 1.2, 0.02, t.fontScale, "x") +
      makeSliderHtml("sc-sl-radius", "Panel Köşe Yuvarlaklığı", 0, 28, 1, t.radius, "px") +
      makeSliderHtml("sc-sl-cardradius", "Kart Köşe Yuvarlaklığı", 0, 28, 1, t.cardRadius, "px") +
      makeSliderHtml("sc-sl-borderw", "Kenarlık Kalınlığı", 0, 3, 1, t.borderWidth, "px") +
      '</div>';

    // Bind events
    document.getElementById("sc-theme-active-toggle").onchange = function (e) {
      state.theme.active = e.target.checked;
      saveState();
      applyThemeAndLayout();
    };
    container.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.onclick = function () { applyPreset(btn.getAttribute("data-preset")); };
    });
    container.querySelectorAll("[data-color-key]").forEach(function (inp) {
      inp.oninput = function () {
        var k = inp.getAttribute("data-color-key");
        state.theme.colors[k] = inp.value;
        state.theme.preset = "custom";
        state.theme.active = true;
        var hx = document.getElementById("sc-hex-" + k);
        if (hx) hx.textContent = inp.value;
        applyThemeAndLayout();
      };
      inp.onchange = saveState;
    });
    container.querySelectorAll("#sc-wp-type-seg button").forEach(function (btn) {
      btn.onclick = function () {
        state.theme.wallpaperType = btn.getAttribute("data-val");
        saveState();
        applyThemeAndLayout();
        renderThemeTab(container);
      };
    });
    var wpUrl = document.getElementById("sc-wp-url");
    if (wpUrl) {
      wpUrl.oninput = function () {
        state.theme.wallpaperUrl = wpUrl.value.trim();
        applyThemeAndLayout();
      };
      wpUrl.onchange = saveState;
    }
    var wpFile = document.getElementById("sc-wp-file");
    if (wpFile) {
      wpFile.onchange = function () {
        var file = wpFile.files && wpFile.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          saveWallpaperToDB(reader.result, function () {
            state.theme.wallpaperType = "local";
            state.theme.active = true;
            saveState();
            applyThemeAndLayout();
            renderThemeTab(container);
            showToast("🖼️ Kişisel duvar kağıdın uygulandı!");
          });
        };
        reader.readAsDataURL(file);
      };
    }
    var wpClear = document.getElementById("sc-wp-clear");
    if (wpClear) {
      wpClear.onclick = function () {
        saveWallpaperToDB("", function () {
          state.theme.wallpaperType = "gradient";
          saveState();
          applyThemeAndLayout();
          renderThemeTab(container);
          showToast("🗑️ Duvar kağıdı kaldırıldı");
        });
      };
    }

    function bindSlider(id, key, unit, isFloat) {
      var s = document.getElementById(id);
      if (!s) return;
      s.oninput = function () {
        var v = isFloat ? parseFloat(s.value) : parseInt(s.value, 10);
        state.theme[key] = v;
        var label = document.getElementById(id + "-val");
        if (label) label.textContent = v + (unit || "");
        applyThemeAndLayout();
      };
      s.onchange = saveState;
    }
    var slGlass = document.getElementById("sc-sl-glass");
    if (slGlass) {
      slGlass.oninput = function () {
        var v = parseFloat(slGlass.value);
        state.theme.glassAlpha = v;
        state.theme.alphaSidebar = Math.max(0.05, +(v - 0.04).toFixed(2));
        state.theme.alphaMain = v;
        state.theme.alphaCard = Math.max(0.05, +(v - 0.06).toFixed(2));
        state.theme.alphaPlayer = Math.min(1, +(v + 0.10).toFixed(2));
        var lbl = document.getElementById("sc-sl-glass-val");
        if (lbl) lbl.textContent = v;
        applyThemeAndLayout();
      };
      slGlass.onchange = saveState;
    }
    bindSlider("sc-sl-panelblur", "panelBlur", "px", false);
    bindSlider("sc-sl-bgblur", "bgBlur", "px", false);
    bindSlider("sc-sl-bgdim", "bgDim", "", true);
    bindSlider("sc-sl-fontscale", "fontScale", "x", true);
    bindSlider("sc-sl-radius", "radius", "px", false);
    bindSlider("sc-sl-cardradius", "cardRadius", "px", false);
    bindSlider("sc-sl-borderw", "borderWidth", "px", false);

    var fontSel = document.getElementById("sc-font-select");
    fontSel.onchange = function () {
      state.theme.fontFamily = fontSel.value;
      saveState();
      applyThemeAndLayout();
      renderThemeTab(container);
    };
    var customFont = document.getElementById("sc-custom-font");
    if (customFont) {
      customFont.oninput = function () {
        state.theme.customFont = customFont.value;
        applyThemeAndLayout();
      };
      customFont.onchange = saveState;
    }
    applyI18nToNode(container);
  }

  /* ---- TAB 1.2: BACKDROP, TRANSPARENCY & ACRYLIC STUDIO ---- */
  function renderBackdropTab(container) {
    var t = state.theme;

    var materialCards = Object.keys(SURFACE_PRESETS).map(function (key) {
      var sp = SURFACE_PRESETS[key];
      return '<button type="button" class="sc-material-card' + (t.surfaceMode === key ? " active" : "") + '" data-surf="' + key + '">' +
        '<span class="sc-material-title">' + escapeHtml(sp.name) + "</span>" +
        '<span class="sc-material-sub">' + escapeHtml(sp.sub) + "</span>" +
        "</button>";
    }).join("");

    var galleryCards = WALLPAPER_GALLERY.map(function (g) {
      return '<button type="button" class="sc-wp-thumb' + (t.wallpaperType === "gallery" && t.wallpaperGalleryId === g.id ? " active" : "") + '" data-gal="' + g.id + '" style="background:' + g.css + '">' +
        '<span>' + escapeHtml(g.name) + "</span></button>";
    }).join("");

    var wpSourceArea = "";
    if (t.wallpaperType === "gallery") {
      wpSourceArea = '<div class="sc-wp-gallery">' + galleryCards + "</div>";
    } else if (t.wallpaperType === "album") {
      wpSourceArea = '<div class="sc-section-desc">🎵 Şu an çalan şarkının albüm kapağı otomatik olarak tüm Spotify arka planına yumuşak geçişle uygulanır. Aşağıdan Bulanıklık ve Karartma ile mükemmel Acrylic görünümü yakala!</div>';
    } else if (t.wallpaperType === "local") {
      wpSourceArea =
        '<label class="sc-dropzone" id="sc-bd-dropzone">' +
        '  <span style="font-size:22px">🖼️</span>' +
        '  <span style="font-size:12.5px;font-weight:700">Bilgisayardan Görsel veya Hareketli GIF Seç / Sürükle-Bırak</span>' +
        '  <span style="font-size:11px;color:var(--sc-ui-muted)">PNG, JPG, WEBP, GIF destekler · Tamamen yerel (IndexedDB) saklanır</span>' +
        '  <input type="file" id="sc-bd-file" accept="image/*" style="display:none">' +
        '</label>' +
        (cachedLocalWallpaper
          ? '<div class="sc-btn-group"><button type="button" class="sc-btn sc-btn-danger sc-btn-sm" id="sc-bd-clear-local">🗑️ Yüklü Görseli Kaldır</button></div>'
          : "");
    } else if (t.wallpaperType === "url") {
      wpSourceArea = '<input type="text" class="sc-input" id="sc-bd-url" placeholder="https://... (PNG, JPG, WEBP veya GIF linki yapıştır)" value="' + escapeHtml(t.wallpaperUrl) + '">';
    } else if (t.wallpaperType === "custom-gradient") {
      wpSourceArea =
        '<div class="sc-color-grid">' +
        '  <div class="sc-color-item"><span class="sc-color-label">1. Renk</span><input type="color" id="sc-grad-c1" value="' + escapeHtml(t.gradColor1 || "#0b1120") + '"></div>' +
        '  <div class="sc-color-item"><span class="sc-color-label">2. Renk</span><input type="color" id="sc-grad-c2" value="' + escapeHtml(t.gradColor2 || "#164e63") + '"></div>' +
        '  <div class="sc-color-item"><span class="sc-color-label">3. Renk</span><input type="color" id="sc-grad-c3" value="' + escapeHtml(t.gradColor3 || "#3b0764") + '"></div>' +
        '</div>' +
        makeSliderHtml("sc-grad-angle", "Gradyan Açısı", 0, 360, 5, t.gradAngle == null ? 135 : t.gradAngle, "°");
    }

    container.innerHTML =
      '<div class="sc-section">' +
      '  <div class="sc-section-title">🪟 Yüzey Malzemesi (Acrylic / Transparan / Mica)</div>' +
      '  <div class="sc-section-desc">CSS yazmadan tek tıkla Windows Acrylic, Tam Transparan, Buzlu Cam veya Mica görünümüne geç.</div>' +
      '  <div class="sc-material-grid">' + materialCards + "</div>" +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">🖼️ Arka Plan Kaynağı</div>' +
      '  <div class="sc-comm-pills" id="sc-bd-type-pills">' +
      '    <button type="button" class="sc-comm-pill' + (t.wallpaperType === "local" ? " active" : "") + '" data-wpt="local">📁 PC Görsel / GIF</button>' +
      '    <button type="button" class="sc-comm-pill' + (t.wallpaperType === "album" ? " active" : "") + '" data-wpt="album">🎵 Çalan Kapak</button>' +
      '    <button type="button" class="sc-comm-pill' + (t.wallpaperType === "gallery" ? " active" : "") + '" data-wpt="gallery">✨ Hazır Galeri</button>' +
      '    <button type="button" class="sc-comm-pill' + (t.wallpaperType === "custom-gradient" ? " active" : "") + '" data-wpt="custom-gradient">🌈 Özel Gradyan</button>' +
      '    <button type="button" class="sc-comm-pill' + (t.wallpaperType === "url" ? " active" : "") + '" data-wpt="url">🔗 Görsel URL</button>' +
      '    <button type="button" class="sc-comm-pill' + (t.wallpaperType === "none" ? " active" : "") + '" data-wpt="none">🚫 Yok</button>' +
      '  </div>' +
      wpSourceArea +
      '  <div class="sc-row"><div class="sc-row-label"><span class="sc-row-title">Hareketli Arka Plan Animasyonu</span><span class="sc-row-sub">Arka plana çok hafif, sinematik akış hareketi verir</span></div>' + makeSwitchHtml("sc-bd-anim", !!t.bgAnimated) + "</div>" +
      '  <div class="sc-row-sub">Görsel Yerleşimi</div>' +
      '  <div class="sc-seg" id="sc-bd-fit">' +
      '    <button type="button" data-val="cover"' + (t.bgFit === "cover" ? ' class="active"' : "") + '>Ekranı Doldur</button>' +
      '    <button type="button" data-val="contain"' + (t.bgFit === "contain" ? ' class="active"' : "") + '>Sığdır</button>' +
      '    <button type="button" data-val="repeat"' + (t.bgFit === "repeat" ? ' class="active"' : "") + '>Döşe</button>' +
      '  </div>' +
      makeSliderHtml("sc-bd-blur", "Arka Plan Bulanıklığı", 0, 50, 1, t.bgBlur, "px") +
      makeSliderHtml("sc-bd-dim", "Arka Plan Karartma", 0, 0.95, 0.02, t.bgDim, "") +
      makeSliderHtml("sc-bd-bright", "Parlaklık", 0.4, 1.5, 0.05, t.bgBright == null ? 1 : t.bgBright, "x") +
      makeSliderHtml("sc-bd-sat", "Renk Doygunluğu", 0, 2.2, 0.05, t.bgSat, "x") +
      makeSliderHtml("sc-bd-contrast", "Kontrast", 0.7, 1.5, 0.05, t.bgContrast == null ? 1 : t.bgContrast, "x") +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">💎 İnce Transparanlık & Acrylic Ayarları (Bölge Bazlı)</div>' +
      makeSliderHtml("sc-bd-master-alpha", "Tüm Paneller (Genel Opaklık)", 0.05, 1.0, 0.02, t.glassAlpha, "") +
      makeSliderHtml("sc-bd-a-side", "Sol & Sağ Menü Opaklığı", 0.05, 1.0, 0.02, t.alphaSidebar == null ? t.glassAlpha : t.alphaSidebar, "") +
      makeSliderHtml("sc-bd-a-main", "Ana İçerik Alanı Opaklığı", 0.05, 1.0, 0.02, t.alphaMain == null ? t.glassAlpha : t.alphaMain, "") +
      makeSliderHtml("sc-bd-a-card", "Albüm Kartları Opaklığı", 0.05, 1.0, 0.02, t.alphaCard == null ? t.glassAlpha : t.alphaCard, "") +
      makeSliderHtml("sc-bd-a-player", "Oynatma Çubuğu Opaklığı", 0.05, 1.0, 0.02, t.alphaPlayer == null ? t.glassAlpha : t.alphaPlayer, "") +
      makeSliderHtml("sc-bd-pblur", "Acrylic Cam Bulanıklığı", 0, 48, 1, t.panelBlur, "px") +
      makeSliderHtml("sc-bd-psat", "Acrylic Renk Canlılığı (Saturate)", 1.0, 2.4, 0.05, t.panelSat == null ? 1.45 : t.panelSat, "x") +
      makeSliderHtml("sc-bd-noise", "Acrylic Kumlu Doku (Frost Grain)", 0, 0.25, 0.01, t.acrylicNoise == null ? 0.06 : t.acrylicNoise, "") +
      makeSliderHtml("sc-bd-shadow", "Panel Gölge Derinliği", 0, 0.85, 0.05, t.shadowDepth == null ? 0.36 : t.shadowDepth, "") +
      '  <div class="sc-row"><div class="sc-row-label"><span class="sc-row-title">Cam Kenar Parıltısı (Specular Rim)</span><span class="sc-row-sub">Acrylic panellerin üst kenarında zarif ışık yansıması</span></div>' + makeSwitchHtml("sc-bd-rim", !!t.glassRim) + "</div>" +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-head">' +
      '    <span class="sc-section-title">🪟 Gerçek Windows Pencere Efekti (Python Köprüsü)</span>' +
      '    <span class="sc-bridge-pill' + (communityState.bridgeOnline ? " online" : "") + '">' + (communityState.bridgeOnline ? "🐍 Bağlı" : "○ Köprü Kapalı") + "</span>" +
      '  </div>' +
      '  <div class="sc-section-desc"><code>py spoticore.py server</code> (veya Python arayüzündeki Köprü butonu) açıkken tüm Spotify masaüstü penceresini Windows duvar kağıdının üzerinde transparan / Acrylic yapabilirsin.</div>' +
      makeSliderHtml("sc-bd-winop", "Spotify Pencere Saydamlığı (Windows)", 45, 100, 1, t.winOpacity == null ? 100 : t.winOpacity, "%") +
      '  <div class="sc-seg" id="sc-bd-winmode">' +
      '    <button type="button" data-val="default"' + (t.winBackdrop === "default" ? ' class="active"' : "") + '>Varsayılan</button>' +
      '    <button type="button" data-val="acrylic"' + (t.winBackdrop === "acrylic" ? ' class="active"' : "") + '>Win11 Acrylic</button>' +
      '    <button type="button" data-val="mica"' + (t.winBackdrop === "mica" ? ' class="active"' : "") + '>Win11 Mica</button>' +
      '  </div>' +
      '  <div class="sc-btn-group">' +
      '    <button type="button" class="sc-btn sc-btn-primary sc-btn-sm" id="sc-bd-win-apply">🪟 Pencereye Uygula</button>' +
      '    <button type="button" class="sc-btn sc-btn-sm" id="sc-bd-win-reset">↺ %100 Sıfırla</button>' +
      '  </div>' +
      '</div>';

    // Bind Surface Presets
    container.querySelectorAll("[data-surf]").forEach(function (b) {
      b.onclick = function () { applySurfacePreset(b.getAttribute("data-surf")); };
    });

    // Bind Wallpaper Type Pills
    container.querySelectorAll("#sc-bd-type-pills [data-wpt]").forEach(function (b) {
      b.onclick = function () {
        state.theme.wallpaperType = b.getAttribute("data-wpt");
        state.theme.active = true;
        saveState();
        applyThemeAndLayout();
        renderBackdropTab(container);
      };
    });

    // Gallery clicks
    container.querySelectorAll("[data-gal]").forEach(function (b) {
      b.onclick = function () {
        state.theme.wallpaperType = "gallery";
        state.theme.wallpaperGalleryId = b.getAttribute("data-gal");
        state.theme.active = true;
        saveState();
        applyThemeAndLayout();
        renderBackdropTab(container);
      };
    });

    // Local image/GIF upload + Drag & Drop
    function handleLocalImageFile(file) {
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        saveWallpaperToDB(reader.result, function () {
          state.theme.wallpaperType = "local";
          state.theme.active = true;
          saveState();
          applyThemeAndLayout();
          renderBackdropTab(container);
          showToast("🖼️ Kişisel arka planın uygulandı!");
        });
      };
      reader.readAsDataURL(file);
    }

    var bdFile = document.getElementById("sc-bd-file");
    if (bdFile) {
      bdFile.onchange = function () { handleLocalImageFile(bdFile.files && bdFile.files[0]); };
    }
    var dz = document.getElementById("sc-bd-dropzone");
    if (dz) {
      dz.ondragover = function (e) { e.preventDefault(); dz.classList.add("dragover"); };
      dz.ondragleave = function () { dz.classList.remove("dragover"); };
      dz.ondrop = function (e) {
        e.preventDefault();
        dz.classList.remove("dragover");
        var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        handleLocalImageFile(f);
      };
    }
    var clrLoc = document.getElementById("sc-bd-clear-local");
    if (clrLoc) {
      clrLoc.onclick = function () {
        saveWallpaperToDB("", function () {
          state.theme.wallpaperType = "gallery";
          saveState();
          applyThemeAndLayout();
          renderBackdropTab(container);
          showToast("🗑️ Yerel arka plan kaldırıldı");
        });
      };
    }

    var bdUrl = document.getElementById("sc-bd-url");
    if (bdUrl) {
      bdUrl.oninput = function () { state.theme.wallpaperUrl = bdUrl.value.trim(); applyThemeAndLayout(); };
      bdUrl.onchange = saveState;
    }

    // Visual 3-Color Gradient Builder
    [["sc-grad-c1", "gradColor1"], ["sc-grad-c2", "gradColor2"], ["sc-grad-c3", "gradColor3"]].forEach(function (pair) {
      var inp = document.getElementById(pair[0]);
      if (inp) {
        inp.oninput = function () { state.theme[pair[1]] = inp.value; applyThemeAndLayout(); };
        inp.onchange = saveState;
      }
    });

    var bdAnim = document.getElementById("sc-bd-anim");
    bdAnim.onchange = function () { state.theme.bgAnimated = bdAnim.checked; saveState(); applyThemeAndLayout(); };

    var bdRim = document.getElementById("sc-bd-rim");
    bdRim.onchange = function () { state.theme.glassRim = bdRim.checked; saveState(); applyThemeAndLayout(); };

    container.querySelectorAll("#sc-bd-fit button").forEach(function (b) {
      b.onclick = function () { state.theme.bgFit = b.getAttribute("data-val"); saveState(); applyThemeAndLayout(); renderBackdropTab(container); };
    });

    function bindBdSlider(id, key, unit, isFloat, cb) {
      var s = document.getElementById(id);
      if (!s) return;
      s.oninput = function () {
        var v = isFloat ? parseFloat(s.value) : parseInt(s.value, 10);
        state.theme[key] = v;
        var lbl = document.getElementById(id + "-val");
        if (lbl) lbl.textContent = v + (unit || "");
        if (cb) cb(v);
        applyThemeAndLayout();
      };
      s.onchange = saveState;
    }

    bindBdSlider("sc-grad-angle", "gradAngle", "°", false);
    bindBdSlider("sc-bd-blur", "bgBlur", "px", false);
    bindBdSlider("sc-bd-dim", "bgDim", "", true);
    bindBdSlider("sc-bd-bright", "bgBright", "x", true);
    bindBdSlider("sc-bd-sat", "bgSat", "x", true);
    bindBdSlider("sc-bd-contrast", "bgContrast", "x", true);
    bindBdSlider("sc-bd-master-alpha", "glassAlpha", "", true, function (v) {
      state.theme.alphaSidebar = Math.max(0.05, +(v - 0.04).toFixed(2));
      state.theme.alphaMain = v;
      state.theme.alphaCard = Math.max(0.05, +(v - 0.06).toFixed(2));
      state.theme.alphaPlayer = Math.min(1, +(v + 0.10).toFixed(2));
      ["sc-bd-a-side", "sc-bd-a-main", "sc-bd-a-card", "sc-bd-a-player"].forEach(function (sid, idx) {
        var val = [state.theme.alphaSidebar, state.theme.alphaMain, state.theme.alphaCard, state.theme.alphaPlayer][idx];
        var elS = document.getElementById(sid);
        var elV = document.getElementById(sid + "-val");
        if (elS) elS.value = val;
        if (elV) elV.textContent = val;
      });
    });
    bindBdSlider("sc-bd-a-side", "alphaSidebar", "", true);
    bindBdSlider("sc-bd-a-main", "alphaMain", "", true);
    bindBdSlider("sc-bd-a-card", "alphaCard", "", true);
    bindBdSlider("sc-bd-a-player", "alphaPlayer", "", true);
    bindBdSlider("sc-bd-pblur", "panelBlur", "px", false);
    bindBdSlider("sc-bd-psat", "panelSat", "x", true);
    bindBdSlider("sc-bd-noise", "acrylicNoise", "", true);
    bindBdSlider("sc-bd-shadow", "shadowDepth", "", true);
    bindBdSlider("sc-bd-winop", "winOpacity", "%", false);

    container.querySelectorAll("#sc-bd-winmode button").forEach(function (b) {
      b.onclick = function () { state.theme.winBackdrop = b.getAttribute("data-val"); saveState(); renderBackdropTab(container); };
    });

    document.getElementById("sc-bd-win-apply").onclick = function () {
      if (!communityState.bridgeOnline) {
        pingPythonBridge(true);
        showToast("⚠️ Önce Python uygulamasından 'Topluluk Köprüsünü Başlat' veya 'py spoticore.py server' çalıştır", "warn");
        return;
      }
      sendWindowEffectToBridge();
    };
    document.getElementById("sc-bd-win-reset").onclick = function () {
      state.theme.winOpacity = 100;
      state.theme.winBackdrop = "default";
      saveState();
      sendWindowEffectToBridge();
      renderBackdropTab(container);
    };
    applyI18nToNode(container);
  }

  /* ---- TAB 1.5: COMMUNITY MARKETPLACE (TOPLULUK MERKEZİ) ---- */
  var communityState = {
    query: "",
    category: "all", // all | theme | plugin | layout | bundle | starred | installed
    sort: "stars",   // stars | downloads | newest
    showShareForm: false,
    showImportForm: false,
    remoteItems: [],
    bridgeOnline: false,
    previewSnapshot: null,
    previewItem: null
  };

  function encodeShareCode(obj) {
    var json = JSON.stringify(obj);
    var b64 = window.btoa(window.unescape(encodeURIComponent(json)));
    return "SC1:" + b64;
  }

  function decodeShareCode(code) {
    var clean = String(code || "").trim();
    if (clean.indexOf("SC1:") === 0) clean = clean.slice(4);
    var json = decodeURIComponent(window.escape(window.atob(clean)));
    var parsed = JSON.parse(json);
    if (!parsed || !parsed.name || !parsed.payload) {
      throw new Error("Geçersiz paylaşım paketi");
    }
    if (!parsed.id) parsed.id = "shared-" + Date.now();
    if (!parsed.type) parsed.type = "theme";
    if (!parsed.author) parsed.author = "@topluluk";
    return parsed;
  }

  function getBundledCommunityItems() {
    var reg = window.__SPOTICORE_COMMUNITY__;
    if (reg && Array.isArray(reg.items)) return reg.items;
    return [];
  }

  function getAllCommunityItems() {
    var map = {};
    var order = [];
    function addList(list, sourceTag) {
      (list || []).forEach(function (item) {
        if (!item || !item.id) return;
        if (!map[item.id]) {
          order.push(item.id);
        }
        map[item.id] = Object.assign({ _source: sourceTag }, item);
      });
    }
    addList(getBundledCommunityItems(), "bundled");
    addList(communityState.remoteItems, "remote");
    addList((state.community && state.community.userItems) || [], "user");
    return order.map(function (id) { return map[id]; });
  }

  function isCommunityItemInstalled(item) {
    if (!item) return false;
    if (item.type === "plugin") {
      return (state.customPlugins || []).some(function (p) { return p.communityId === item.id; });
    }
    if (item.type === "theme" || item.type === "bundle") {
      return state.theme.preset === item.id;
    }
    return false;
  }

  function isCommunityItemStarred(id) {
    var list = (state.community && state.community.starredIds) || [];
    return list.indexOf(id) !== -1;
  }

  function toggleCommunityStar(id) {
    if (!state.community) state.community = { starredIds: [], userItems: [], remoteSources: [], bridgeUrl: "http://127.0.0.1:47891" };
    var idx = state.community.starredIds.indexOf(id);
    if (idx === -1) state.community.starredIds.push(id);
    else state.community.starredIds.splice(idx, 1);
    saveState();
    if (studioOpen && state.studio.activeTab === "community") renderStudioContent();
  }

  function applyCommunityPayload(item, isPreview) {
    if (!item || !item.payload) return;
    var pl = item.payload;
    if (isPreview && !communityState.previewSnapshot) {
      communityState.previewSnapshot = {
        theme: JSON.parse(JSON.stringify(state.theme)),
        layout: JSON.parse(JSON.stringify(state.layout)),
        plugins: JSON.parse(JSON.stringify(state.plugins)),
        customCSS: state.customCSS
      };
    }

    if (pl.theme) {
      state.theme = deepMerge(createDefaultState().theme, JSON.parse(JSON.stringify(pl.theme)));
      state.theme.preset = item.id;
      state.theme.active = true;
    }
    if (pl.layout) {
      state.layout = deepMerge(state.layout, JSON.parse(JSON.stringify(pl.layout)));
    }
    if (pl.plugins) {
      state.plugins = deepMerge(state.plugins, JSON.parse(JSON.stringify(pl.plugins)));
    }

    if (item.type === "plugin" && !isPreview) {
      var existing = (state.customPlugins || []).find(function (p) { return p.communityId === item.id; });
      if (existing) {
        existing.enabled = true;
        existing.css = pl.css || "";
        existing.js = pl.js || "";
      } else {
        state.customPlugins.push({
          id: "comm-" + Date.now(),
          communityId: item.id,
          name: item.name,
          description: (item.author ? item.author + " · " : "") + (item.description || ""),
          enabled: true,
          css: pl.css || "",
          js: pl.js || ""
        });
      }
      syncCustomPlugins();
      if (communityState.bridgeOnline && pl.js && !cspAllowsEval) {
        installCommunityPluginViaBridge(item);
      }
    }

    if (isPreview) {
      communityState.previewItem = item;
      applyThemeAndLayout();
      showToast("👁️ Canlı önizleniyor: " + item.name);
    } else {
      communityState.previewSnapshot = null;
      communityState.previewItem = null;
      saveState();
      applyThemeAndLayout();
      renderTabs();
      showToast("✅ Topluluk paketi uygulandı: " + item.name);
    }
    if (studioOpen) renderStudioContent();
  }

  function uninstallCommunityPlugin(item) {
    state.customPlugins = (state.customPlugins || []).filter(function (p) { return p.communityId !== item.id; });
    saveState();
    syncCustomPlugins();
    renderTabs();
    if (studioOpen) renderStudioContent();
    showToast("🗑️ Eklenti kaldırıldı: " + item.name);
  }

  function cancelCommunityPreview() {
    if (!communityState.previewSnapshot) return;
    state.theme = communityState.previewSnapshot.theme;
    state.layout = communityState.previewSnapshot.layout;
    state.plugins = communityState.previewSnapshot.plugins;
    state.customCSS = communityState.previewSnapshot.customCSS;
    communityState.previewSnapshot = null;
    communityState.previewItem = null;
    applyThemeAndLayout();
    if (studioOpen) renderStudioContent();
    showToast("↺ Önizleme iptal edildi, önceki ayarına dönüldü");
  }

  function commitCommunityPreview() {
    if (!communityState.previewItem) return;
    var item = communityState.previewItem;
    communityState.previewSnapshot = null;
    communityState.previewItem = null;
    saveState();
    renderTabs();
    if (studioOpen) renderStudioContent();
    showToast("✅ Kalıcı olarak uygulandı: " + item.name);
  }

  function pingPythonBridge(silent) {
    var url = (state.community && state.community.bridgeUrl) || "http://127.0.0.1:47891";
    if (typeof window.fetch !== "function") return;
    window.fetch(url + "/api/ping")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.ok) {
          communityState.bridgeOnline = true;
          fetchCommunityFromBridge(silent);
        }
      })
      .catch(function () {
        communityState.bridgeOnline = false;
      });
  }

  function fetchCommunityFromBridge(silent) {
    var url = (state.community && state.community.bridgeUrl) || "http://127.0.0.1:47891";
    if (typeof window.fetch !== "function") return;
    window.fetch(url + "/api/community")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && Array.isArray(data.items)) {
          communityState.remoteItems = data.items;
          renderTabs();
          if (studioOpen && state.studio.activeTab === "community") renderStudioContent();
          if (!silent) showToast("🐍 Python Köprüsü'nden " + data.items.length + " topluluk öğesi yenilendi");
        }
      })
      .catch(function () { /* offline fallback */ });
  }

  function fetchRemoteSourceDirect(sourceUrl, cb) {
    if (typeof window.fetch !== "function") { if (cb) cb(false); return; }
    var target = communityState.bridgeOnline
      ? ((state.community.bridgeUrl || "http://127.0.0.1:47891") + "/api/fetch-feed?url=" + encodeURIComponent(sourceUrl))
      : sourceUrl;
    window.fetch(target)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var items = Array.isArray(data) ? data : (data && Array.isArray(data.items) ? data.items : []);
        if (items.length) {
          communityState.remoteItems = communityState.remoteItems.concat(items);
          renderTabs();
          if (studioOpen && state.studio.activeTab === "community") renderStudioContent();
          if (cb) cb(true, items.length);
        } else {
          if (cb) cb(false, 0);
        }
      })
      .catch(function () { if (cb) cb(false, 0); });
  }

  function publishToPythonBridge(item) {
    if (!communityState.bridgeOnline || typeof window.fetch !== "function") return;
    var url = (state.community && state.community.bridgeUrl) || "http://127.0.0.1:47891";
    window.fetch(url + "/api/community/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    }).then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok) showToast("🐍 Python ile community/registry.json dosyasına da kaydedildi!");
      }).catch(function () { /* ignore */ });
  }

  function installCommunityPluginViaBridge(item) {
    if (!communityState.bridgeOnline || typeof window.fetch !== "function") return;
    var url = (state.community && state.community.bridgeUrl) || "http://127.0.0.1:47891";
    window.fetch(url + "/api/plugins/install", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    }).then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok) showToast("🐍 Eklenti plugins/ klasörüne indirildi (" + res.file + ")");
      }).catch(function () { /* ignore */ });
  }

  function buildPublishPackage(kind, title, author, desc, tagsStr, customPlugId) {
    var tags = (tagsStr || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var pkg = {
      id: "user-" + Date.now(),
      type: kind,
      name: title || "Benim Tasarımım",
      author: author || ("@" + (state.personal.displayName || "kullanici").toLowerCase().replace(/\s+/g, "_")),
      avatar: state.personal.avatarEmoji || "🎧",
      description: desc || "Spoticore ile oluşturulan kişisel tasarım.",
      tags: tags.length ? tags : ["kişisel", kind],
      stars: 1,
      downloads: 1,
      createdAt: new Date().toISOString().slice(0, 10),
      swatches: [state.theme.colors.bgMain, state.theme.colors.bgCard, state.theme.colors.accent, state.theme.colors.accent2],
      payload: {}
    };

    if (kind === "theme") {
      pkg.payload.theme = JSON.parse(JSON.stringify(state.theme));
    } else if (kind === "layout") {
      pkg.payload.layout = JSON.parse(JSON.stringify(state.layout));
    } else if (kind === "bundle") {
      pkg.payload.theme = JSON.parse(JSON.stringify(state.theme));
      pkg.payload.layout = JSON.parse(JSON.stringify(state.layout));
      pkg.payload.plugins = JSON.parse(JSON.stringify(state.plugins));
    } else if (kind === "plugin") {
      var found = (state.customPlugins || []).find(function (p) { return p.id === customPlugId; });
      pkg.payload.css = found ? (found.css || "") : (state.customCSS || "");
      pkg.payload.js = found ? (found.js || "") : "";
    }
    return pkg;
  }

  function renderCommunityTab(container) {
    var allItems = getAllCommunityItems();
    var q = (communityState.query || "").toLowerCase().trim();
    var cat = communityState.category;

    var filtered = allItems.filter(function (it) {
      if (cat === "starred" && !isCommunityItemStarred(it.id)) return false;
      else if (cat === "installed" && !isCommunityItemInstalled(it)) return false;
      else if (cat !== "all" && cat !== "starred" && cat !== "installed" && it.type !== cat) return false;

      if (!q) return true;
      var hay = [it.name, it.author, it.description, (it.tags || []).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    filtered.sort(function (a, b) {
      if (communityState.sort === "downloads") return (b.downloads || 0) - (a.downloads || 0);
      if (communityState.sort === "newest") return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
      var sa = (a.stars || 0) + (isCommunityItemStarred(a.id) ? 1 : 0);
      var sb = (b.stars || 0) + (isCommunityItemStarred(b.id) ? 1 : 0);
      return sb - sa;
    });

    var typeLabels = { theme: "Tema", plugin: "Eklenti", layout: "Düzen", bundle: "Tam Paket" };
    var categories = [
      ["all", "Tümü (" + allItems.length + ")"],
      ["theme", "🎨 Temalar"],
      ["plugin", "🧩 Eklentiler"],
      ["layout", "📐 Düzenler"],
      ["bundle", "✨ Paketler"],
      ["starred", "⭐ Favoriler"],
      ["installed", "✅ Kurulu"]
    ];

    var previewHtml = communityState.previewItem
      ? '<div class="sc-preview-banner">' +
        '  <span>👁️ Önizleniyor: <strong>' + escapeHtml(communityState.previewItem.name) + "</strong></span>" +
        '  <div class="sc-btn-group">' +
        '    <button type="button" class="sc-btn sc-btn-primary sc-btn-sm" id="sc-comm-commit">✓ Kalıcı Uygula</button>' +
        '    <button type="button" class="sc-btn sc-btn-sm" id="sc-comm-cancel-prev">↺ Geri Al</button>' +
        '  </div>' +
        '</div>'
      : "";

    var customPluginOptions = (state.customPlugins || []).map(function (cp) {
      return '<option value="' + escapeHtml(cp.id) + '">' + escapeHtml(cp.name) + "</option>";
    }).join("");

    var shareFormHtml = communityState.showShareForm
      ? '<div class="sc-section" style="border-color:var(--sc-ui-accent)">' +
        '  <div class="sc-section-head"><span class="sc-section-title">🚀 Kendi Tasarımını Toplulukta Paylaş</span>' +
        '  <button type="button" class="sc-btn sc-btn-sm" id="sc-comm-close-share">Kapat</button></div>' +
        '  <div class="sc-section-desc">Kendi temanı, düzenini veya eklentini topluluk listene ekle ya da tek tıkla paylaşım kodu (SC1:...) üretip arkadaşlarına gönder.</div>' +
        '  <select class="sc-select" id="sc-sh-kind">' +
        '    <option value="theme">🎨 Şu Anki Temam</option>' +
        '    <option value="bundle">✨ Tam Paketim (Tema + Düzen + Eklentiler)</option>' +
        '    <option value="layout">📐 Şu Anki Düzenim</option>' +
        '    <option value="plugin">🧩 Kendi Eklentim / Özel CSS</option>' +
        '  </select>' +
        (customPluginOptions
          ? '<select class="sc-select" id="sc-sh-plug" style="display:none">' + customPluginOptions + "</select>"
          : "") +
        '  <input type="text" class="sc-input" id="sc-sh-title" placeholder="Başlık (Örn: Gece Neon Temam)">' +
        '  <input type="text" class="sc-input" id="sc-sh-author" placeholder="Kullanıcı adın (Örn: @enes)" value="@' + escapeHtml((state.personal.displayName || "kullanici").toLowerCase().replace(/\s+/g, "_")) + '">' +
        '  <input type="text" class="sc-input" id="sc-sh-desc" placeholder="Kısa açıklama">' +
        '  <input type="text" class="sc-input" id="sc-sh-tags" placeholder="Etiketler (virgülle ayır: neon, cam, odak)">' +
        '  <div class="sc-btn-group">' +
        '    <button type="button" class="sc-btn sc-btn-primary" id="sc-sh-publish">🌐 Toplulukta Yayınla</button>' +
        '    <button type="button" class="sc-btn" id="sc-sh-copycode">🔗 Paylaşım Kodu Kopyala</button>' +
        '    <button type="button" class="sc-btn" id="sc-sh-dljson">📄 JSON İndir</button>' +
        '  </div>' +
        '</div>'
      : "";

    var sourcesChips = ((state.community && state.community.remoteSources) || []).map(function (src, idx) {
      return '<button type="button" class="sc-chip" data-del-src="' + idx + '" title="Kaldırmak için tıkla">' + escapeHtml(src) + " ✕</button>";
    }).join("");

    var importFormHtml = communityState.showImportForm
      ? '<div class="sc-section" style="border-color:#38bdf8">' +
        '  <div class="sc-section-head"><span class="sc-section-title">📥 Başkasının Tasarımını veya Topluluk Kaynağını Ekle</span>' +
        '  <button type="button" class="sc-btn sc-btn-sm" id="sc-comm-close-imp">Kapat</button></div>' +
        '  <div class="sc-row-sub">1) Arkadaşının Paylaşım Kodu (<code>SC1:...</code>):</div>' +
        '  <div style="display:flex;gap:6px">' +
        '    <input type="text" class="sc-input" id="sc-imp-code" placeholder="SC1:... kodunu buraya yapıştır">' +
        '    <button type="button" class="sc-btn sc-btn-primary" id="sc-imp-code-btn">Ekle</button>' +
        '  </div>' +
        '  <div class="sc-row-sub">2) Canlı Uzak Topluluk Kaynağı (GitHub Raw / JSON URL):</div>' +
        '  <div style="display:flex;gap:6px">' +
        '    <input type="text" class="sc-input" id="sc-imp-url" placeholder="https://raw.githubusercontent.com/enesahingoz/Spoticore/main/community/registry.json">' +
        '    <button type="button" class="sc-btn" id="sc-imp-url-btn">Bağla</button>' +
        '  </div>' +
        (sourcesChips ? '<div class="sc-chip-list">' + sourcesChips + "</div>" : "") +
        '</div>'
      : "";

    var cardsHtml = filtered.length
      ? filtered.map(function (it) {
          var installed = isCommunityItemInstalled(it);
          var starred = isCommunityItemStarred(it.id);
          var starCount = (it.stars || 0) + (starred ? 1 : 0);
          var swatches = (it.swatches || []).map(function (c) {
            return '<span class="dot" style="background:' + escapeHtml(c) + '"></span>';
          }).join("");
          var tags = (it.tags || []).slice(0, 4).map(function (tg) {
            return '<span class="sc-comm-tag">#' + escapeHtml(tg) + "</span>";
          }).join("");

          var actions = "";
          if (it.type === "plugin") {
            actions = installed
              ? '<button type="button" class="sc-btn sc-btn-danger sc-btn-sm" data-comm-uninst="' + escapeHtml(it.id) + '">Kaldır</button>'
              : '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-comm-install="' + escapeHtml(it.id) + '">Kur</button>';
          } else {
            actions =
              '<button type="button" class="sc-btn sc-btn-sm" data-comm-prev="' + escapeHtml(it.id) + '">👁️ Dene</button>' +
              '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-comm-install="' + escapeHtml(it.id) + '">' + (installed ? "✓ Aktif" : "Uygula") + "</button>";
          }

          return '<div class="sc-comm-card' + (installed ? " installed" : "") + '">' +
            '<div class="sc-comm-card-head">' +
            '  <div class="sc-comm-author-row">' +
            '    <div class="sc-comm-avatar">' + escapeHtml(it.avatar || "✦") + "</div>" +
            '    <div><div class="sc-comm-title">' + escapeHtml(it.name) + '</div><div class="sc-comm-author">' + escapeHtml(it.author || "@topluluk") + "</div></div>" +
            "  </div>" +
            '  <span class="sc-comm-type ' + escapeHtml(it.type) + '">' + (typeLabels[it.type] || it.type) + "</span>" +
            "</div>" +
            '<div class="sc-comm-desc">' + escapeHtml(it.description || "") + "</div>" +
            (swatches ? '<div class="sc-comm-swatches">' + swatches + "</div>" : "") +
            (tags ? '<div class="sc-comm-tags">' + tags + "</div>" : "") +
            '<div class="sc-comm-foot">' +
            '  <div class="sc-comm-stats">' +
            '    <button type="button" class="sc-star-btn' + (starred ? " starred" : "") + '" data-comm-star="' + escapeHtml(it.id) + '">★ ' + starCount + "</button>" +
            '    <span>⬇ ' + (it.downloads || 0) + "</span>" +
            "  </div>" +
            '  <div class="sc-btn-group">' +
            '    <button type="button" class="sc-btn sc-btn-sm" data-comm-share="' + escapeHtml(it.id) + '" title="Paylaşım kodu kopyala">🔗</button>' +
            actions +
            "  </div>" +
            "</div></div>";
        }).join("")
      : '<div class="sc-section"><div class="sc-row-sub">Aramanla eşleşen topluluk tasarımı bulunamadı.</div></div>';

    container.innerHTML =
      previewHtml +
      '<div class="sc-section">' +
      '  <div class="sc-section-head">' +
      '    <span class="sc-section-title">🌐 Spoticore Topluluk Merkezi</span>' +
      '    <span class="sc-bridge-pill' + (communityState.bridgeOnline ? " online" : "") + '">' +
      (communityState.bridgeOnline ? "🐍 Python Köprüsü Bağlı" : "● Yerel Katalog") + "</span>" +
      '  </div>' +
      '  <div class="sc-comm-toolbar">' +
      '    <div class="sc-comm-search-row">' +
      '      <input type="text" class="sc-input" id="sc-comm-search" placeholder="Tema, eklenti veya @yazar ara..." value="' + escapeHtml(communityState.query) + '">' +
      '      <select class="sc-select" id="sc-comm-sort" style="width:130px;flex-shrink:0">' +
      '        <option value="stars"' + (communityState.sort === "stars" ? " selected" : "") + '>Popüler</option>' +
      '        <option value="downloads"' + (communityState.sort === "downloads" ? " selected" : "") + '>En Çok İndirilen</option>' +
      '        <option value="newest"' + (communityState.sort === "newest" ? " selected" : "") + '>En Yeni</option>' +
      '      </select>' +
      '    </div>' +
      '    <div class="sc-comm-pills">' +
      categories.map(function (c) {
        return '<button type="button" class="sc-comm-pill' + (cat === c[0] ? " active" : "") + '" data-comm-cat="' + c[0] + '">' + c[1] + "</button>";
      }).join("") +
      '    </div>' +
      '    <div class="sc-btn-group">' +
      '      <button type="button" class="sc-btn sc-btn-primary sc-btn-sm" id="sc-comm-open-share">+ Tasarımını Paylaş</button>' +
      '      <button type="button" class="sc-btn sc-btn-sm" id="sc-comm-open-imp">📥 Kod / Kaynak Ekle</button>' +
      '      <button type="button" class="sc-btn sc-btn-sm" id="sc-comm-refresh">🔄 Yenile</button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      shareFormHtml +
      importFormHtml +
      '<div class="sc-comm-grid">' + cardsHtml + "</div>";

    // Bind toolbar
    var searchInp = document.getElementById("sc-comm-search");
    searchInp.oninput = function () {
      communityState.query = searchInp.value;
      renderCommunityTab(container);
      var refocused = document.getElementById("sc-comm-search");
      if (refocused) { refocused.focus(); refocused.setSelectionRange(refocused.value.length, refocused.value.length); }
    };
    document.getElementById("sc-comm-sort").onchange = function (e) {
      communityState.sort = e.target.value;
      renderCommunityTab(container);
    };
    container.querySelectorAll("[data-comm-cat]").forEach(function (b) {
      b.onclick = function () {
        communityState.category = b.getAttribute("data-comm-cat");
        renderCommunityTab(container);
      };
    });

    document.getElementById("sc-comm-open-share").onclick = function () {
      communityState.showShareForm = !communityState.showShareForm;
      communityState.showImportForm = false;
      renderCommunityTab(container);
    };
    document.getElementById("sc-comm-open-imp").onclick = function () {
      communityState.showImportForm = !communityState.showImportForm;
      communityState.showShareForm = false;
      renderCommunityTab(container);
    };
    document.getElementById("sc-comm-refresh").onclick = function () {
      pingPythonBridge(false);
      var srcs = (state.community && state.community.remoteSources) || [];
      srcs.forEach(function (s) { fetchRemoteSourceDirect(s); });
      if (!communityState.bridgeOnline && !srcs.length) {
        showToast("🔄 Yerel topluluk kataloğu güncel (" + allItems.length + " tasarım)");
      }
    };

    var commitBtn = document.getElementById("sc-comm-commit");
    if (commitBtn) commitBtn.onclick = commitCommunityPreview;
    var cancelPrevBtn = document.getElementById("sc-comm-cancel-prev");
    if (cancelPrevBtn) cancelPrevBtn.onclick = cancelCommunityPreview;

    // Bind Share Form
    if (communityState.showShareForm) {
      document.getElementById("sc-comm-close-share").onclick = function () { communityState.showShareForm = false; renderCommunityTab(container); };
      var kindSel = document.getElementById("sc-sh-kind");
      var plugSel = document.getElementById("sc-sh-plug");
      if (kindSel && plugSel) {
        kindSel.onchange = function () { plugSel.style.display = kindSel.value === "plugin" ? "block" : "none"; };
      }
      var makePkg = function () {
        return buildPublishPackage(
          kindSel.value,
          document.getElementById("sc-sh-title").value.trim(),
          document.getElementById("sc-sh-author").value.trim(),
          document.getElementById("sc-sh-desc").value.trim(),
          document.getElementById("sc-sh-tags").value.trim(),
          plugSel ? plugSel.value : ""
        );
      };
      document.getElementById("sc-sh-publish").onclick = function () {
        var pkg = makePkg();
        if (!state.community) state.community = { starredIds: [], userItems: [], remoteSources: [], bridgeUrl: "http://127.0.0.1:47891" };
        state.community.userItems.unshift(pkg);
        saveState();
        publishToPythonBridge(pkg);
        communityState.showShareForm = false;
        renderTabs();
        renderCommunityTab(container);
        showToast("🚀 Topluluk akışında yayınlandı: " + pkg.name);
      };
      document.getElementById("sc-sh-copycode").onclick = function () {
        var pkg = makePkg();
        var code = encodeShareCode(pkg);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            showToast("🔗 Paylaşım kodu (SC1:...) panoya kopyalandı!");
          }).catch(function () {
            window.prompt("Paylaşım kodunu kopyala:", code);
          });
        } else {
          window.prompt("Paylaşım kodunu kopyala:", code);
        }
      };
      document.getElementById("sc-sh-dljson").onclick = function () {
        var pkg = makePkg();
        var blob = new Blob([JSON.stringify(pkg, null, 2)], { type: "application/json" });
        var u = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = u;
        a.download = pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".spoticore-item.json";
        a.click();
        setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
        showToast("📄 Topluluk JSON paketi indirildi");
      };
    }

    // Bind Import Form
    if (communityState.showImportForm) {
      document.getElementById("sc-comm-close-imp").onclick = function () { communityState.showImportForm = false; renderCommunityTab(container); };
      document.getElementById("sc-imp-code-btn").onclick = function () {
        var raw = document.getElementById("sc-imp-code").value.trim();
        try {
          var item = decodeShareCode(raw);
          if (!state.community) state.community = { starredIds: [], userItems: [], remoteSources: [], bridgeUrl: "http://127.0.0.1:47891" };
          state.community.userItems.unshift(item);
          saveState();
          communityState.showImportForm = false;
          renderTabs();
          renderCommunityTab(container);
          showToast("🎉 Topluluk tasarımı eklendi: " + item.name);
        } catch (err) {
          showToast("❌ Paylaşım kodu geçersiz", "error");
        }
      };
      document.getElementById("sc-imp-url-btn").onclick = function () {
        var u = document.getElementById("sc-imp-url").value.trim();
        if (!u) return;
        if (!state.community) state.community = { starredIds: [], userItems: [], remoteSources: [], bridgeUrl: "http://127.0.0.1:47891" };
        if (state.community.remoteSources.indexOf(u) === -1) state.community.remoteSources.push(u);
        saveState();
        fetchRemoteSourceDirect(u, function (ok, cnt) {
          if (ok) showToast("🌐 Kaynak bağlandı (" + cnt + " yeni tasarım)");
          else showToast("⚠️ Kaynağa ulaşılamadı (Python köprüsünü başlatıp tekrar dene)", "warn");
        });
        renderCommunityTab(container);
      };
      container.querySelectorAll("[data-del-src]").forEach(function (ch) {
        ch.onclick = function () {
          var i = parseInt(ch.getAttribute("data-del-src"), 10);
          state.community.remoteSources.splice(i, 1);
          saveState();
          renderCommunityTab(container);
        };
      });
    }

    // Bind Card Actions
    container.querySelectorAll("[data-comm-star]").forEach(function (b) {
      b.onclick = function () { toggleCommunityStar(b.getAttribute("data-comm-star")); };
    });
    container.querySelectorAll("[data-comm-prev]").forEach(function (b) {
      b.onclick = function () {
        var found = allItems.find(function (x) { return x.id === b.getAttribute("data-comm-prev"); });
        if (found) applyCommunityPayload(found, true);
      };
    });
    container.querySelectorAll("[data-comm-install]").forEach(function (b) {
      b.onclick = function () {
        var found = allItems.find(function (x) { return x.id === b.getAttribute("data-comm-install"); });
        if (found) applyCommunityPayload(found, false);
      };
    });
    container.querySelectorAll("[data-comm-uninst]").forEach(function (b) {
      b.onclick = function () {
        var found = allItems.find(function (x) { return x.id === b.getAttribute("data-comm-uninst"); });
        if (found) uninstallCommunityPlugin(found);
      };
    });
    container.querySelectorAll("[data-comm-share]").forEach(function (b) {
      b.onclick = function () {
        var found = allItems.find(function (x) { return x.id === b.getAttribute("data-comm-share"); });
        if (!found) return;
        var code = encodeShareCode(found);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            showToast("🔗 '" + found.name + "' paylaşım kodu kopyalandı!");
          }).catch(function () { window.prompt("Paylaşım kodu:", code); });
        } else {
          window.prompt("Paylaşım kodu:", code);
        }
      };
    });
    applyI18nToNode(container);
  }

  /* ---- TAB 2: BUILT-IN PLUGINS ---- */
  function renderPluginsTab(container) {
    var p = state.plugins;

    var cards = [
      {
        key: "chameleon",
        icon: "🦎",
        name: "Dinamik Kapak Rengi (Chameleon)",
        desc: "Çalan şarkının albüm kapağından baskın rengi okuyup Spotify ortam ışığını ve vurguyu canlı uyarlar.",
        settingsHtml:
          '<div class="sc-seg" data-pseg="chameleon.mode">' +
          '<button type="button" data-val="glow"' + (p.chameleon.mode === "glow" ? ' class="active"' : "") + '>Ortam Işığı</button>' +
          '<button type="button" data-val="accent"' + (p.chameleon.mode === "accent" ? ' class="active"' : "") + '>Işık + Vurgu Rengi</button>' +
          "</div>" +
          makeSliderHtml("sc-pl-cham-op", "Ortam Işığı Yoğunluğu", 0.05, 0.7, 0.03, p.chameleon.opacity, "")
      },
      {
        key: "vinyl",
        icon: "💿",
        name: "Dönen Plak & Parlama",
        desc: "Şarkı çalarken albüm kapağını pürüzsüz dönen plağa çevirir, duraklatınca yavaşça durdurur.",
        settingsHtml:
          makeSliderHtml("sc-pl-vinyl-spd", "Dönüş Hızı (düşük = daha hızlı)", 4, 30, 1, p.vinyl.speed, "s") +
          '<div class="sc-row"><span class="sc-row-title">Orta Plak Deliği</span>' + makeSwitchHtml("sc-pl-vinyl-hole", p.vinyl.centerHole) + "</div>"
      },
      {
        key: "cinema",
        icon: "🎬",
        name: "Sinema / Zen Modu (Alt+Z)",
        desc: "Üst çubuğa tek tıkla açılan, bulanık kapak arka planlı tam ekran odak oynatıcısı ekler.",
        settingsHtml:
          '<div class="sc-row"><span class="sc-row-title">Saati Göster</span>' + makeSwitchHtml("sc-pl-cin-clk", p.cinema.showClock) + "</div>" +
          '<div class="sc-row"><span class="sc-row-title">Plak Stilinde Kapak</span>' + makeSwitchHtml("sc-pl-cin-vnl", p.cinema.vinylArt) + "</div>" +
          '<button type="button" class="sc-btn sc-btn-primary" id="sc-pl-cin-open">🎬 Sinema Modunu Şimdi Aç</button>'
      },
      {
        key: "equalizer",
        icon: "🌊",
        name: "Canlı Ekolayzer Barları",
        desc: "Oynatma çubuğuna müzik çalarken hareketlenen estetik ekolayzer dalgaları ekler.",
        settingsHtml:
          makeSliderHtml("sc-pl-eq-bars", "Çubuk Sayısı", 4, 12, 1, p.equalizer.bars, "")
      },
      {
        key: "personalBar",
        icon: "🍅",
        name: "Kişisel Karşılama, Saat & Pomodoro",
        desc: "Spotify üst çubuğuna sana özel karşılama mesajı, canlı saat ve 25 dakikalık odak zamanlayıcısı ekler.",
        settingsHtml:
          '<div class="sc-row"><span class="sc-row-title">Canlı Saat</span>' + makeSwitchHtml("sc-pl-pb-clk", p.personalBar.showClock) + "</div>" +
          '<div class="sc-row"><span class="sc-row-title">Pomodoro Zamanlayıcı</span>' + makeSwitchHtml("sc-pl-pb-pomo", p.personalBar.showPomodoro) + "</div>"
      },
      {
        key: "commandPalette",
        icon: "⌘",
        name: "Hızlı Komut Paleti (Alt+K)",
        desc: "Spotlight tarzı hızlı arama ile tema, profil ve düzen komutlarına anında ulaş.",
        settingsHtml: '<button type="button" class="sc-btn" id="sc-pl-cmd-open">⌘ Komut Paletini Aç</button>'
      },
      {
        key: "smoothMotion",
        icon: "✨",
        name: "Akıcı Hareket & Mikro Animasyonlar",
        desc: "Albüm kartlarına yumuşak yükselme, parlama ve satır geçiş efektleri kazandırır.",
        settingsHtml: ""
      },
      {
        key: "coverLightbox",
        icon: "🖼️",
        name: "HD Kapak Büyüteç & Renk Çıkarıcı",
        desc: "Oynatma çubuğundaki kapak görseline tıklayınca HD açar ve kapağın renklerini tek tıkla temana uygular.",
        settingsHtml: ""
      }
    ];

    container.innerHTML = cards.map(function (c) {
      var enabled = !!p[c.key].enabled;
      return '<div class="sc-plugin-card' + (enabled ? " enabled" : "") + '">' +
        '<div class="sc-plugin-top">' +
        '  <div class="sc-plugin-meta">' +
        '    <div class="sc-plugin-icon">' + c.icon + "</div>" +
        '    <div><div class="sc-plugin-name">' + c.name + '</div><div class="sc-plugin-desc">' + c.desc + "</div></div>" +
        "  </div>" +
        makeSwitchHtml("sc-ptog-" + c.key, enabled) +
        "</div>" +
        (enabled && c.settingsHtml ? '<div class="sc-plugin-settings">' + c.settingsHtml + "</div>" : "") +
        "</div>";
    }).join("");

    // Bind toggles
    cards.forEach(function (c) {
      var tog = document.getElementById("sc-ptog-" + c.key);
      if (tog) {
        tog.onchange = function () {
          state.plugins[c.key].enabled = tog.checked;
          saveState();
          applyThemeAndLayout();
          renderTabs();
          renderPluginsTab(container);
        };
      }
    });

    // Bind inner settings
    container.querySelectorAll('[data-pseg="chameleon.mode"] button').forEach(function (b) {
      b.onclick = function () {
        state.plugins.chameleon.mode = b.getAttribute("data-val");
        saveState();
        applyThemeAndLayout();
        renderPluginsTab(container);
      };
    });

    var chamOp = document.getElementById("sc-pl-cham-op");
    if (chamOp) {
      chamOp.oninput = function () {
        state.plugins.chameleon.opacity = parseFloat(chamOp.value);
        document.getElementById("sc-pl-cham-op-val").textContent = chamOp.value;
        applyThemeAndLayout();
      };
      chamOp.onchange = saveState;
    }

    var vSpd = document.getElementById("sc-pl-vinyl-spd");
    if (vSpd) {
      vSpd.oninput = function () {
        state.plugins.vinyl.speed = parseInt(vSpd.value, 10);
        document.getElementById("sc-pl-vinyl-spd-val").textContent = vSpd.value + "s";
        applyThemeAndLayout();
      };
      vSpd.onchange = saveState;
    }

    var vHole = document.getElementById("sc-pl-vinyl-hole");
    if (vHole) vHole.onchange = function () { state.plugins.vinyl.centerHole = vHole.checked; saveState(); applyThemeAndLayout(); };

    var cinClk = document.getElementById("sc-pl-cin-clk");
    if (cinClk) cinClk.onchange = function () { state.plugins.cinema.showClock = cinClk.checked; saveState(); updateCinemaView(); };

    var cinVnl = document.getElementById("sc-pl-cin-vnl");
    if (cinVnl) cinVnl.onchange = function () { state.plugins.cinema.vinylArt = cinVnl.checked; saveState(); updateCinemaView(); };

    var cinOpen = document.getElementById("sc-pl-cin-open");
    if (cinOpen) cinOpen.onclick = function () { closeStudio(); toggleCinemaMode(true); };

    var eqBars = document.getElementById("sc-pl-eq-bars");
    if (eqBars) {
      eqBars.oninput = function () {
        state.plugins.equalizer.bars = parseInt(eqBars.value, 10);
        document.getElementById("sc-pl-eq-bars-val").textContent = eqBars.value;
        syncEqualizerWidget();
      };
      eqBars.onchange = saveState;
    }

    var pbClk = document.getElementById("sc-pl-pb-clk");
    if (pbClk) pbClk.onchange = function () { state.plugins.personalBar.showClock = pbClk.checked; saveState(); syncTopbarElements(); };

    var pbPomo = document.getElementById("sc-pl-pb-pomo");
    if (pbPomo) pbPomo.onchange = function () { state.plugins.personalBar.showPomodoro = pbPomo.checked; saveState(); syncTopbarElements(); };

    var cmdOpenBtn = document.getElementById("sc-pl-cmd-open");
    if (cmdOpenBtn) cmdOpenBtn.onclick = function () { toggleCommandPalette(true); };
    applyI18nToNode(container);
  }

  /* ---- TAB 3: LAYOUT & ELEMENT PICKER ---- */
  function renderLayoutTab(container) {
    var l = state.layout;
    var hiddenChips = (state.hiddenSelectors || []).length
      ? state.hiddenSelectors.map(function (sel, i) {
          return '<button type="button" class="sc-chip" data-unhide="' + i + '" title="Geri göstermek için tıkla">' +
            escapeHtml(sel) + " ✕</button>";
        }).join("")
      : '<span class="sc-row-sub">Henüz özel olarak gizlenen öğe yok.</span>';

    container.innerHTML =
      '<div class="sc-section">' +
      '  <div class="sc-section-title">Oynatma Çubuğu Stili</div>' +
      '  <div class="sc-seg" id="sc-lay-player">' +
      '    <button type="button" data-val="classic"' + (l.playerStyle === "classic" ? ' class="active"' : "") + '>Klasik</button>' +
      '    <button type="button" data-val="floating"' + (l.playerStyle === "floating" ? ' class="active"' : "") + '>Yüzen Ada</button>' +
      '    <button type="button" data-val="pill"' + (l.playerStyle === "pill" ? ' class="active"' : "") + '>Kapsül</button>' +
      '    <button type="button" data-val="compact"' + (l.playerStyle === "compact" ? ' class="active"' : "") + '>Kompakt</button>' +
      '    <button type="button" data-val="top"' + (l.playerStyle === "top" ? ' class="active"' : "") + '>Üstte</button>' +
      '  </div>' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Liste Yoğunluğu & Kaydırma Çubuğu</div>' +
      '  <div class="sc-row-sub">Şarkı Satır Yüksekliği</div>' +
      '  <div class="sc-seg" id="sc-lay-density">' +
      '    <button type="button" data-val="compact"' + (l.density === "compact" ? ' class="active"' : "") + '>Sıkışık</button>' +
      '    <button type="button" data-val="normal"' + (l.density === "normal" ? ' class="active"' : "") + '>Normal</button>' +
      '    <button type="button" data-val="spacious"' + (l.density === "spacious" ? ' class="active"' : "") + '>Ferah</button>' +
      '  </div>' +
      '  <div class="sc-row-sub">Kaydırma Çubuğu</div>' +
      '  <div class="sc-seg" id="sc-lay-scroll">' +
      '    <button type="button" data-val="default"' + (l.scrollbar === "default" ? ' class="active"' : "") + '>Varsayılan</button>' +
      '    <button type="button" data-val="thin"' + (l.scrollbar === "thin" ? ' class="active"' : "") + '>İnce</button>' +
      '    <button type="button" data-val="accent"' + (l.scrollbar === "accent" ? ' class="active"' : "") + '>Vurgulu</button>' +
      '    <button type="button" data-val="hidden"' + (l.scrollbar === "hidden" ? ' class="active"' : "") + '>Gizli</button>' +
      '  </div>' +
      makeSliderHtml("sc-lay-gap", "Panel Boşluğu (Gap)", 0, 20, 1, state.theme.sidebarGap, "px") +
      '  <div class="sc-row"><span class="sc-row-title">Özel Sol Menü Genişliği</span>' + makeSwitchHtml("sc-lay-csw", !!state.theme.customSidebarWidth) + "</div>" +
      makeSliderHtml("sc-lay-sw", "Sol Menü Genişliği", 180, 380, 5, state.theme.sidebarWidth || 270, "px") +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Görsel Biçimlendirme (CSS Yazmadan!)</div>' +
      '  <div class="sc-row-sub">Albüm Kapağı Şekli</div>' +
      '  <div class="sc-seg" id="sc-lay-covshape">' +
      '    <button type="button" data-val="sharp"' + (state.theme.coverShape === "sharp" ? ' class="active"' : "") + '>Keskin Kare</button>' +
      '    <button type="button" data-val="soft"' + (state.theme.coverShape === "soft" ? ' class="active"' : "") + '>Yumuşak</button>' +
      '    <button type="button" data-val="circle"' + (state.theme.coverShape === "circle" ? ' class="active"' : "") + '>Yuvarlak</button>' +
      '  </div>' +
      '  <div class="sc-row-sub">Buton Şekli</div>' +
      '  <div class="sc-seg" id="sc-lay-btnshape">' +
      '    <button type="button" data-val="pill"' + (state.theme.buttonShape === "pill" ? ' class="active"' : "") + '>Kapsül</button>' +
      '    <button type="button" data-val="soft"' + (state.theme.buttonShape === "soft" ? ' class="active"' : "") + '>Yumuşak</button>' +
      '    <button type="button" data-val="sharp"' + (state.theme.buttonShape === "sharp" ? ' class="active"' : "") + '>Keskin</button>' +
      '  </div>' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Arayüz Temizleyici (Gereksizleri Gizle)</div>' +
      '  <div class="sc-row"><span class="sc-row-title">"Yenilikler" Zilini Gizle</span>' + makeSwitchHtml("sc-hl-bell", l.hideBell) + "</div>" +
      '  <div class="sc-row"><span class="sc-row-title">"Uygulamayı Yükle" Butonunu Gizle</span>' + makeSwitchHtml("sc-hl-install", l.hideInstall) + "</div>" +
      '  <div class="sc-row"><span class="sc-row-title">Sağ Paneli Gizle</span>' + makeSwitchHtml("sc-hl-right", l.hideRight) + "</div>" +
      '  <div class="sc-row"><span class="sc-row-title">Arkadaş Aktivitesi Butonunu Gizle</span>' + makeSwitchHtml("sc-hl-friends", l.hideFriends) + "</div>" +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-head">' +
      '    <span class="sc-section-title">🎯 Görsel Öğe Seçici (Alt+I)</span>' +
      '    <button type="button" class="sc-btn sc-btn-primary sc-btn-sm" id="sc-start-picker">Spotify\'dan Öğe Seç</button>' +
      '  </div>' +
      '  <div class="sc-section-desc">Spotify arayüzündeki istediğin herhangi bir butonu, kutuyu veya bölümü tıklayarak tek hamlede gizleyebilirsin.</div>' +
      '  <div class="sc-chip-list">' + hiddenChips + "</div>" +
      '</div>';

    container.querySelectorAll("#sc-lay-player button").forEach(function (b) {
      b.onclick = function () { state.layout.playerStyle = b.getAttribute("data-val"); saveState(); applyThemeAndLayout(); renderLayoutTab(container); };
    });
    container.querySelectorAll("#sc-lay-density button").forEach(function (b) {
      b.onclick = function () { state.layout.density = b.getAttribute("data-val"); saveState(); applyThemeAndLayout(); renderLayoutTab(container); };
    });
    container.querySelectorAll("#sc-lay-scroll button").forEach(function (b) {
      b.onclick = function () { state.layout.scrollbar = b.getAttribute("data-val"); saveState(); applyThemeAndLayout(); renderLayoutTab(container); };
    });

    var gapS = document.getElementById("sc-lay-gap");
    gapS.oninput = function () {
      state.theme.sidebarGap = parseInt(gapS.value, 10);
      document.getElementById("sc-lay-gap-val").textContent = gapS.value + "px";
      applyThemeAndLayout();
    };
    gapS.onchange = saveState;

    var csw = document.getElementById("sc-lay-csw");
    csw.onchange = function () { state.theme.customSidebarWidth = csw.checked; saveState(); applyThemeAndLayout(); };

    var swS = document.getElementById("sc-lay-sw");
    swS.oninput = function () {
      state.theme.sidebarWidth = parseInt(swS.value, 10);
      state.theme.customSidebarWidth = true;
      var cswCb = document.getElementById("sc-lay-csw");
      if (cswCb) cswCb.checked = true;
      document.getElementById("sc-lay-sw-val").textContent = swS.value + "px";
      applyThemeAndLayout();
    };
    swS.onchange = saveState;

    container.querySelectorAll("#sc-lay-covshape button").forEach(function (b) {
      b.onclick = function () { state.theme.coverShape = b.getAttribute("data-val"); saveState(); applyThemeAndLayout(); renderLayoutTab(container); };
    });
    container.querySelectorAll("#sc-lay-btnshape button").forEach(function (b) {
      b.onclick = function () { state.theme.buttonShape = b.getAttribute("data-val"); saveState(); applyThemeAndLayout(); renderLayoutTab(container); };
    });

    [
      ["sc-hl-bell", "hideBell"],
      ["sc-hl-install", "hideInstall"],
      ["sc-hl-right", "hideRight"],
      ["sc-hl-friends", "hideFriends"]
    ].forEach(function (pair) {
      var cb = document.getElementById(pair[0]);
      cb.onchange = function () { state.layout[pair[1]] = cb.checked; saveState(); applyThemeAndLayout(); };
    });

    document.getElementById("sc-start-picker").onclick = startElementPicker;
    container.querySelectorAll("[data-unhide]").forEach(function (ch) {
      ch.onclick = function () {
        var idx = parseInt(ch.getAttribute("data-unhide"), 10);
        state.hiddenSelectors.splice(idx, 1);
        saveState();
        applyThemeAndLayout();
        renderLayoutTab(container);
        showToast("👁️ Öğe tekrar görünür yapıldı");
      };
    });
    applyI18nToNode(container);
  }

  /* ---- TAB 4: CUSTOM PLUGINS BUILDER & LOCAL PLUGINS ---- */
  var PLUGIN_TEMPLATES = {
    toastTrack: {
      name: "Şarkı Bildirimi",
      description: "Her yeni şarkıda şık bir alt bildirim çıkarır.",
      css: "",
      js: 'const unsub = Spoticore.on("trackChange", (t) => {\n  if (t.title) Spoticore.toast("🎵 " + t.title + " — " + t.artist);\n});\nreturn () => unsub();'
    },
    customBtn: {
      name: "Hızlı Motto Butonu",
      description: "Üst çubuğa tıklanınca mesaj veren kişisel buton ekler.",
      css: "",
      js: 'Spoticore.addTopbarButton({\n  id: "my-vibe",\n  icon: "⚡",\n  label: "Modum",\n  onClick: (api) => api.toast("🔥 Odak modu açık!")\n});\nreturn () => Spoticore.removeTopbarButton("my-vibe");'
    },
    neonGlow: {
      name: "Neon Kenarlık Efekti",
      description: "Oynatma çubuğuna animasyonlu renkli kenarlık ekler.",
      css: '[data-testid="now-playing-bar"] {\n  box-shadow: 0 0 28px var(--sc-glow), inset 0 1px 0 var(--sc-accent) !important;\n}',
      js: ""
    }
  };

  function renderCustomPluginsTab(container) {
    var editing = (state.customPlugins || []).find(function (x) { return x.id === editingCustomPluginId; });

    var localHtml = localPlugins.length
      ? localPlugins.map(function (lp) {
          var on = !!state.localPluginStates[lp.id];
          return '<div class="sc-plugin-card' + (on ? " enabled" : "") + '">' +
            '<div class="sc-plugin-top">' +
            '  <div><div class="sc-plugin-name">📦 ' + escapeHtml(lp.name) + '</div><div class="sc-plugin-desc">' + escapeHtml(lp.description || "plugins/ klasöründen yüklendi") + "</div></div>" +
            makeSwitchHtml("sc-locplug-" + lp.id, on) +
            "</div></div>";
        }).join("")
      : '<div class="sc-row-sub">Henüz <code>plugins/</code> klasöründen paketlenmiş yerel eklenti yok.</div>';

    var userListHtml = (state.customPlugins || []).length
      ? state.customPlugins.map(function (cp) {
          return '<div class="sc-plugin-card' + (cp.enabled ? " enabled" : "") + '">' +
            '<div class="sc-plugin-top">' +
            '  <div><div class="sc-plugin-name">⚡ ' + escapeHtml(cp.name) + '</div><div class="sc-plugin-desc">' + escapeHtml(cp.description || "Özel eklenti") + "</div></div>" +
            makeSwitchHtml("sc-uplug-" + cp.id, cp.enabled) +
            "</div>" +
            '<div class="sc-btn-group">' +
            '  <button type="button" class="sc-btn sc-btn-sm" data-edit-plug="' + cp.id + '">✏️ Düzenle</button>' +
            '  <button type="button" class="sc-btn sc-btn-sm" data-export-plug="' + cp.id + '">📄 .js İndir (plugins/)</button>' +
            '  <button type="button" class="sc-btn sc-btn-sm sc-btn-danger" data-del-plug="' + cp.id + '">🗑️ Sil</button>' +
            "</div></div>";
        }).join("")
      : '<div class="sc-row-sub">Henüz kendi yazdığın eklenti yok. Aşağıdan şablonla veya sıfırdan oluşturabilirsin.</div>';

    var cspBanner = !cspAllowsEval
      ? '<div class="sc-section" style="border-color:rgba(250,204,21,0.45)"><div class="sc-section-title">ℹ️ Spotify Güvenlik Politikası (CSP) Notu</div>' +
        '<div class="sc-section-desc">Özel <strong>CSS</strong> eklentilerin anında canlı çalışır. Özel <strong>JS</strong> eklentilerin için "📄 .js İndir" ile indirip <code>plugins/</code> klasörüne koyup <code>Spoticore-Kurulum.exe</code> ile tek tıkla paketleyebilirsin — böylece yerel güvenli eklenti olarak çalışır.</div></div>'
      : "";

    container.innerHTML =
      cspBanner +
      '<div class="sc-section">' +
      '  <div class="sc-section-head">' +
      '    <span class="sc-section-title">Kendi Eklentilerin (' + (state.customPlugins || []).length + ")</span>" +
      '    <button type="button" class="sc-btn sc-btn-primary sc-btn-sm" id="sc-new-plug-btn">+ Yeni Eklenti</button>' +
      '  </div>' +
      '  <div class="sc-btn-group">' +
      '    <button type="button" class="sc-btn sc-btn-sm" data-tpl="toastTrack">+ Şablon: Şarkı Bildirimi</button>' +
      '    <button type="button" class="sc-btn sc-btn-sm" data-tpl="customBtn">+ Şablon: Üst Bar Butonu</button>' +
      '    <button type="button" class="sc-btn sc-btn-sm" data-tpl="neonGlow">+ Şablon: Neon Efekt</button>' +
      '  </div>' +
      userListHtml +
      '</div>' +

      (editing
        ? '<div class="sc-section" style="border-color:var(--sc-ui-accent)">' +
          '  <div class="sc-section-title">✏️ Eklenti Düzenleyici</div>' +
          '  <input type="text" class="sc-input" id="sc-ep-name" placeholder="Eklenti Adı" value="' + escapeHtml(editing.name) + '">' +
          '  <input type="text" class="sc-input" id="sc-ep-desc" placeholder="Kısa açıklama" value="' + escapeHtml(editing.description) + '">' +
          '  <div class="sc-row-sub">CSS Kodu (Anında canlı uygulanır)</div>' +
          '  <textarea class="sc-textarea" id="sc-ep-css" style="min-height:90px">' + escapeHtml(editing.css || "") + "</textarea>" +
          '  <div class="sc-row-sub">JavaScript Kodu (Spoticore SDK: <code>Spoticore.on</code>, <code>Spoticore.toast</code>, <code>Spoticore.addTopbarButton</code>)</div>' +
          '  <textarea class="sc-textarea" id="sc-ep-js" style="min-height:130px">' + escapeHtml(editing.js || "") + "</textarea>" +
          '  <div class="sc-btn-group">' +
          '    <button type="button" class="sc-btn sc-btn-primary" id="sc-ep-save">💾 Kaydet & Çalıştır</button>' +
          '    <button type="button" class="sc-btn" id="sc-ep-close">Kapat</button>' +
          '  </div>' +
          '</div>'
        : "") +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">📦 Paketli Yerel Eklentiler (plugins/ klasörü)</div>' +
      localHtml +
      '</div>';

    document.getElementById("sc-new-plug-btn").onclick = function () {
      var id = "p" + Date.now();
      state.customPlugins.push({ id: id, name: "Yeni Eklentim", description: "Kişisel özelleştirme", enabled: true, css: "", js: "" });
      editingCustomPluginId = id;
      saveState();
      renderTabs();
      renderCustomPluginsTab(container);
    };

    container.querySelectorAll("[data-tpl]").forEach(function (b) {
      b.onclick = function () {
        var tpl = PLUGIN_TEMPLATES[b.getAttribute("data-tpl")];
        var id = "p" + Date.now();
        state.customPlugins.push(Object.assign({ id: id, enabled: true }, tpl));
        editingCustomPluginId = id;
        saveState();
        syncCustomPlugins();
        renderTabs();
        renderCustomPluginsTab(container);
        showToast("⚡ Şablon eklendi: " + tpl.name);
      };
    });

    (state.customPlugins || []).forEach(function (cp) {
      var tog = document.getElementById("sc-uplug-" + cp.id);
      if (tog) {
        tog.onchange = function () {
          cp.enabled = tog.checked;
          saveState();
          syncCustomPlugins();
          renderCustomPluginsTab(container);
        };
      }
    });

    container.querySelectorAll("[data-edit-plug]").forEach(function (b) {
      b.onclick = function () { editingCustomPluginId = b.getAttribute("data-edit-plug"); renderCustomPluginsTab(container); };
    });
    container.querySelectorAll("[data-export-plug]").forEach(function (b) {
      b.onclick = function () {
        var found = state.customPlugins.find(function (x) { return x.id === b.getAttribute("data-export-plug"); });
        if (found) exportPluginAsLocalFile(found);
      };
    });
    container.querySelectorAll("[data-del-plug]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-del-plug");
        state.customPlugins = state.customPlugins.filter(function (x) { return x.id !== id; });
        if (editingCustomPluginId === id) editingCustomPluginId = null;
        saveState();
        syncCustomPlugins();
        renderTabs();
        renderCustomPluginsTab(container);
        showToast("🗑️ Eklenti silindi");
      };
    });

    if (editing) {
      document.getElementById("sc-ep-save").onclick = function () {
        editing.name = document.getElementById("sc-ep-name").value.trim() || "İsimsiz Eklenti";
        editing.description = document.getElementById("sc-ep-desc").value.trim();
        editing.css = document.getElementById("sc-ep-css").value;
        editing.js = document.getElementById("sc-ep-js").value;
        saveState();
        syncCustomPlugins();
        renderCustomPluginsTab(container);
        showToast("⚡ Eklenti kaydedildi ve uygulandı!");
      };
      document.getElementById("sc-ep-close").onclick = function () {
        editingCustomPluginId = null;
        renderCustomPluginsTab(container);
      };
    }

    localPlugins.forEach(function (lp) {
      var tog = document.getElementById("sc-locplug-" + lp.id);
      if (tog) {
        tog.onchange = function () {
          state.localPluginStates[lp.id] = tog.checked;
          saveState();
          try {
            if (tog.checked && typeof lp.onEnable === "function") lp.onEnable(SpoticoreAPI);
            if (!tog.checked && typeof lp.onDisable === "function") lp.onDisable(SpoticoreAPI);
          } catch (e) { console.error(e); }
          renderCustomPluginsTab(container);
        };
      }
    });
    applyI18nToNode(container);
  }

  /* ---- TAB 5: LIVE CSS STUDIO ---- */
  function renderCssTab(container) {
    var snippets = [
      ["Vurgu Rengi", "var(--sc-accent)"],
      ["Ana Arka Plan", "var(--sc-bg-main)"],
      ["Oynatma Çubuğu", '[data-testid="now-playing-bar"] {\n  \n}\n'],
      ["Sol Menü", ".Root__nav-bar {\n  \n}\n"],
      ["Kartlar", '[data-testid="card"] {\n  \n}\n']
    ];

    container.innerHTML =
      '<div class="sc-section">' +
      '  <div class="sc-section-head">' +
      '    <span class="sc-section-title">💻 Canlı CSS Stüdyosu</span>' +
      '    <button type="button" class="sc-btn sc-btn-sm sc-btn-danger" id="sc-css-clear">Temizle</button>' +
      '  </div>' +
      '  <div class="sc-section-desc">Yazdığın her CSS kuralı tuşa bastığın anda doğrudan Spotify üzerinde canlı görünür.</div>' +
      '  <div class="sc-chip-list">' +
      snippets.map(function (s, i) { return '<button type="button" class="sc-chip" data-snip="' + i + '">+ ' + s[0] + "</button>"; }).join("") +
      '  </div>' +
      '  <textarea class="sc-textarea" id="sc-raw-css" style="min-height:310px" spellcheck="false">' + escapeHtml(state.customCSS) + "</textarea>" +
      '</div>';

    var ta = document.getElementById("sc-raw-css");
    ta.oninput = function () {
      state.customCSS = ta.value;
      ensureStyleTag("sc-user-custom-css", state.customCSS);
    };
    ta.onchange = saveState;

    container.querySelectorAll("[data-snip]").forEach(function (btn) {
      btn.onclick = function () {
        var text = snippets[parseInt(btn.getAttribute("data-snip"), 10)][1];
        ta.value = ta.value + (ta.value.endsWith("\n") || !ta.value ? "" : "\n") + text;
        state.customCSS = ta.value;
        saveState();
        ensureStyleTag("sc-user-custom-css", state.customCSS);
        ta.focus();
      };
    });
    document.getElementById("sc-css-clear").onclick = function () {
      state.customCSS = "";
      ta.value = "";
      saveState();
      ensureStyleTag("sc-user-custom-css", "");
      showToast("🧹 Özel CSS temizlendi");
    };
    applyI18nToNode(container);
  }

  /* ---- TAB 6: PERSONAL PROFILES & BACKUP ---- */
  function renderProfilesTab(container) {
    var p = state.personal;
    var names = Object.keys(state.profiles || {});
    var profileCards = names.length
      ? names.map(function (n) {
          return '<div class="sc-plugin-card">' +
            '<div class="sc-row">' +
            '  <div><div class="sc-plugin-name">🌟 ' + escapeHtml(n) + '</div><div class="sc-row-sub">Tema + Düzen + Eklentiler</div></div>' +
            '  <div class="sc-btn-group">' +
            '    <button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-load-prof="' + escapeHtml(n) + '">Uygula</button>' +
            '    <button type="button" class="sc-btn sc-btn-danger sc-btn-sm" data-del-prof="' + escapeHtml(n) + '">Sil</button>' +
            "  </div>" +
            "</div></div>";
        }).join("")
      : '<div class="sc-row-sub">Henüz kayıtlı profilin yok. Şu anki tasarımını bir isim verip aşağıdan kaydedebilirsin.</div>';

    container.innerHTML =
      '<div class="sc-section">' +
      '  <div class="sc-section-title">👤 Kişiye Özel Kimlik</div>' +
      '  <div style="display:grid;grid-template-columns:64px 1fr;gap:8px">' +
      '    <input type="text" class="sc-input" id="sc-per-emoji" value="' + escapeHtml(p.avatarEmoji) + '" style="text-align:center;font-size:16px" title="Emoji">' +
      '    <input type="text" class="sc-input" id="sc-per-name" placeholder="Adın / Lakabın" value="' + escapeHtml(p.displayName) + '">' +
      '  </div>' +
      '  <input type="text" class="sc-input" id="sc-per-greet" placeholder="Karşılama (Örn: Hoş geldin)" value="' + escapeHtml(p.greeting) + '">' +
      '  <input type="text" class="sc-input" id="sc-per-motto" placeholder="Sinema Modu Mottosu" value="' + escapeHtml(p.motto) + '">' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">🌟 Kayıtlı Kişisel Profillerin</div>' +
      '  <div style="display:flex;gap:8px">' +
      '    <input type="text" class="sc-input" id="sc-new-prof-name" placeholder="Profil adı (Örn: Gece Kodlama)">' +
      '    <button type="button" class="sc-btn sc-btn-primary" id="sc-save-prof-btn">Kaydet</button>' +
      '  </div>' +
      profileCards +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">📦 Kişisel Yedek (Tamamen Sendeki Dosyada)</div>' +
      '  <div class="sc-section-desc">Tüm temalarını, profillerini, düzenini ve özel eklentilerini tek bir <code>.spoticore.json</code> dosyasına kaydedebilir veya geri yükleyebilirsin.</div>' +
      '  <div class="sc-btn-group">' +
      '    <button type="button" class="sc-btn sc-btn-primary" id="sc-export-btn">⬇️ Yedeği Dışa Aktar</button>' +
      '    <label class="sc-btn" style="cursor:pointer">⬆️ Yedekten İçe Aktar<input type="file" id="sc-import-file" accept=".json" style="display:none"></label>' +
      '  </div>' +
      '</div>';

    var bindPersonal = function (id, key) {
      var inp = document.getElementById(id);
      inp.oninput = function () { state.personal[key] = inp.value; syncTopbarElements(); updateCinemaView(); };
      inp.onchange = saveState;
    };
    bindPersonal("sc-per-emoji", "avatarEmoji");
    bindPersonal("sc-per-name", "displayName");
    bindPersonal("sc-per-greet", "greeting");
    bindPersonal("sc-per-motto", "motto");

    document.getElementById("sc-save-prof-btn").onclick = function () {
      var inp = document.getElementById("sc-new-prof-name");
      if (!inp.value.trim()) { showToast("Lütfen bir profil adı yaz", "warn"); return; }
      saveCurrentAsProfile(inp.value.trim());
    };

    container.querySelectorAll("[data-load-prof]").forEach(function (b) {
      b.onclick = function () { loadProfile(b.getAttribute("data-load-prof")); };
    });
    container.querySelectorAll("[data-del-prof]").forEach(function (b) {
      b.onclick = function () {
        var n = b.getAttribute("data-del-prof");
        delete state.profiles[n];
        saveState();
        renderProfilesTab(container);
        showToast("🗑️ Profil silindi: " + n);
      };
    });

    document.getElementById("sc-export-btn").onclick = exportPersonalBundle;
    document.getElementById("sc-import-file").onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var imported = JSON.parse(reader.result);
          state = deepMerge(createDefaultState(), imported);
          saveState();
          applyThemeAndLayout();
          syncCustomPlugins();
          renderTabs();
          renderStudioContent();
          showToast("✅ Kişisel yedeğin başarıyla yüklendi!");
        } catch (err) {
          showToast("❌ Geçersiz yedek dosyası", "error");
        }
      };
      reader.readAsText(f);
    };
    applyI18nToNode(container);
  }

  /* ---- TAB 7: SETTINGS & DIAGNOSTICS ---- */
  function renderSettingsTab(container) {
    var st = state.studio;
    var diag = [
      ["Üst Çubuk (Topbar)", !!findGlobalNavTarget()],
      ["Oynatma Çubuğu", !!document.querySelector('[data-testid="now-playing-bar"], .Root__now-playing-bar')],
      ["Albüm Kapağı", !!document.querySelector('[data-testid="cover-art-image"]')],
      ["IndexedDB (Duvar Kağıdı)", !!window.indexedDB],
      ["Canlı JS Eklenti Eval", cspAllowsEval],
      ["Python Topluluk Köprüsü", communityState.bridgeOnline]
    ];

    container.innerHTML =
      '<div class="sc-section">' +
      '  <div class="sc-section-title">🌐 Dil / Language / Язык</div>' +
      '  <div class="sc-seg" id="sc-set-lang">' +
      '    <button type="button" data-val="tr"' + (getLang() === "tr" ? ' class="active"' : "") + '>🇹🇷 Türkçe</button>' +
      '    <button type="button" data-val="en"' + (getLang() === "en" ? ' class="active"' : "") + '>🇬🇧 English</button>' +
      '    <button type="button" data-val="ru"' + (getLang() === "ru" ? ' class="active"' : "") + '>🇷🇺 Русский</button>' +
      '  </div>' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Spoticore Görünüm & Mağaza Butonu</div>' +
      '  <div class="sc-row-sub">Açılış Modu</div>' +
      '  <div class="sc-seg" id="sc-set-mode">' +
      '    <button type="button" data-val="page"' + (st.mode === "page" ? ' class="active"' : "") + '>Spotify İçi Sekme</button>' +
      '    <button type="button" data-val="drawer"' + (st.mode === "drawer" ? ' class="active"' : "") + '>Yan Panel</button>' +
      '    <button type="button" data-val="modal"' + (st.mode === "modal" ? ' class="active"' : "") + '>Orta Pencere</button>' +
      '  </div>' +
      '  <div class="sc-row-sub">Üst Çubuk Mağaza İkonu</div>' +
      '  <div class="sc-seg" id="sc-set-trig">' +
      '    <button type="button" data-val="topbar"' + (st.triggerMode !== "shortcut" ? ' class="active"' : "") + '>Ana Sayfa Yanında</button>' +
      '    <button type="button" data-val="shortcut"' + (st.triggerMode === "shortcut" ? ' class="active"' : "") + '>Sadece Alt+M</button>' +
      '  </div>' +
      makeSliderHtml("sc-set-opacity", "Yan Panel Opaklığı", 0.65, 1.0, 0.02, st.opacity, "") +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Klavye Kısayolları</div>' +
      '  <div class="sc-row"><span class="sc-row-title">Spoticore Stüdyo</span><span class="sc-kbd">Alt + M</span></div>' +
      '  <div class="sc-row"><span class="sc-row-title">Hızlı Komut Paleti</span><span class="sc-kbd">Alt + K</span></div>' +
      '  <div class="sc-row"><span class="sc-row-title">Sinema / Zen Modu</span><span class="sc-kbd">Alt + Z</span></div>' +
      '  <div class="sc-row"><span class="sc-row-title">Görsel Öğe Seçici</span><span class="sc-kbd">Alt + I</span></div>' +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Sistem Tanılama (Canlı)</div>' +
      diag.map(function (d) {
        return '<div class="sc-row"><span class="sc-row-title">' + d[0] + '</span><span style="font-size:12px;color:' + (d[1] ? "#4ade80" : "#facc15") + '">' + (d[1] ? "● Bağlı" : "○ Bekleniyor / Kısıtlı") + "</span></div>";
      }).join("") +
      '</div>' +

      '<div class="sc-section">' +
      '  <div class="sc-section-title">Sıfırlama</div>' +
      '  <div class="sc-btn-group">' +
      '    <button type="button" class="sc-btn" id="sc-reset-theme">🎨 Sadece Temayı Sıfırla</button>' +
      '    <button type="button" class="sc-btn sc-btn-danger" id="sc-factory-reset">⚠️ Tüm Spoticore Ayarlarını Sıfırla</button>' +
      '  </div>' +
      '</div>';

    container.querySelectorAll("#sc-set-lang button").forEach(function (b) {
      b.onclick = function () {
        setLanguage(b.getAttribute("data-val"));
      };
    });

    container.querySelectorAll("#sc-set-mode button").forEach(function (b) {
      b.onclick = function () {
        state.studio.mode = b.getAttribute("data-val");
        saveState();
        syncStudioClasses();
        renderSettingsTab(container);
      };
    });

    container.querySelectorAll("#sc-set-trig button").forEach(function (b) {
      b.onclick = function () {
        state.studio.triggerMode = b.getAttribute("data-val");
        saveState();
        applyThemeAndLayout();
        renderSettingsTab(container);
      };
    });

    var opS = document.getElementById("sc-set-opacity");
    opS.oninput = function () {
      state.studio.opacity = parseFloat(opS.value);
      document.getElementById("sc-set-opacity-val").textContent = opS.value;
      applyThemeAndLayout();
    };
    opS.onchange = saveState;

    document.getElementById("sc-reset-theme").onclick = function () {
      applyPreset("original");
    };
    document.getElementById("sc-factory-reset").onclick = function () {
      if (!window.confirm("Tüm Spoticore ayarların, profillerin ve özel eklentilerin sıfırlansın mı?")) return;
      state = createDefaultState();
      saveWallpaperToDB("", function () {});
      saveState();
      applyThemeAndLayout();
      syncCustomPlugins();
      renderTabs();
      renderStudioContent();
      showToast("🔄 Spoticore varsayılan ayarlara sıfırlandı");
    };
    applyI18nToNode(container);
  }

  /* ========================================================================
     12. KEYBOARD SHORTCUTS & BOOTSTRAP
     ======================================================================== */

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (pickerActive) { stopElementPicker(); return; }
      if (cmdOpen) { toggleCommandPalette(false); return; }
      var lb = document.getElementById("sc-lightbox-overlay");
      if (lb && lb.classList.contains("open")) { lb.classList.remove("open"); return; }
      if (cinemaOpen) { toggleCinemaMode(false); return; }
      if (studioOpen) { closeStudio(); return; }
    }
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      var k = e.key.toLowerCase();
      if (k === "m") { e.preventDefault(); toggleStudio(); }
      else if (k === "k") { e.preventDefault(); toggleCommandPalette(); }
      else if (k === "z") { e.preventDefault(); if (state.plugins.cinema.enabled) toggleCinemaMode(); }
      else if (k === "i") { e.preventDefault(); if (pickerActive) stopElementPicker(); else startElementPicker(); }
    }
  });

  function boot() {
    loadWallpaperFromDB(function () {
      applyThemeAndLayout();
      syncCustomPlugins();
      pollSpotifyState();
      pingPythonBridge(true);
    });

    // Flush queued local plugins
    if (Array.isArray(window.__SPOTICORE_LOCAL_QUEUE__)) {
      window.__SPOTICORE_LOCAL_QUEUE__.forEach(function (fn) {
        try { fn(SpoticoreAPI); } catch (e) { console.error(e); }
      });
      window.__SPOTICORE_LOCAL_QUEUE__ = [];
    }

    // Resilient MutationObserver for Spotify's React re-renders
    var domTimer = null;
    var observer = new MutationObserver(function () {
      if (domTimer) return;
      domTimer = setTimeout(function () {
        domTimer = null;
        syncTopbarElements();
        syncEqualizerWidget();
        pollSpotifyState();
      }, 280);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Clock & heartbeat
    setInterval(function () {
      updatePersonalPillClock();
      pollSpotifyState();
      positionStoreButton();
    }, 1000);

    setTimeout(positionStoreButton, 400);
    setTimeout(positionStoreButton, 1200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
