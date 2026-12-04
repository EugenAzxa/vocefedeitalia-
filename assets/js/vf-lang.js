/* =========================================================
   VoceFede - English / Italian language layer

   Load in <head>, after vf-config.js and vf-it-dict.js.

   - Picks the language: ?lang=it|en (remembered), else the saved
     choice, else the browser language (Italian -> it, otherwise en).
   - VF.t(text): translate one string (exact match, then patterns).
   - VF.translateData(): translates the page's content data
     (FAITHS, FAITH_LEARN, ...) before the page renders it. Call it
     right before the renderer script.
   - Translates every text node and label attribute as it appears
     (static HTML, faith.js templates, the React home page).
   - Speaks with an Italian voice and listens in Italian.
   - Adds an EN | IT switch.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. which language ---------- */
  var q = null;
  try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
  var lang;
  if (q === "it" || q === "en") {
    lang = q;
    try { localStorage.setItem("vf_lang", q); } catch (e) {}
  } else if (q) {
    lang = "other";                       // e.g. ?lang=ru on the Orthodox page
  } else {
    try { lang = localStorage.getItem("vf_lang"); } catch (e) {}
    if (lang !== "it" && lang !== "en") {
      var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
      lang = /^it\b/i.test(nav) ? "it" : "en";
    }
  }
  var IT = lang === "it";
  window.VF_LANG = lang;
  if (IT) document.documentElement.setAttribute("lang", "it");

  /* ---------- 2. translate one string ---------- */
  var D = window.VF_IT || {};
  var DICT = D.t || {};
  var KEYS = D.k || {};
  var PATS = (D.p || []).map(function (p) {
    var src = p[0].replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\\?\{(\d+)\\?\}/g, "(.+?)");
    return [new RegExp("^" + src + "$"), p[1], p[0]];
  });
  var ORDER = function (pat) { var o = []; pat.replace(/\{(\d+)\}/g, function (_, i) { o.push(+i); }); return o; };

  function t(s) {
    if (!IT || typeof s !== "string") return s;
    var k = s.replace(/\s+/g, " ").trim();
    if (!k) return s;
    var v = Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
    if (v == null) {
      for (var i = 0; i < PATS.length; i++) {
        var m = k.match(PATS[i][0]);
        if (!m) continue;
        var order = ORDER(PATS[i][2]);
        var caps = {};
        order.forEach(function (n, j) { caps[n] = t(m[j + 1]); });
        v = PATS[i][1].replace(/\{(\d+)\}/g, function (_, n) { return caps[n] != null ? caps[n] : ""; });
        break;
      }
    }
    if (v == null || v === k) return s;
    return s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
  }

  /* ---------- 3. translate the content data ---------- */
  // fields that are identifiers, file paths or native script: never translated
  var SKIP = /^(slug|theme|accent|shape|img|image|src|id|list|icon|svg|langCode|dir|lang|color|bg|sprite|tile|key|href|url|mp3|audio|video|poster|scene|embed|type|g|mono|k|prop|task|custom|roof|needs|persona|script|translit|text_native)$/;
  var seen = typeof WeakSet !== "undefined" ? new WeakSet() : null;
  function walk(o) {
    if (!o || typeof o !== "object") return;
    if (seen) { if (seen.has(o)) return; seen.add(o); }
    var ks = Object.keys(o);
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i], v = o[k];
      if (SKIP.test(k)) continue;
      if (k === "keys" && Array.isArray(v)) {
        // keep the English keywords and add Italian stems
        var add = [];
        v.forEach(function (w) { (KEYS[w] || []).forEach(function (x) { if (v.indexOf(x) < 0 && add.indexOf(x) < 0) add.push(x); }); });
        o[k] = v.concat(add);
        continue;
      }
      if (typeof v === "string") o[k] = t(v);
      else if (v && typeof v === "object") walk(v);
    }
  }
  var DATA = ["FAITHS", "FAITH_LEARN", "FAITH_LANG", "FAITH_PRAY", "FAITH_ICONS", "COMMUNITIES", "SAYLAVY_GAME", "SAYLAVY_AVATAR"];
  function translateData() {
    if (!IT) return;
    DATA.forEach(function (g) { if (window[g]) walk(window[g]); });
  }
  // the home page loads the game data on demand: translate it as it arrives
  if (IT) {
    ["SAYLAVY_GAME", "COMMUNITIES"].forEach(function (g) {
      var val = window[g];
      try {
        Object.defineProperty(window, g, {
          configurable: true,
          get: function () { return val; },
          set: function (x) { val = x; walk(x); }
        });
      } catch (e) {}
    });
  }

  /* ---------- 4. translate the page as it renders ---------- */
  var ATTRS = ["placeholder", "aria-label", "title", "alt", "data-label", "data-say"];
  var SKIP_TAGS = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE)$/;
  function skipEl(el) { return !el || SKIP_TAGS.test(el.tagName) || (el.closest && el.closest("[data-vf-skip]")); }
  function doText(n) {
    if (skipEl(n.parentElement)) return;
    var v = n.nodeValue, r = t(v);
    if (r !== v) n.nodeValue = r;
  }
  function doAttr(el, a) {
    var v = el.getAttribute(a);
    if (!v) return;
    var r = t(v);
    if (r !== v) el.setAttribute(a, r);
  }
  function doEl(el) {
    if (skipEl(el)) return;
    for (var i = 0; i < ATTRS.length; i++) if (el.hasAttribute(ATTRS[i])) doAttr(el, ATTRS[i]);
    if (el.tagName === "META" && el.getAttribute("name") === "description") doAttr(el, "content");
  }
  function doTree(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1) { if (skipEl(root)) return; doEl(root); }
    var w = document.createTreeWalker(root, 5 /* element + text */);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n); else doEl(n);
    }
  }
  if (IT && window.MutationObserver) {
    var mo = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === "childList") { for (var j = 0; j < m.addedNodes.length; j++) doTree(m.addedNodes[j]); }
        else if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") { if (!skipEl(m.target)) doAttr(m.target, m.attributeName); }
      }
    });
    mo.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
    document.addEventListener("DOMContentLoaded", function () { doTree(document.documentElement); });
  }

  /* ---------- 5. Italian voice ---------- */
  if (IT && window.speechSynthesis) {
    var ss = window.speechSynthesis;
    var orig = ss.speak.bind(ss);
    var FEM = /Alice|Federica|Paola|Elsa|Isabella|Emma|Elena|Giulia|Bianca|Chiara|Fiamma|Imelda|Palmira|Pierina|female|donna/i;
    var MAL = /Luca|Diego|Cosimo|Giuseppe|Benigno|Rinaldo|Calimero|Gianni|male|uomo/i;
    var EN_MAL = /Daniel|Alex|Fred|Oliver|Thomas|Arthur|George|David|Aaron|Rishi|Guy|Christopher|Eric|Andrew|Brian|Ryan|William|Liam|\bmale\b/i;
    var rank = function (v) {
      var n = v.name || "";
      if (/Natural|Neural/i.test(n)) return 0;
      if (/Online|Google/i.test(n)) return 1;
      if (/Premium|Enhanced/i.test(n)) return 2;
      return 3;
    };
    var itVoice = function (male) {
      var vs = ss.getVoices().filter(function (v) { return /^it([-_]|$)/i.test(v.lang); });
      if (!vs.length) return null;
      var g = vs.filter(function (v) { return (male ? MAL : FEM).test(v.name); });
      if (g.length) vs = g;
      return vs.sort(function (a, b) { return rank(a) - rank(b); })[0];
    };
    ss.speak = function (u) {
      try {
        var v = u.voice;
        var native = (v && v.lang && !/^(en|it)/i.test(v.lang)) || (u.lang && !/^(en|it)/i.test(u.lang));
        if (!native) {
          var male = (v && EN_MAL.test(v.name)) || (u.pitch && u.pitch < 0.97);
          var iv = itVoice(male);
          u.voice = iv || null;
          u.lang = "it-IT";
        }
      } catch (e) {}
      return orig(u);
    };
  }

  /* ---------- 6. EN | IT switch ---------- */
  function go(to) {
    try { localStorage.setItem("vf_lang", to); } catch (e) {}
    var u = new URL(location.href);
    u.searchParams.set("lang", to);
    location.href = u.toString();
  }
  function addSwitch() {
    // the Orthodox page has its own switch in the header
    var own = document.querySelector(".lang-toggle");
    if (own) {
      own.querySelectorAll("a").forEach(function (a) {
        var l = a.getAttribute("data-l");
        if (l === "en" || l === "it") {
          a.classList.toggle("active", l === (IT ? "it" : lang === "en" ? "en" : ""));
          a.addEventListener("click", function (e) { e.preventDefault(); go(l); });
        }
      });
      return;
    }
    // the home page has its own language picker (English / Italiano switch the site)
    if (document.getElementById("root")) return;
    var st = document.createElement("style");
    st.textContent =
      ".vf-switch{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;gap:2px;padding:3px;" +
      "border-radius:999px;background:rgba(20,18,16,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);" +
      "box-shadow:0 4px 18px rgba(0,0,0,.25);font:600 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}" +
      ".vf-switch a{color:rgba(255,255,255,.75);text-decoration:none;padding:8px 12px;border-radius:999px;letter-spacing:.04em}" +
      ".vf-switch a:hover{color:#fff}" +
      ".vf-switch a.on{background:#fff;color:#141210}" +
      "@media print{.vf-switch{display:none}}" +
      /* inside a page header: sits in the nav row instead of floating */
      ".vf-switch.vf-in-nav{position:static;box-shadow:none;background:rgba(127,127,127,.16);margin-left:auto;margin-right:10px;flex:none;align-self:center}" +
      ".vf-switch.vf-in-nav a{color:inherit;opacity:.7;padding:6px 10px;font-size:12px}" +
      ".vf-switch.vf-in-nav a.on{opacity:1;background:rgba(127,127,127,.38)}" +
      "@media(min-width:900px){.vf-switch.vf-in-nav{order:3;margin:0 0 0 14px}}";
    document.head.appendChild(st);
    var box = document.createElement("div");
    box.className = "vf-switch";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language / Lingua");
    box.setAttribute("data-vf-skip", "");
    [["en", "EN", "English"], ["it", "IT", "Italiano"]].forEach(function (x) {
      var a = document.createElement("a");
      a.href = "?lang=" + x[0];
      a.textContent = x[1];
      a.title = x[2];
      a.lang = x[0];
      if ((x[0] === "it") === IT) a.className = "on";
      a.addEventListener("click", function (e) { e.preventDefault(); go(x[0]); });
      box.appendChild(a);
    });
    var nav = document.querySelector(".site-header .nav");
    if (nav) {
      box.className += " vf-in-nav";
      var tog = nav.querySelector(".nav-toggle");
      nav.insertBefore(box, tog || null);
    } else {
      document.body.appendChild(box);
    }
  }

  /* ---------- 7. contacts from vf-config.js ---------- */
  function wireContacts() {
    var c = window.VF_CONTACT || {};
    document.querySelectorAll("[data-vf-contact]").forEach(function (a) {
      if (c.link) a.setAttribute("href", c.link);
    });
  }

  document.addEventListener("DOMContentLoaded", function () { addSwitch(); wireContacts(); });

  window.VF = { lang: lang, t: t, translateData: translateData };
  window.VF_T = t;
})();
