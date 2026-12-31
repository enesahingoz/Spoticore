/**
 * Spoticore Örnek Yerel Eklenti — Şarkı Değişim Bildirimi
 *
 * Bu klasöre (plugins/) koyduğun her .js ve .css dosyası,
 * Spoticore-Kurulum.exe üzerinden "Kur / Güncelle" dediğinde otomatik olarak
 * Spotify içine güvenle paketlenir ve Spoticore Stüdyo > Kendi Eklentilerin
 * sekmesinde görünür.
 */
(function () {
  function register(SC) {
    SC.registerLocalPlugin({
      id: "local-track-toast",
      name: "Şarkı Değişim Bildirimi (Örnek)",
      description: "Yeni bir şarkıya geçildiğinde ekranın altında şık bir bildirim gösterir.",
      author: "Kişisel",
      defaultEnabled: false,
      onEnable: function (api) {
        this._unsub = api.on("trackChange", function (track) {
          if (track && track.title) {
            api.toast("🎵 Şimdi çalıyor: " + track.title + (track.artist ? " — " + track.artist : ""));
          }
        });
      },
      onDisable: function () {
        if (typeof this._unsub === "function") {
          this._unsub();
          this._unsub = null;
        }
      }
    });
  }

  if (window.Spoticore && window.Spoticore.ready) {
    register(window.Spoticore);
  } else {
    window.__SPOTICORE_LOCAL_QUEUE__ = window.__SPOTICORE_LOCAL_QUEUE__ || [];
    window.__SPOTICORE_LOCAL_QUEUE__.push(register);
  }
})();
