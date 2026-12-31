#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Spoticore Python Manager & Community Bridge (v1.1.0)
- Zero external dependencies (Python 3.8+ standard library only)
- Patches official Windows Spotify Desktop xpui.spa with safe automatic backup
- Bundles Spoticore in-Spotify Studio, local plugins/, and community/registry.json
- Runs an optional local HTTP Community Bridge (127.0.0.1:47891) so Spotify's
  in-app Community tab can fetch live GitHub/JSON feeds, publish creations,
  and install community plugins directly into plugins/.
"""

import argparse
import ctypes
import http.server
import json
import os
import re
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
import webbrowser
import zipfile
from datetime import datetime
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
CORE_CSS = BASE_DIR / "src" / "core" / "spoticore.css"
CORE_JS = BASE_DIR / "src" / "core" / "spoticore.js"
PLUGINS_DIR = BASE_DIR / "plugins"
COMMUNITY_DIR = BASE_DIR / "community"
REGISTRY_JSON = COMMUNITY_DIR / "registry.json"
REGISTRY_JS = COMMUNITY_DIR / "registry.js"
SOURCES_JSON = COMMUNITY_DIR / "sources.json"
PREVIEW_HTML = BASE_DIR / "preview.html"

MARKER_START = "<!-- SPOTICORE_INJECTED:START -->"
MARKER_END = "<!-- SPOTICORE_INJECTED:END -->"
LEGACY_MARKER_START = "<!-- SPOTCRAFT_INJECTED:START -->"
LEGACY_MARKER_END = "<!-- SPOTCRAFT_INJECTED:END -->"
DEFAULT_BRIDGE_PORT = 47891


# ============================================================================
# 1. SPOTIFY DETECTION & SAFE XPUI.SPA PATCHER
# ============================================================================

def detect_default_spa() -> Path:
    appdata = os.environ.get("APPDATA", "")
    if appdata:
        classic = Path(appdata) / "Spotify" / "Apps" / "xpui.spa"
        if classic.exists():
            return classic
    local = os.environ.get("LOCALAPPDATA", "")
    if local:
        alt = Path(local) / "Spotify" / "Apps" / "xpui.spa"
        if alt.exists():
            return alt
    return Path(appdata) / "Spotify" / "Apps" / "xpui.spa" if appdata else Path("xpui.spa")


def is_store_spotify_installed() -> bool:
    local = os.environ.get("LOCALAPPDATA", "")
    if not local:
        return False
    pkgs = Path(local) / "Packages"
    if not pkgs.exists():
        return False
    try:
        return any(p.name.startswith("SpotifyAB.SpotifyMusic") for p in pkgs.iterdir())
    except OSError:
        return False


def list_local_plugins(ext: str):
    if not PLUGINS_DIR.exists():
        return []
    return sorted(
        [p for p in PLUGINS_DIR.iterdir() if p.is_file() and p.suffix.lower() == ext.lower()],
        key=lambda p: p.name.lower(),
    )


def load_registry() -> dict:
    if not REGISTRY_JSON.exists():
        return {"registryName": "Spoticore Topluluk Merkezi", "version": "1.0.0", "items": []}
    with REGISTRY_JSON.open("r", encoding="utf-8") as f:
        return json.load(f)


def save_registry(data: dict) -> None:
    COMMUNITY_DIR.mkdir(parents=True, exist_ok=True)
    with REGISTRY_JSON.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    sync_registry_js()


def load_sources() -> list:
    if not SOURCES_JSON.exists():
        return []
    try:
        with SOURCES_JSON.open("r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except Exception:
        return []


def save_sources(sources: list) -> None:
    COMMUNITY_DIR.mkdir(parents=True, exist_ok=True)
    with SOURCES_JSON.open("w", encoding="utf-8") as f:
        json.dump(sources, f, ensure_ascii=False, indent=2)


def build_community_js() -> str:
    reg = load_registry()
    return (
        "/* Spoticore Bundled Community Catalog (Auto-generated from community/registry.json) */\n"
        "window.__SPOTICORE_COMMUNITY__ = "
        + json.dumps(reg, ensure_ascii=False)
        + ";\n"
    )


def sync_registry_js() -> Path:
    COMMUNITY_DIR.mkdir(parents=True, exist_ok=True)
    REGISTRY_JS.write_text(build_community_js(), encoding="utf-8")
    return REGISTRY_JS


def build_user_plugins_js() -> str:
    parts = ["/* Spoticore Bundled Local User Plugins (JS) */"]
    for p in list_local_plugins(".js"):
        safe_name = p.name.replace("'", "")
        code = p.read_text(encoding="utf-8")
        parts.append(f"/* --- {p.name} --- */\ntry {{\n{code}\n}} catch (err) {{ console.error('[Spoticore Plugin Error: {safe_name}]', err); }}")
    return "\n".join(parts) + "\n"


def build_user_plugins_css() -> str:
    parts = ["/* Spoticore Bundled Local User Plugins (CSS) */"]
    for p in list_local_plugins(".css"):
        parts.append(f"/* --- {p.name} --- */\n" + p.read_text(encoding="utf-8"))
    return "\n".join(parts) + "\n"


def is_spa_patched(spa_path: Path) -> bool:
    with zipfile.ZipFile(spa_path, "r") as zf:
        if "index.html" not in zf.namelist():
            return False
        html = zf.read("index.html").decode("utf-8", errors="replace")
        return (MARKER_START in html) or (LEGACY_MARKER_START in html)


def strip_existing_markers(html: str) -> str:
    for ms, me in ((MARKER_START, MARKER_END), (LEGACY_MARKER_START, LEGACY_MARKER_END)):
        pattern = re.escape(ms) + r".*?" + re.escape(me)
        html = re.sub(pattern, "", html, flags=re.DOTALL)
    return html


def inspect_spa(spa_path: Path) -> dict:
    bak_path = Path(str(spa_path) + ".spoticore.bak")
    exists = spa_path.exists()
    bak_exists = bak_path.exists()
    patched = False
    store_detected = (not exists) and is_store_spotify_installed()
    plugins_count = len(list_local_plugins(".js")) + len(list_local_plugins(".css"))
    comm_count = len(load_registry().get("items", []))

    if not exists:
        if store_detected:
            summary = "Microsoft Store Spotify algılandı (salt-okunur). Klasik spotify.com Windows kurulumu gerekir."
        else:
            summary = "Spotify (xpui.spa) bulunamadı. Gözat ile seçebilir veya önce Spotify'ı kurabilirsin."
    else:
        try:
            patched = is_spa_patched(spa_path)
            if patched:
                summary = "Spoticore Spotify içinde kurulu ve aktif."
            elif bak_exists:
                summary = "Spotify güncellenmiş — tek tıkla Spoticore'ı yeniden uygula (ayarların korundu)."
            else:
                summary = "Klasik Spotify bulundu — Python ile kuruluma hazır."
        except Exception as exc:
            summary = f"xpui.spa okunamadı: {exc}"

    return {
        "spa_path": str(spa_path),
        "backup_path": str(bak_path),
        "exists": exists,
        "patched": patched,
        "backup_exists": bak_exists,
        "store_detected": store_detected,
        "plugins_count": plugins_count,
        "community_count": comm_count,
        "summary": summary,
    }


def install_spoticore(spa_path: Path, log=print) -> None:
    if not spa_path.exists():
        raise FileNotFoundError(f"xpui.spa bulunamadı: {spa_path}")
    if not CORE_CSS.exists() or not CORE_JS.exists():
        raise FileNotFoundError("src/core/spoticore.css veya spoticore.js eksik!")

    bak_path = Path(str(spa_path) + ".spoticore.bak")
    legacy_bak = Path(str(spa_path) + ".spotcraft.bak")
    tmp_path = Path(str(spa_path) + ".spoticore.tmp")

    if (not bak_path.exists()) and legacy_bak.exists():
        log(f"Önceki yedek Spoticore yedeğine aktarılıyor -> {bak_path.name}")
        shutil.copy2(legacy_bak, bak_path)

    currently_patched = is_spa_patched(spa_path)
    if not currently_patched:
        log(f"Orijinal xpui.spa yedekleniyor -> {bak_path.name}")
        shutil.copy2(spa_path, bak_path)
    elif bak_path.exists():
        log("Mevcut temiz yedek kullanılıyor (güncelleme / eklenti eşitleme modu).")
    else:
        log("Uyarı: Yedek bulunamadı, mevcut paket temizlenerek güncelleniyor.")

    source_zip = bak_path if bak_path.exists() else spa_path

    # Refresh preview's community/registry.js too
    sync_registry_js()

    core_css = CORE_CSS.read_text(encoding="utf-8")
    core_js = CORE_JS.read_text(encoding="utf-8")
    comm_js = build_community_js()
    user_css = build_user_plugins_css()
    user_js = build_user_plugins_js()

    injected_names = {
        "index.html",
        "spoticore.css",
        "spoticore.js",
        "spoticore-community.js",
        "spoticore-user-plugins.css",
        "spoticore-user-plugins.js",
        "spotcraft.css",
        "spotcraft.js",
        "spotcraft-community.js",
        "spotcraft-user-plugins.css",
        "spotcraft-user-plugins.js",
    }

    js_count = len(list_local_plugins(".js"))
    css_count = len(list_local_plugins(".css"))
    comm_count = len(load_registry().get("items", []))
    log(f"Python ile paketleniyor: çekirdek + {js_count + css_count} yerel eklenti + {comm_count} topluluk öğesi...")

    try:
        with zipfile.ZipFile(source_zip, "r") as zin, zipfile.ZipFile(
            tmp_path, "w", compression=zipfile.ZIP_DEFLATED
        ) as zout:
            if "index.html" not in zin.namelist():
                raise ValueError("xpui.spa içinde index.html bulunamadı.")

            for item in zin.infolist():
                if item.filename in injected_names:
                    continue
                zout.writestr(item, zin.read(item.filename))

            html = zin.read("index.html").decode("utf-8")
            html = strip_existing_markers(html)

            head_inject = (
                MARKER_START
                + '<link rel="stylesheet" href="spoticore.css">'
                + '<link rel="stylesheet" href="spoticore-user-plugins.css">'
                + MARKER_END
            )
            body_inject = (
                MARKER_START
                + '<script defer src="spoticore-community.js"></script>'
                + '<script defer src="spoticore.js"></script>'
                + '<script defer src="spoticore-user-plugins.js"></script>'
                + MARKER_END
            )

            m_head = re.search(r"</head>", html, flags=re.IGNORECASE)
            html = html[: m_head.start()] + head_inject + html[m_head.start() :] if m_head else head_inject + html

            m_body = re.search(r"</body>", html, flags=re.IGNORECASE)
            html = html[: m_body.start()] + body_inject + html[m_body.start() :] if m_body else html + body_inject

            zout.writestr("index.html", html.encode("utf-8"))
            zout.writestr("spoticore.css", core_css.encode("utf-8"))
            zout.writestr("spoticore.js", core_js.encode("utf-8"))
            zout.writestr("spoticore-community.js", comm_js.encode("utf-8"))
            zout.writestr("spoticore-user-plugins.css", user_css.encode("utf-8"))
            zout.writestr("spoticore-user-plugins.js", user_js.encode("utf-8"))

        log("Paket bütünlüğü doğrulanıyor...")
        with zipfile.ZipFile(tmp_path, "r") as zverify:
            names = set(zverify.namelist())
            for req in ("index.html", "spoticore.js", "spoticore.css", "spoticore-community.js"):
                if req not in names:
                    raise ValueError(f"Doğrulama hatası: {req} eksik.")

        shutil.copy2(tmp_path, spa_path)
        tmp_path.unlink(missing_ok=True)
        log("Tamamlandı! Spoticore Python ile Spotify içine kuruldu.")
    except Exception:
        tmp_path.unlink(missing_ok=True)
        raise


def restore_spoticore(spa_path: Path, log=print) -> None:
    bak_path = Path(str(spa_path) + ".spoticore.bak")
    if not bak_path.exists():
        raise FileNotFoundError(f"Yedek bulunamadı: {bak_path}")
    log("Yedek doğrulanıyor...")
    with zipfile.ZipFile(bak_path, "r") as zf:
        if "index.html" not in zf.namelist():
            raise ValueError("Yedek dosyası geçersiz görünüyor.")
    shutil.copy2(bak_path, spa_path)
    log("Orijinal Spotify (xpui.spa) başarıyla geri yüklendi.")


def close_spotify(log=print) -> None:
    if os.name != "nt":
        return
    log("Açık Spotify kapatılıyor...")
    subprocess.run(["taskkill", "/F", "/IM", "Spotify.exe"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.9)


def launch_spotify(spa_path: Path, log=print) -> None:
    if os.name != "nt":
        return
    exe = spa_path.parent.parent / "Spotify.exe"
    if exe.exists():
        log(f"Spotify yeniden başlatılıyor: {exe}")
        subprocess.Popen([str(exe)], close_fds=True)


def restart_spotify(spa_path: Path, log=print) -> None:
    close_spotify(log=log)
    launch_spotify(spa_path, log=log)


# ============================================================================
# 1.5 WINDOWS NATIVE WINDOW TRANSPARENCY & DWM ACRYLIC / MICA (ctypes)
# ============================================================================

def apply_windows_spotify_effect(opacity_pct: int = 100, backdrop: str = "default") -> dict:
    """Applies real Windows window transparency (45%-100%) and Win11 DWM Acrylic/Mica to Spotify.exe."""
    if os.name != "nt":
        return {"ok": False, "error": "Yalnızca Windows üzerinde desteklenir."}

    opacity_pct = max(45, min(100, int(opacity_pct)))
    alpha = int(round(opacity_pct * 255 / 100.0))

    user32 = ctypes.windll.user32
    kernel32 = ctypes.windll.kernel32
    dwmapi = ctypes.windll.dwmapi

    # Explicit 64-bit safe Win32 signatures
    kernel32.OpenProcess.argtypes = [ctypes.c_uint, ctypes.c_bool, ctypes.c_uint]
    kernel32.OpenProcess.restype = ctypes.c_void_p
    kernel32.QueryFullProcessImageNameW.argtypes = [ctypes.c_void_p, ctypes.c_uint, ctypes.c_wchar_p, ctypes.POINTER(ctypes.c_uint)]
    kernel32.QueryFullProcessImageNameW.restype = ctypes.c_bool
    kernel32.CloseHandle.argtypes = [ctypes.c_void_p]
    kernel32.CloseHandle.restype = ctypes.c_bool

    user32.IsWindowVisible.argtypes = [ctypes.c_void_p]
    user32.IsWindowVisible.restype = ctypes.c_bool
    user32.GetWindowThreadProcessId.argtypes = [ctypes.c_void_p, ctypes.POINTER(ctypes.c_ulong)]
    user32.GetWindowThreadProcessId.restype = ctypes.c_uint
    user32.GetWindowLongW.argtypes = [ctypes.c_void_p, ctypes.c_int]
    user32.GetWindowLongW.restype = ctypes.c_long
    user32.SetWindowLongW.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_long]
    user32.SetWindowLongW.restype = ctypes.c_long
    user32.SetLayeredWindowAttributes.argtypes = [ctypes.c_void_p, ctypes.c_uint, ctypes.c_ubyte, ctypes.c_uint]
    user32.SetLayeredWindowAttributes.restype = ctypes.c_bool

    GWL_EXSTYLE = -20
    WS_EX_LAYERED = 0x00080000
    LWA_ALPHA = 0x00000002
    PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
    DWMWA_USE_IMMERSIVE_DARK_MODE = 20
    DWMWA_SYSTEMBACKDROP_TYPE = 38

    backdrop_map = {"default": 0, "mica": 2, "acrylic": 3}
    dwm_val = ctypes.c_int(backdrop_map.get(str(backdrop).lower(), 0))
    dark_val = ctypes.c_int(1)

    matched_hwnds = []
    EnumWindowsProc = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_void_p, ctypes.c_void_p)

    def get_proc_exe(pid: int) -> str:
        hproc = kernel32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid)
        if not hproc:
            return ""
        try:
            buf = ctypes.create_unicode_buffer(512)
            size = ctypes.c_uint(512)
            if kernel32.QueryFullProcessImageNameW(hproc, 0, buf, ctypes.byref(size)):
                return buf.value
            return ""
        finally:
            kernel32.CloseHandle(hproc)

    def callback(hwnd, _lparam):
        if not user32.IsWindowVisible(hwnd):
            return True
        pid = ctypes.c_ulong(0)
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        if pid.value:
            exe = get_proc_exe(pid.value).lower()
            if exe.endswith("\\spotify.exe"):
                matched_hwnds.append(hwnd)
        return True

    user32.EnumWindows(EnumWindowsProc(callback), 0)

    if not matched_hwnds:
        return {"ok": False, "error": "Açık Spotify masaüstü penceresi bulunamadı."}

    for hwnd in matched_hwnds:
        ex_style = user32.GetWindowLongW(hwnd, GWL_EXSTYLE)
        if opacity_pct < 100:
            user32.SetWindowLongW(hwnd, GWL_EXSTYLE, ex_style | WS_EX_LAYERED)
            user32.SetLayeredWindowAttributes(hwnd, 0, alpha, LWA_ALPHA)
        else:
            if ex_style & WS_EX_LAYERED:
                user32.SetLayeredWindowAttributes(hwnd, 0, 255, LWA_ALPHA)
                user32.SetWindowLongW(hwnd, GWL_EXSTYLE, ex_style & ~WS_EX_LAYERED)

        # Apply Windows 11 DWM Acrylic / Mica backdrop attribute (safely ignored on Win10)
        try:
            dwmapi.DwmSetWindowAttribute(
                ctypes.c_void_p(hwnd),
                ctypes.c_uint(DWMWA_USE_IMMERSIVE_DARK_MODE),
                ctypes.byref(dark_val),
                ctypes.sizeof(dark_val),
            )
            dwmapi.DwmSetWindowAttribute(
                ctypes.c_void_p(hwnd),
                ctypes.c_uint(DWMWA_SYSTEMBACKDROP_TYPE),
                ctypes.byref(dwm_val),
                ctypes.sizeof(dwm_val),
            )
        except Exception:
            pass

    return {"ok": True, "windows": len(matched_hwnds), "opacity": opacity_pct, "backdrop": backdrop}


# ============================================================================
# 2. PYTHON COMMUNITY BRIDGE SERVER (127.0.0.1:47891)
# ============================================================================

def fetch_remote_json(url: str, timeout: int = 8) -> dict:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Spoticore-Python-Bridge/1.1"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode("utf-8", errors="replace")
        return json.loads(raw)


def gather_merged_community() -> dict:
    reg = load_registry()
    items_by_id = {}
    order = []
    for item in reg.get("items", []):
        if isinstance(item, dict) and item.get("id"):
            items_by_id[item["id"]] = item
            order.append(item["id"])

    for src_url in load_sources():
        try:
            data = fetch_remote_json(src_url)
            remote_items = data if isinstance(data, list) else data.get("items", [])
            for item in remote_items:
                if isinstance(item, dict) and item.get("id"):
                    if item["id"] not in items_by_id:
                        order.append(item["id"])
                    item["_remoteSource"] = src_url
                    items_by_id[item["id"]] = item
        except Exception:
            pass

    return {
        "ok": True,
        "registryName": reg.get("registryName", "Spoticore Topluluk"),
        "sources": load_sources(),
        "items": [items_by_id[i] for i in order],
    }


def save_community_plugin_to_disk(item: dict) -> str:
    PLUGINS_DIR.mkdir(parents=True, exist_ok=True)
    slug = re.sub(r"[^a-z0-9]+", "-", str(item.get("name", "eklenti")).lower()).strip("-") or "eklenti"
    filename = f"comm-{slug}.js"
    target = PLUGINS_DIR / filename
    payload = item.get("payload") or {}
    css_code = payload.get("css", "")
    js_code = payload.get("js", "")
    plugin_id = str(item.get("id", f"comm-{int(time.time())}"))

    content = (
        f"/** Spoticore Topluluk Eklentisi: {item.get('name', slug)} ({item.get('author', '@topluluk')}) */\n"
        "(function () {\n"
        "  function register(SC) {\n"
        "    SC.registerLocalPlugin({\n"
        f"      id: {json.dumps(plugin_id)},\n"
        f"      name: {json.dumps(item.get('name', slug))},\n"
        f"      description: {json.dumps(item.get('description', ''))},\n"
        "      defaultEnabled: true,\n"
        "      onEnable: function (Spoticore) {\n"
        + (f"        Spoticore.injectCSS({json.dumps(plugin_id)}, {json.dumps(css_code)});\n" if css_code else "")
        + "        this._cleanup = (function (Spoticore) {\n"
        + js_code
        + "\n        })(Spoticore);\n"
        "      },\n"
        "      onDisable: function (Spoticore) {\n"
        f"        Spoticore.removeCSS({json.dumps(plugin_id)});\n"
        "        if (typeof this._cleanup === 'function') this._cleanup();\n"
        "      }\n"
        "    });\n"
        "  }\n"
        "  if (window.Spoticore && window.Spoticore.ready) register(window.Spoticore);\n"
        "  else { window.__SPOTICORE_LOCAL_QUEUE__ = window.__SPOTICORE_LOCAL_QUEUE__ || []; window.__SPOTICORE_LOCAL_QUEUE__.push(register); }\n"
        "})();\n"
    )
    target.write_text(content, encoding="utf-8")
    return filename


class SpoticoreBridgeHandler(http.server.BaseHTTPRequestHandler):
    log_callback = None

    def log_message(self, fmt, *args):
        if callable(self.log_callback):
            self.log_callback("[Köprü] " + (fmt % args))

    def _send_json(self, code: int, obj: dict):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/ping":
            return self._send_json(200, {"ok": True, "engine": "Spoticore Python Bridge", "version": "1.1.0"})

        if parsed.path == "/api/community":
            return self._send_json(200, gather_merged_community())

        if parsed.path == "/api/fetch-feed":
            qs = urllib.parse.parse_qs(parsed.query)
            url = (qs.get("url") or [""])[0]
            if not url.startswith(("http://", "https://")):
                return self._send_json(400, {"ok": False, "error": "Geçersiz URL"})
            try:
                data = fetch_remote_json(url)
                return self._send_json(200, data if isinstance(data, dict) else {"items": data})
            except Exception as exc:
                return self._send_json(502, {"ok": False, "error": str(exc)})

        if parsed.path == "/api/plugins":
            files = [p.name for p in list_local_plugins(".js") + list_local_plugins(".css")]
            return self._send_json(200, {"ok": True, "plugins": files})

        return self._send_json(404, {"ok": False, "error": "Not found"})

    def do_POST(self):
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length).decode("utf-8", errors="replace") if length > 0 else "{}"
        try:
            body = json.loads(raw)
        except Exception:
            return self._send_json(400, {"ok": False, "error": "Geçersiz JSON"})

        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/api/community/publish":
            if not isinstance(body, dict) or not body.get("name"):
                return self._send_json(400, {"ok": False, "error": "Eksik tasarım verisi"})
            reg = load_registry()
            items = reg.get("items", [])
            items = [x for x in items if x.get("id") != body.get("id")]
            items.insert(0, body)
            reg["items"] = items
            reg["updatedAt"] = datetime.now().strftime("%Y-%m-%d")
            save_registry(reg)
            return self._send_json(200, {"ok": True, "count": len(items)})

        if parsed.path == "/api/plugins/install":
            try:
                fname = save_community_plugin_to_disk(body)
                return self._send_json(200, {"ok": True, "file": fname})
            except Exception as exc:
                return self._send_json(500, {"ok": False, "error": str(exc)})

        if parsed.path == "/api/community/add-source":
            url = str(body.get("url", "")).strip()
            if not url.startswith(("http://", "https://")):
                return self._send_json(400, {"ok": False, "error": "Geçersiz URL"})
            sources = load_sources()
            if url not in sources:
                sources.append(url)
                save_sources(sources)
            return self._send_json(200, {"ok": True, "sources": sources})

        if parsed.path == "/api/window/effect":
            opacity = body.get("opacity", 100)
            backdrop = body.get("backdrop", "default")
            res = apply_windows_spotify_effect(opacity_pct=opacity, backdrop=backdrop)
            return self._send_json(200 if res.get("ok") else 404, res)

        return self._send_json(404, {"ok": False, "error": "Not found"})


class ReusableTCPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def start_bridge_server(port: int = DEFAULT_BRIDGE_PORT, log_cb=None):
    SpoticoreBridgeHandler.log_callback = log_cb
    server = ReusableTCPServer(("127.0.0.1", port), SpoticoreBridgeHandler)
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server


# ============================================================================
# 3. PYTHON DARK TKINTER GUI
# ============================================================================

def launch_gui():
    import tkinter as tk
    from tkinter import filedialog, messagebox, simpledialog

    root = tk.Tk()
    root.title("Spoticore Python — Spotify İçi Tema, Eklenti & Topluluk Yöneticisi")
    root.geometry("740x610")
    root.minsize(680, 560)
    root.configure(bg="#0d111a")

    bg = "#0d111a"
    surface = "#161c2a"
    fg = "#f1f5f9"
    muted = "#94a3b8"
    accent = "#22c55e"
    cyan = "#38bdf8"

    bridge_state = {"server": None}

    def log(msg: str):
        ts = datetime.now().strftime("%H:%M:%S")

        def _append():
            txt_log.configure(state="normal")
            txt_log.insert("end", f"[{ts}] {msg}\n")
            txt_log.see("end")
            txt_log.configure(state="disabled")

        root.after(0, _append)

    # Header
    hdr = tk.Frame(root, bg="#111622", padx=18, pady=12)
    hdr.pack(fill="x")
    tk.Label(hdr, text="🐍 Spoticore Python — Kurulum & Topluluk Merkezi", font=("Segoe UI", 14, "bold"), bg="#111622", fg=accent).pack(anchor="w")
    tk.Label(hdr, text="Spotify içi Stüdyo + Eklentiler + Topluluk kataloğu tek panelde (Crack içermez, %100 geri alınabilir)", font=("Segoe UI", 9), bg="#111622", fg=muted).pack(anchor="w", pady=(2, 0))

    body = tk.Frame(root, bg=bg, padx=18, pady=12)
    body.pack(fill="both", expand=True)

    # Path selector
    tk.Label(body, text="Spotify Arayüz Paketi (xpui.spa):", bg=bg, fg=muted, font=("Segoe UI", 9)).pack(anchor="w")
    row_path = tk.Frame(body, bg=bg)
    row_path.pack(fill="x", pady=(4, 10))

    var_spa = tk.StringVar(value=str(detect_default_spa()))
    ent_spa = tk.Entry(row_path, textvariable=var_spa, bg=surface, fg=fg, insertbackground=fg, relief="flat", font=("Consolas", 9))
    ent_spa.pack(side="left", fill="x", expand=True, ipady=6, padx=(0, 8))

    def browse_spa():
        chosen = filedialog.askopenfilename(title="xpui.spa seç", filetypes=[("Spotify SPA", "xpui.spa"), ("Tüm Dosyalar", "*.*")])
        if chosen:
            var_spa.set(chosen)
            refresh_status()

    tk.Button(row_path, text="Gözat...", command=browse_spa, bg=surface, fg=fg, relief="flat", padx=12, pady=5, cursor="hand2").pack(side="right")

    # Status card
    card = tk.Frame(body, bg=surface, padx=14, pady=12)
    card.pack(fill="x", pady=(0, 10))
    lbl_status = tk.Label(card, text="", bg=surface, fg=fg, font=("Segoe UI", 10, "bold"), anchor="w", justify="left")
    lbl_status.pack(fill="x")
    lbl_meta = tk.Label(card, text="", bg=surface, fg=muted, font=("Segoe UI", 9), anchor="w")
    lbl_meta.pack(fill="x", pady=(4, 0))

    var_restart = tk.BooleanVar(value=True)
    tk.Checkbutton(
        body,
        text="Kurulum / geri yükleme sonrası Spotify'ı otomatik yeniden başlat",
        variable=var_restart,
        bg=bg,
        fg=fg,
        selectcolor=surface,
        activebackground=bg,
        activeforeground=fg,
    ).pack(anchor="w", pady=(0, 10))

    # Action Buttons Row 1
    row1 = tk.Frame(body, bg=bg)
    row1.pack(fill="x", pady=(0, 8))

    def on_install():
        spa = Path(var_spa.get().strip())
        try:
            if var_restart.get():
                close_spotify(log=log)
            install_spoticore(spa, log=log)
            if var_restart.get():
                launch_spotify(spa, log=log)
            refresh_status()
            messagebox.showinfo("Spoticore", "Spoticore Python ile Spotify içine kuruldu!\n\nSpotify içinde Alt+M veya üst çubuktaki '✦ Spoticore' butonu ile açabilirsin.")
        except Exception as exc:
            log(f"HATA: {exc}")
            messagebox.showerror("Spoticore Hata", str(exc))

    def on_restore():
        spa = Path(var_spa.get().strip())
        try:
            if var_restart.get():
                close_spotify(log=log)
            restore_spoticore(spa, log=log)
            if var_restart.get():
                launch_spotify(spa, log=log)
            refresh_status()
            messagebox.showinfo("Spoticore", "Orijinal Spotify geri yüklendi.")
        except Exception as exc:
            log(f"HATA: {exc}")
            messagebox.showerror("Spoticore Hata", str(exc))

    btn_install = tk.Button(row1, text="✦ Python ile Spotify'a Kur / Eklentileri Eşitle", command=on_install, bg=accent, fg="#04150a", font=("Segoe UI", 10, "bold"), relief="flat", pady=9, cursor="hand2")
    btn_install.pack(side="left", fill="x", expand=True, padx=(0, 8))

    btn_restore = tk.Button(row1, text="↺ Orijinale Dön", command=on_restore, bg="#3a1d24", fg="#fca5a5", font=("Segoe UI", 9, "bold"), relief="flat", padx=16, pady=9, cursor="hand2")
    btn_restore.pack(side="right")

    # Action Buttons Row 2 (Community Bridge & Sources)
    row2 = tk.Frame(body, bg=bg)
    row2.pack(fill="x", pady=(0, 8))

    def toggle_bridge():
        if bridge_state["server"] is None:
            try:
                srv = start_bridge_server(DEFAULT_BRIDGE_PORT, log_cb=log)
                bridge_state["server"] = srv
                btn_bridge.configure(text=f"🟢 Topluluk Köprüsü Açık (:{DEFAULT_BRIDGE_PORT}) — Durdur", bg="#14532d", fg="#bbf7d0")
                log(f"Python Topluluk Köprüsü başlatıldı: http://127.0.0.1:{DEFAULT_BRIDGE_PORT}")
                log("Artık Spotify > Spoticore > Topluluk sekmesi canlı kaynakları çekip diskteki eklentileri kurabilir!")
            except Exception as exc:
                log(f"Köprü başlatılamadı: {exc}")
        else:
            bridge_state["server"].shutdown()
            bridge_state["server"].server_close()
            bridge_state["server"] = None
            btn_bridge.configure(text="🌐 Python Topluluk Köprüsünü Başlat", bg="#1e293b", fg=cyan)
            log("Python Topluluk Köprüsü durduruldu.")

    btn_bridge = tk.Button(row2, text="🌐 Python Topluluk Köprüsünü Başlat", command=toggle_bridge, bg="#1e293b", fg=cyan, font=("Segoe UI", 9, "bold"), relief="flat", pady=7, cursor="hand2")
    btn_bridge.pack(side="left", fill="x", expand=True, padx=(0, 8))

    def add_remote_source():
        url = simpledialog.askstring("Topluluk Kaynağı Ekle", "GitHub Raw / JSON Topluluk URL'sini yapıştır:")
        if url and url.strip().startswith(("http://", "https://")):
            sources = load_sources()
            if url.strip() not in sources:
                sources.append(url.strip())
                save_sources(sources)
                log(f"Topluluk kaynağı eklendi: {url.strip()}")
                refresh_status()

    tk.Button(row2, text="🔗 Topluluk URL Ekle", command=add_remote_source, bg=surface, fg=fg, relief="flat", padx=12, pady=7, cursor="hand2").pack(side="right")

    # Action Buttons Row 3
    row3 = tk.Frame(body, bg=bg)
    row3.pack(fill="x", pady=(0, 10))

    def open_preview():
        sync_registry_js()
        if PREVIEW_HTML.exists():
            webbrowser.open(PREVIEW_HTML.as_uri())
            log("Tarayıcı canlı önizlemesi açıldı (preview.html)")

    def open_plugins():
        PLUGINS_DIR.mkdir(parents=True, exist_ok=True)
        if os.name == "nt":
            os.startfile(str(PLUGINS_DIR))
        else:
            webbrowser.open(PLUGINS_DIR.as_uri())

    tk.Button(row3, text="🌐 Tarayıcıda Canlı Önizle (Spotify'a Dokunmadan Dene)", command=open_preview, bg=surface, fg=fg, relief="flat", pady=7, cursor="hand2").pack(side="left", fill="x", expand=True, padx=(0, 8))
    tk.Button(row3, text="📁 plugins/ Klasörü", command=open_plugins, bg=surface, fg=fg, relief="flat", padx=14, pady=7, cursor="hand2").pack(side="right")

    # Log box
    tk.Label(body, text="İşlem Günlüğü:", bg=bg, fg=muted, font=("Segoe UI", 9)).pack(anchor="w")
    txt_log = tk.Text(body, height=10, bg="#090c13", fg="#86efac", relief="flat", font=("Consolas", 9), state="disabled")
    txt_log.pack(fill="both", expand=True, pady=(4, 0))

    def refresh_status():
        info = inspect_spa(Path(var_spa.get().strip()))
        icon = "● " if info["patched"] else ("◆ " if info["exists"] else "○ ")
        color = accent if info["patched"] else (cyan if info["exists"] else "#facc15")
        lbl_status.configure(text=icon + info["summary"], fg=color)
        lbl_meta.configure(
            text=f"Yerel eklentiler: {info['plugins_count']}   |   Topluluk öğeleri: {info['community_count']}   |   Uzak kaynak: {len(load_sources())}   |   Yedek: {'Var' if info['backup_exists'] else 'Yok'}"
        )

    var_spa.trace_add("write", lambda *_: refresh_status())
    refresh_status()
    log("Spoticore Python hazır. Önce önizleyebilir, Spotify'a kurabilir veya Topluluk Köprüsü'nü başlatabilirsin.")
    root.mainloop()


# ============================================================================
# 4. CLI ENTRYPOINT
# ============================================================================

def main():
    parser = argparse.ArgumentParser(description="Spoticore Python — Spotify İçi Tema, Eklenti & Topluluk Yöneticisi")
    parser.add_argument(
        "command",
        nargs="?",
        default="gui",
        choices=["gui", "install", "restore", "status", "server", "plugins", "community", "add-source", "preview", "window"],
        help="Çalıştırılacak komut (varsayılan: gui)",
    )
    parser.add_argument("--spa", help="Özel xpui.spa dosya yolu")
    parser.add_argument("--restart", action="store_true", help="İşlem sonrası Spotify'ı yeniden başlat")
    parser.add_argument("--port", type=int, default=DEFAULT_BRIDGE_PORT, help="Topluluk köprüsü portu (varsayılan: 47891)")
    parser.add_argument("--url", help="add-source için uzak topluluk JSON URL'si")
    parser.add_argument("--opacity", type=int, default=92, help="window komutu için Spotify pencere saydamlığı (45-100)")
    parser.add_argument("--backdrop", default="acrylic", choices=["default", "acrylic", "mica"], help="window komutu için Windows 11 DWM efekti")
    args = parser.parse_args()

    spa_path = Path(args.spa) if args.spa else detect_default_spa()

    if args.command == "gui":
        try:
            launch_gui()
        except Exception as exc:
            print(f"GUI açılamadı ({exc}), durum gösteriliyor:")
            print(json.dumps(inspect_spa(spa_path), ensure_ascii=False, indent=2))
        return 0

    if args.command == "status":
        info = inspect_spa(spa_path)
        for k, v in info.items():
            print(f"{k.upper()}={v}")
        return 0

    if args.command == "install":
        if args.restart:
            close_spotify()
        install_spoticore(spa_path)
        if args.restart:
            launch_spotify(spa_path)
        return 0

    if args.command == "restore":
        if args.restart:
            close_spotify()
        restore_spoticore(spa_path)
        if args.restart:
            launch_spotify(spa_path)
        return 0

    if args.command == "plugins":
        files = list_local_plugins(".js") + list_local_plugins(".css")
        print(f"Yerel eklentiler ({len(files)}):")
        for f in files:
            print("  -", f.name)
        return 0

    if args.command == "community":
        data = gather_merged_community()
        print(f"Topluluk tasarımları ({len(data['items'])}):")
        for it in data["items"]:
            print(f"  [{it.get('type')}] {it.get('name')} ({it.get('author')}) ★{it.get('stars', 0)}")
        return 0

    if args.command == "add-source":
        if not args.url:
            print("Kullanım: python spoticore.py add-source --url https://.../registry.json")
            return 1
        sources = load_sources()
        if args.url not in sources:
            sources.append(args.url)
            save_sources(sources)
        print("Topluluk kaynağı eklendi:", args.url)
        return 0

    if args.command == "preview":
        sync_registry_js()
        webbrowser.open(PREVIEW_HTML.as_uri())
        print("Önizleme açıldı:", PREVIEW_HTML)
        return 0

    if args.command == "window":
        res = apply_windows_spotify_effect(opacity_pct=args.opacity, backdrop=args.backdrop)
        print(json.dumps(res, ensure_ascii=False))
        return 0 if res.get("ok") else 1

    if args.command == "server":
        print(f"🐍 Spoticore Python Topluluk Köprüsü çalışıyor: http://127.0.0.1:{args.port}")
        print("Spotify > Spoticore > Topluluk sekmesi otomatik bağlanacaktır. Durdurmak için Ctrl+C.")
        srv = start_bridge_server(args.port, log_cb=print)
        try:
            while True:
                time.sleep(1)
        except KeyboardInterrupt:
            srv.shutdown()
            print("\nKöprü durduruldu.")
        return 0

    return 0


if __name__ == "__main__":
    sys.exit(main())
