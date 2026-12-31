# ✦ Spoticore — In-Spotify Theme, Acrylic & Plugin Studio

![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11-0078D6?style=flat-square)
![Python](https://img.shields.io/badge/Python-3.8%2B%20(Zero%20Deps)-3776AB?style=flat-square)
![Languages](https://img.shields.io/badge/UI%20Languages-TR%20%7C%20EN%20%7C%20RU-22c55e?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-a855f7?style=flat-square)

**Spoticore** is an open-source, in-Spotify customization hub for Windows Desktop. It adds a native Spotify-styled **Store** icon right beside your Home button that opens directly **inside Spotify as a built-in tab** — letting you customize themes, **Windows Acrylic / Mica / Transparent** glass surfaces, wallpapers & animated GIFs, layouts, plugins, and browse community creations **without writing a single line of CSS** *(optional Live CSS & JS Plugin SDK included for power users)*.

> [!IMPORTANT]
> **Strictly Visual & UX Customization (No Crack / No Ad-Block):** Spoticore does **not** bypass ads, unlock Premium features, touch DRM, or download audio. It strictly customizes Spotify's UI, layout, and visual experience, automatically creates a verified backup (`xpui.spa.spoticore.bak`), and restores stock Spotify cleanly in one click.

---

## ✨ Features

- **🏪 Native In-Spotify Tab:** Seamless circular Store icon pinned beside Spotify's Home button — opens directly inside Spotify's main view with instant switching between full tab and side-drawer mode.
- **🪟 Windows Acrylic, Mica & Transparent Glass Studio:** One-click surface presets (*Windows Acrylic* with frosted noise grain, *Full Transparent*, *Frosted Glass*, *Windows Mica*, *Neon Glass*, *Solid*), independent per-region opacity sliders (Sidebars, Main View, Album Cards, Player Bar), blur/vibrancy/rim sliders, plus **real OS-level Windows window transparency & Win11 DWM Acrylic/Mica** via the Python Bridge.
- **🖼️ Rich Background Studio:** Drag-and-drop local images or animated **GIFs** (stored privately in IndexedDB), **Dynamic Playing Album Art** fullscreen wallpaper, 8 built-in animated backdrop presets, a visual 3-color gradient builder, and image URL support.
- **🌐 Built-in Community Hub:** Browse curated themes, plugins, layouts, and full bundles with search, category filters, **1-click Live Preview & Revert**, stars, portable **`SC1:...` Share Codes**, and live remote GitHub JSON registries.
- **🧩 Built-in Plugin Suite:**
  - Dynamic Cover Color Sync (*Chameleon*)
  - Spinning Vinyl & Ambient Glow
  - Fullscreen Cinema / Zen Mode (`Alt+Z`)
  - Live Equalizer Bars
  - HD Cover Lightbox & 1-Click Color Extractor
  - Spotlight Command Palette (`Alt+K`)
  - Visual Element Picker (`Alt+I` — click any Spotify element to hide it)
  - Personal Greeting, Live Clock & Pomodoro Timer
- **⚡ Custom Plugins & Live CSS:** Build your own CSS/JS plugins right inside Spotify or drop `.js`/`.css` files into `plugins/` to bundle automatically using the `window.Spoticore` SDK.
- **🌍 Multi-Language UI:** Instant live switching between **Türkçe (`TR`)**, **English (`EN`)**, and **Русский (`RU`)**.
- **👤 Personal Profiles & Portability:** Save multiple named profiles and export/import your entire setup as a single `.spoticore.json` file.

---

## 🚀 Quick Start

> **Requirement:** Classic Windows Spotify Desktop installer from [spotify.com/download](https://www.spotify.com/download). *(The Microsoft Store package is read-only and locked by Windows.)*

### 1. Try It Risk-Free in Your Browser
Open `preview.html` in any browser to test Spoticore's themes, Acrylic glass, plugins, and Community Hub before touching Spotify.

### 2. Install into Spotify via Python (Recommended — Zero `pip` Dependencies)
```powershell
# Launch the dark Python GUI manager:
py spoticore.py

# Or install & restart Spotify in one command:
py spoticore.py install --restart
```

### 3. Optional: Start the Python Community Bridge & Windows Transparency Engine
Keep this running to fetch remote GitHub community feeds without CORS limits, save published creations to disk, install community plugins to `plugins/`, and apply real Windows window transparency:
```powershell
py spoticore.py server
```

### 4. Restore Original Spotify Anytime
```powershell
py spoticore.py restore --restart
```

*(Prefer not to install Python? Run `Spoticore-Kurulum.exe` directly — standalone native Windows installer.)*

---

## ⚡ Writing Your Own Plugin (`plugins/`)

Drop any `.js` or `.css` file into `plugins/` and run `py spoticore.py install --restart`:

```js
(function () {
  function register(SC) {
    SC.registerLocalPlugin({
      id: "my-track-toast",
      name: "Track Change Toast",
      description: "Shows a toast whenever the playing song changes.",
      defaultEnabled: true,
      onEnable: function (api) {
        this._unsub = api.on("trackChange", function (track) {
          if (track.title) api.toast("🎵 Now Playing: " + track.title);
        });
      },
      onDisable: function () {
        if (this._unsub) this._unsub();
      }
    });
  }
  if (window.Spoticore && window.Spoticore.ready) register(window.Spoticore);
  else { window.__SPOTICORE_LOCAL_QUEUE__ = window.__SPOTICORE_LOCAL_QUEUE__ || []; window.__SPOTICORE_LOCAL_QUEUE__.push(register); }
})();
```

---

## 🤝 Contributing to the Community Hub

Want to share your theme, layout, or plugin with everyone?
1. Inside Spotify, open **Store → 🌐 Community → `+ Share Creation` → `📄 Download JSON`**.
2. Add your JSON entry to `items` inside [`community/registry.json`](community/registry.json) and open a **Pull Request**!
3. Anyone can also connect this live community feed directly inside Spoticore (**Community → Add Code / Feed**):
   ```text
   https://raw.githubusercontent.com/enesahingoz/Spoticore/main/community/registry.json
   ```

---

## 📄 License

Distributed under the [MIT License](LICENSE).
