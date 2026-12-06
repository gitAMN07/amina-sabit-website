// tools/check.mjs - automated quality checks (run: node tools/check.mjs). No dependencies.
// Exit code 1 = an error that must be fixed; warnings are printed but do not fail.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..", "site");
let errors = 0, warnings = 0;
const err = (m) => { errors++; console.log("  ERROR  " + m); };
const warn = (m) => { warnings++; console.log("  WARN   " + m); };
const ok = (m) => console.log("  ok     " + m);

// 1. Load content.js in a sandbox
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "assets/js/content.js"), "utf8"), ctx);
const { SITE, I18N } = ctx.window;

// 2. Every language has exactly the same keys (no untranslated text)
function keys(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? keys(v, prefix + k + ".")
      : Array.isArray(v) ? [prefix + k + "[" + v.length + "]"] : [prefix + k]);
}
const base = new Set(keys(I18N.en));
for (const lang of ["kk", "ru"]) {
  const other = new Set(keys(I18N[lang]));
  const missing = [...base].filter((k) => !other.has(k));
  const extra = [...other].filter((k) => !base.has(k));
  if (missing.length || extra.length) err(`${lang}: missing ${missing.join(", ") || "-"}; extra ${extra.join(", ") || "-"}`);
  else ok(`${lang}: all ${base.size} text keys present`);
}
// identical strings in two languages usually mean a forgotten translation
const allowSame = /^(meta\.siteName|ui\.noscript|.*\.when)$/;
for (const k of base) {
  if (allowSame.test(k) || k.includes("[")) continue;
  const get = (l) => k.split(".").reduce((o, p) => o?.[p], I18N[l]);
  if (get("en") === get("ru") || get("en") === get("kk")) {
    if (!/^[\d\s\-#A-Z+]+$/.test(get("en"))) warn(`same text in two languages: ${k} = "${get("en")}"`);
  }
}

// 3. Timeline items all have translations
for (const b of SITE.timeline.bands) {
  for (const id of [b.id, ...b.items.map((i) => i.id)]) {
    for (const l of ["kk", "ru", "en"]) if (!I18N[l].tl[id]?.title) err(`timeline "${id}" has no ${l} title`);
  }
}
ok("timeline bands and items translated");

// 4. Files: UTF-8 charset, lang attribute, local links and assets exist, only plain hyphens
const htmlFiles = fs.readdirSync(root).filter((f) => f.endsWith(".html"));
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(root, f), "utf8");
  if (!/<meta charset="UTF-8">/i.test(html)) err(`${f}: missing <meta charset="UTF-8">`);
  if (!/<html lang="/.test(html)) err(`${f}: missing lang attribute`);
  if (!/<title>[^<]+<\/title>/.test(html)) err(`${f}: missing title`);
  for (const m of html.matchAll(/(?:src|href)="([^"#?:]+)"/g)) {
    if (!fs.existsSync(path.join(root, m[1]))) err(`${f}: broken local reference ${m[1]}`);
  }
}
ok(`${htmlFiles.length} HTML files checked`);
const jsText = fs.readFileSync(path.join(root, "assets/js/app.js"), "utf8");
for (const m of jsText.matchAll(/link\("([a-z0-9]+\.html)"\)|href: "([a-z0-9]+)\.html"/g)) {
  const target = m[1] || m[2] + ".html";
  if (!fs.existsSync(path.join(root, target))) err(`app.js links to missing ${target}`);
}
for (const b of SITE.timeline.bands) if (!fs.existsSync(path.join(root, b.page))) err(`band ${b.id} links to missing ${b.page}`);
ok("internal links resolve");

for (const f of ["assets/js/content.js", "assets/js/app.js", "assets/css/style.css", ...htmlFiles]) {
  const text = fs.readFileSync(path.join(root, f), "utf8");
  if (/[–—]/.test(text)) err(`${f}: contains a long dash (use "-")`);
}
ok("only plain hyphens used");

// 5. Accessibility: every image call has alt text
const altCalls = [...jsText.matchAll(/(?:stockFrame|myFrame)\([^,]+,\s*([^,)]+)/g)].map((m) => m[1]);
if (altCalls.some((a) => a.trim() === '""' || a.trim() === "null")) err("an exhibit has no alt text");
else ok(`${altCalls.length} exhibits have alt text`);

// 6. Privacy and launch readiness
const all = JSON.stringify(I18N);
if (/\+7\s?\d{3}|\b\d{12}\b/.test(all)) err("text seems to contain a phone number or IIN");
if (/password|secret|api[_-]?key/i.test(fs.readFileSync(path.join(root, "assets/js/content.js"), "utf8"))) err("possible secret in content.js");
if (/lorem ipsum|TODO|TBD/i.test(all)) err("placeholder text found in translations");
if (!SITE.contact.email) warn("contact.email is empty - add a public email before launch");
if (!SITE.subjectsVerified) warn("subjects list not verified against the transcript (set subjectsVerified: true)");
for (const [k, p] of Object.entries(SITE.myPhotos)) {
  if (!fs.existsSync(path.join(root, p))) warn(`your photo "${p}" (${k}) is not added yet - an empty frame is shown`);
}
for (const [k, s] of Object.entries(SITE.stock)) {
  if (!s.author || !s.license || !s.page) err(`stock photo ${k} lacks author/licence/source`);
}
ok("stock photos credited");

console.log(`\n${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
