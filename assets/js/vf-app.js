/* =========================================================
   VoceFede - installable app

   Loaded on every page. Registers the service worker (sw.js) so the
   site can be installed on a phone or computer like an app, and keeps
   the browser's install prompt so the "Install the app" buttons on
   app.html can show it.

   window.VF_APP:
     canPrompt()   true when the browser's own install dialog is ready
     install()     shows that dialog; resolves "accepted", "dismissed"
                   or "unavailable"
     standalone    true when the site is running as the installed app
     platform      "ios", "android" or "desktop"
   Fires "vf-app-change" on window whenever any of that changes.
   ========================================================= */
(function () {
  "use strict";
  var deferred = null;
  var ua = navigator.userAgent || "";
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;

  if (standalone) document.documentElement.classList.add("vf-standalone");

  function changed() {
    try { window.dispatchEvent(new Event("vf-app-change")); } catch (e) {}
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    changed();
  });
  window.addEventListener("appinstalled", function () {
    deferred = null;
    window.VF_APP.installed = true;
    changed();
  });

  window.VF_APP = {
    standalone: standalone,
    installed: false,
    platform: ios ? "ios" : /Android/i.test(ua) ? "android" : "desktop",
    canPrompt: function () { return !!deferred; },
    install: function () {
      if (!deferred) return Promise.resolve("unavailable");
      var d = deferred;
      deferred = null;
      d.prompt();
      return d.userChoice.then(function (c) { changed(); return c.outcome; }, function () { return "dismissed"; });
    }
  };

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
