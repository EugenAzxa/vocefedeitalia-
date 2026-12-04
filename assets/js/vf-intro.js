/* =========================================================
   VoceFede - intro video on the home page

   A short silent clip plays full screen while the page loads,
   with the VoceFede wordmark over it. It shows whenever a visitor
   opens the home page from outside the site (or reloads it), but not
   when they come back to it from another VoceFede page. It can be
   skipped, gives up if the video cannot start within a few seconds,
   and is left out for visitors who prefer reduced motion.
   ========================================================= */
(function () {
  "use strict";
  var SRC = "assets/video/intro.mp4";
  var POSTER = "assets/video/intro-poster.jpg";
  var START_MS = 6000;   // give up if the video has not started by then
  var PLAY_MS = 9500;    // hard stop once it is playing (clip is 8 s)

  try {
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    var reload = nav && nav.type === "reload";
    var internal = document.referrer && document.referrer.indexOf(location.origin + "/") === 0;
    if (internal && !reload && sessionStorage.getItem("vf_intro_seen")) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  } catch (e) {}

  var it = window.VF_LANG === "it";
  var css =
    "#vf-intro{position:fixed;inset:0;z-index:2147483600;background:#0a0908;display:flex;align-items:center;justify-content:center;" +
    "transition:opacity .9s ease,visibility .9s ease}" +
    "#vf-intro.out{opacity:0;visibility:hidden}" +
    "#vf-intro video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.2s ease}" +
    "#vf-intro video.on{opacity:1}" +
    "#vf-intro:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(10,9,8,0) 30%,rgba(10,9,8,.7) 100%),linear-gradient(to top,rgba(10,9,8,.75),rgba(10,9,8,0) 45%)}" +
    "#vf-intro .vf-brand{position:absolute;left:0;right:0;bottom:12vh;z-index:2;text-align:center;color:#E1E0CC;" +
    "font:500 clamp(44px,9vw,128px)/.9 'Almarai',system-ui,sans-serif;letter-spacing:-.06em;opacity:0;transform:translateY(14px);" +
    "transition:opacity 1.2s ease .5s,transform 1.2s ease .5s}" +
    "#vf-intro .vf-brand small{display:block;margin-top:.9em;font-size:max(13px,.16em);letter-spacing:.24em;text-transform:uppercase;opacity:.75}" +
    "#vf-intro.ready .vf-brand{opacity:1;transform:none}" +
    "#vf-intro .vf-skip{position:absolute;right:18px;bottom:18px;z-index:3;border:1px solid rgba(225,224,204,.35);background:rgba(10,9,8,.4);" +
    "color:#E1E0CC;border-radius:999px;padding:9px 16px;font:600 13px/1 system-ui,sans-serif;letter-spacing:.06em;cursor:pointer}" +
    "#vf-intro .vf-skip:hover{background:rgba(225,224,204,.15)}";

  function start() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement("div");
    box.id = "vf-intro";
    box.setAttribute("data-vf-skip", "");
    box.setAttribute("role", "presentation");
    box.innerHTML =
      '<video muted playsinline autoplay preload="auto" poster="' + POSTER + '"><source src="' + SRC + '" type="video/mp4"></video>' +
      '<div class="vf-brand">VoceFede<small>' + (it ? "La fede, a voce alta" : "Faith, out loud") + '</small></div>' +
      '<button class="vf-skip" type="button">' + (it ? "Salta" : "Skip") + '</button>';
    document.body.appendChild(box);
    document.documentElement.style.overflow = "hidden";

    var v = box.querySelector("video");
    var done = false;
    function close() {
      if (done) return; done = true;
      try { sessionStorage.setItem("vf_intro_seen", "1"); } catch (e) {}
      box.classList.add("out");
      document.documentElement.style.overflow = "";
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 1000);
    }
    var started = false;
    v.addEventListener("playing", function () {
      v.classList.add("on");
      if (!started) { started = true; setTimeout(close, PLAY_MS); }
    });
    v.addEventListener("ended", close);
    v.addEventListener("error", close);
    box.querySelector(".vf-skip").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    requestAnimationFrame(function () { box.classList.add("ready"); });
    var p = v.play && v.play();
    if (p && p.catch) p.catch(function () { v.classList.add("on"); setTimeout(close, 2500); });
    setTimeout(function () { if (!started) close(); }, START_MS);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
