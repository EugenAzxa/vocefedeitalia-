/* =========================================================
   VoceFede - app page behaviour
   - phone screenshots in the page language (assets/app/shots/<lang>-<name>.jpg)
   - the presentation slider (arrows, dots, keys, swipe, full screen)
   - "Install the app" buttons, using vf-app.js
   ========================================================= */
(function () {
  "use strict";
  var IT = window.VF_LANG === "it";
  var L = IT ? "it" : "en";
  var t = window.VF_T || function (s) { return s; };

  /* ---------- screenshots + PDF in the page language ---------- */
  document.querySelectorAll("img[data-shot]").forEach(function (img) {
    img.src = "assets/app/shots/" + L + "-" + img.getAttribute("data-shot") + ".jpg";
  });
  var pdf = document.querySelector(".js-pdf");
  if (pdf) pdf.href = "assets/app/VoceFede-app-presentation-" + L + ".pdf";
  if (IT) document.documentElement.lang = "it";

  /* ---------- slider ---------- */
  var deck = document.getElementById("deck");
  if (deck) {
    var track = deck.querySelector(".deck-track");
    var slides = [].slice.call(deck.querySelectorAll(".slide"));
    var dotsBox = deck.querySelector(".deck-dots");
    var count = deck.querySelector(".deck-count");
    var prev = deck.querySelector(".deck-prev");
    var next = deck.querySelector(".deck-next");
    var full = deck.querySelector(".deck-full");
    var viewport = deck.querySelector(".deck-viewport");
    var cur = 0;

    // the slider is as tall as the slide on show (short slides leave no empty gap on phones)
    function fit() {
      viewport.style.height = document.fullscreenElement === deck ? "" : slides[cur].offsetHeight + "px";
    }
    window.addEventListener("resize", fit);
    document.addEventListener("fullscreenchange", fit);
    deck.querySelectorAll(".slide img").forEach(function (im) { im.addEventListener("load", fit); });

    var dots = slides.map(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", (IT ? "Diapositiva " : "Slide ") + (i + 1));
      b.addEventListener("click", function () { show(i); });
      dotsBox.appendChild(b);
      return b;
    });

    function show(i) {
      cur = Math.max(0, Math.min(slides.length - 1, i));
      track.style.transform = "translateX(" + (-100 * cur) + "%)";
      slides.forEach(function (s, k) {
        s.setAttribute("aria-hidden", k === cur ? "false" : "true");
        s.inert = k !== cur;
      });
      dots.forEach(function (d, k) { d.setAttribute("aria-selected", k === cur ? "true" : "false"); });
      count.textContent = (cur + 1) + " / " + slides.length;
      prev.disabled = cur === 0;
      next.disabled = cur === slides.length - 1;
      fit();
      // load the next slide's pictures early so swiping never shows a blank phone
      [cur, cur + 1].forEach(function (k) {
        if (slides[k]) slides[k].querySelectorAll("img[loading=lazy]").forEach(function (im) { im.loading = "eager"; });
      });
    }
    prev.addEventListener("click", function () { show(cur - 1); });
    next.addEventListener("click", function () { show(cur + 1); });
    deck.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); show(cur + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); show(cur - 1); }
      else if (e.key === "Home") show(0);
      else if (e.key === "End") show(slides.length - 1);
    });

    // swipe
    var x0 = null, y0 = null;
    deck.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    deck.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });

    // full screen
    if (!deck.requestFullscreen) full.style.display = "none";
    full.addEventListener("click", function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else deck.requestFullscreen().then(function () { deck.focus(); }).catch(function () {});
    });

    show(0);
  }

  /* ---------- install ---------- */
  var app = window.VF_APP || { platform: "desktop", canPrompt: function () { return false; }, install: function () { return Promise.resolve("unavailable"); } };
  var hint = document.querySelector(".install-hint");
  var mine = document.querySelector('.install-card[data-platform="' + app.platform + '"]');
  if (mine) mine.classList.add("mine");

  function say(msg) { if (hint) hint.textContent = t(msg); }
  function goInstall() {
    var box = document.getElementById("install");
    if (box) box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".js-install").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (app.canPrompt()) {
        app.install().then(function (r) {
          if (r === "accepted") say("Installed. Look for the VoceFede icon on your home screen.");
        });
        return;
      }
      goInstall();
      if (app.platform === "ios") say("On iPhone: tap the Share button in Safari, then Add to Home Screen.");
      else if (app.platform === "android") say("Open the browser menu ⋮ and choose Install app or Add to Home screen.");
      else say("Click the install icon in the address bar of Chrome or Edge, or scan the code with your phone.");
    });
  });

  window.addEventListener("vf-app-change", function () {
    if (app.installed) say("Installed. Look for the VoceFede icon on your home screen.");
  });
})();
