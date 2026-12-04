// Rebuild assets/js/vf-it-dict.js from i18n/it.json.
// Edit translations in i18n/it.json, then run:  node tools/build-it-dict.mjs
//   t: exact English text -> Italian
//   p: patterns with {0}, {1} placeholders -> Italian
//   k: chat keyword -> extra Italian match stems (lowercase, no accents)
import fs from "fs";
const d = JSON.parse(fs.readFileSync(new URL("../i18n/it.json", import.meta.url), "utf8"));
const pats = Object.entries(d.p || {}).sort((a, b) => b[0].length - a[0].length);
const out = "/* VoceFede - English -> Italian dictionary. Generated from i18n/it.json by tools/build-it-dict.mjs: edit that file, not this one. */\n" +
  "window.VF_IT = " + JSON.stringify({ t: d.t, p: pats, k: d.k }) + ";\n";
fs.writeFileSync(new URL("../assets/js/vf-it-dict.js", import.meta.url), out);
console.log("strings", Object.keys(d.t).length, "patterns", pats.length, "keys", Object.keys(d.k).length);
