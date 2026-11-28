/* ============================================================
   Týden — github.js
   Rezepte und Backrezepte vom Gerät direkt ins Repository schreiben,
   damit rezepte.js und backen.js wieder die Quelle für alle sind
   (Kartendruck, Zurücksetzen, neue Geräte).

   Zusammenführen statt Ersetzen: Was das Gerät hat, gewinnt; was nur im
   Repository steht, bleibt. Vor dem Schreiben zeigt die App, was sich
   ändert, und fragt nach.

   Zugang über einen GitHub-Token mit Schreibrecht nur für dieses
   Repository. Er liegt ausschließlich im Browser dieses Geräts.
   ============================================================ */

const GH_KEY = "tyden.github";
const GH_API = "https://api.github.com";

/* ---------- Dateiformat ----------
   Dieselbe Schreibweise wie von Hand, damit Änderungen im Repository
   lesbar bleiben: ein Feld pro Zeile, Zutaten und Schritte untereinander. */
const REZ_KOPF = "/* Zdravé meníčko — Rezeptdaten\n" +
  "   Einzige Quelle für App und Kartendruck.\n" +
  "   cat = fleisch|fisch|veg|suppe, win = alle|we (nur Sa/So)\n" +
  "   zut = [Name, Menge für 4 Portionen, Einheit, Warengruppe g|f|m|v]\n" +
  "   ok  = im Review geprüft */\n";

function jsWert(v){ return JSON.stringify(v); }
function zutZeilen(zut, einzug){
  return "[\n" + (zut || []).map(z => einzug + "  " + jsWert(z)).join(",\n") + "\n" + einzug + "]";
}
function rezeptText(r){
  const z = [];
  const kopf = ["id", "name", "cat", "win"].filter(k => r[k] !== undefined)
    .map(k => k + ": " + jsWert(r[k])).join(", ");
  const zahlen = ["time", "kh", "ok"].filter(k => r[k] !== undefined)
    .map(k => k + ": " + jsWert(r[k])).join(", ");
  if (kopf) z.push("  " + kopf);
  if (zahlen) z.push("  " + zahlen);
  const fest = ["id", "name", "cat", "win", "time", "kh", "ok", "zut", "steps"];
  Object.keys(r).forEach(k => {
    if (fest.indexOf(k) >= 0) return;
    if (k === "tipp") return;   // tipp kommt ans Ende
    z.push("  " + k + ": " + jsWert(r[k]));
  });
  z.push("  zut: " + zutZeilen(r.zut, "  "));
  z.push("  steps: " + zutZeilen(r.steps, "  "));
  if (r.tipp !== undefined) z.push("  tipp: " + jsWert(r.tipp));
  return "{\n" + z.join(",\n") + "\n}";
}
function rezepteDatei(liste){
  return REZ_KOPF + "window.REZEPTE = [\n" + liste.map(rezeptText).join(",\n") + "\n];\n";
}

function backRezeptText(r){
  const kopf = ["id", "name", "cat", "time", "ergebnis"].filter(k => r[k] !== undefined)
    .map(k => k + ":" + jsWert(r[k])).join(", ");
  const z = ["{" + kopf];
  const fest = ["id", "name", "cat", "time", "ergebnis", "zut", "steps", "tipp"];
  Object.keys(r).forEach(k => { if (fest.indexOf(k) < 0) z.push(" " + k + ":" + jsWert(r[k])); });
  z.push(" zut:" + jsWert(r.zut || []));
  z.push(" steps:[\n" + (r.steps || []).map(s => "        " + jsWert(s)).join(",\n") + "]");
  if (r.tipp !== undefined) z.push(" tipp:" + jsWert(r.tipp));
  return z.join(",\n") + "}";
}
const BACK_ANFANG = "const BACKEN_BASE = [";
const BACK_ENDE = "\n];\n";
function backenBlock(liste){
  const cats = Object.keys(BCATS);
  const gruppen = cats.concat(liste.map(r => r.cat).filter(c => cats.indexOf(c) < 0))
    .filter((c, i, a) => a.indexOf(c) === i);
  const teile = [];
  gruppen.forEach(c => {
    const rs = liste.filter(r => r.cat === c);
    if (!rs.length) return;
    const titel = (BCATS[c] && BCATS[c].n) || c;
    teile.push("\n/* ---------------- " + titel + " ---------------- */\n" +
      rs.map(backRezeptText).join(",\n"));
  });
  return BACK_ANFANG + "\n" + teile.join(",\n") + BACK_ENDE;
}
/* Nur der Datenblock in backen.js wird ersetzt, der Code drumherum bleibt. */
function backenDatei(alt, liste){
  const a = alt.indexOf(BACK_ANFANG);
  const e = a < 0 ? -1 : alt.indexOf(BACK_ENDE, a);
  if (a < 0 || e < 0) throw new Error("In backen.js ist der Block BACKEN_BASE nicht zu finden.");
  return alt.slice(0, a) + backenBlock(liste) + alt.slice(e + BACK_ENDE.length);
}

/* ---------- Zusammenführen ---------- */
/* Gleiche Zutat, nur anders geschrieben? "rote Zwiebeln" und "Zwiebel, rot",
   "Knoblauchzehen" und "Knoblauch" mit der Einheit Zehen. Eine ältere
   Arbeitskopie auf dem Gerät soll die vereinheitlichten Namen im Repository
   nicht zurückdrehen. */
function zutGleich(a, b){
  if (!Array.isArray(a) || !Array.isArray(b)) return false;
  if ((Number(a[1]) || 0) !== (Number(b[1]) || 0) || (a[3] || "") !== (b[3] || "")) return false;
  const ta = zerlege(a[0]), tb = zerlege(b[0]);
  // "Kartoffeln (Drillinge)" und "Kartoffeln, Drillinge" sind dasselbe
  const blank = n => ohneAkzent(String(n || "").toLowerCase()).replace(/[^a-z0-9]/g, "");
  if (ta.key !== tb.key && blank(a[0]) !== blank(b[0])) return false;
  const ua = a[2] || ta.mass || "", ub = b[2] || tb.mass || "";
  // drei Knoblauch ohne Einheit sind drei Zehen
  const zaehlbar = ["Zehen", "Stange", "Blatt", "Stück"];
  return ua === ub || (!ua && zaehlbar.indexOf(ub) >= 0) || (!ub && zaehlbar.indexOf(ua) >= 0);
}
function nurSchreibweise(g, r){
  const felder = Object.keys(Object.assign({}, g, r)).filter(k => k !== "zut");
  if (felder.some(k => JSON.stringify(g[k]) !== JSON.stringify(r[k]))) return false;
  const zg = g.zut || [], zr = r.zut || [];
  return zg.length === zr.length && zg.every((z, i) => zutGleich(z, zr[i]));
}
/* Dasselbe Rezept unter anderer Kennung, etwa zweimal mit Claude angelegt:
   verglichen wird der deutsche Name vor dem Gedankenstrich. */
function grundName(n){
  return ohneAkzent(String(n || "").split(" – ")[0].toLowerCase()).replace(/[^a-z0-9]+/g, "");
}
function zusammen(repo, geraet){
  const neu = [], geaendert = [], doppelt = [];
  const ergebnis = repo.map(r => {
    const g = geraet.find(x => x.id === r.id);
    if (!g || JSON.stringify(g) === JSON.stringify(r) || nurSchreibweise(g, r)) return r;
    geaendert.push(g.name || g.id);
    return g;
  });
  geraet.forEach(g => {
    if (repo.some(r => r.id === g.id)) return;
    const gleich = repo.find(r => grundName(r.name) === grundName(g.name));
    if (gleich){ doppelt.push(g.name || g.id); return; }
    ergebnis.push(g);
    neu.push(g.name || g.id);
  });
  return {liste: ergebnis, neu: neu, geaendert: geaendert, doppelt: doppelt};
}

/* ---------- GitHub ---------- */
function ghEinstellungen(){
  try { return JSON.parse(localStorage.getItem(GH_KEY) || "null") || {}; } catch(e){ return {}; }
}
function ghRepo(){
  const g = ghEinstellungen();
  if (g.repo) return g.repo;
  // auf GitHub Pages ergibt sich das Repository aus der Adresse
  const h = location.hostname.match(/^([^.]+)\.github\.io$/);
  const p = location.pathname.split("/").filter(Boolean)[0];
  return h && p ? h[1] + "/" + p : "fammarek/tyden";
}
function zuBase64(text){
  const bytes = new TextEncoder().encode(text);
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function ausBase64(b64){
  const bin = atob(String(b64).replace(/\s/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
async function ghAnfrage(pfad, opt){
  const token = (ghEinstellungen().token || "").trim();
  if (!token) throw new Error("Erst unter Zahnrad einen GitHub-Token eintragen.");
  const r = await fetch(GH_API + pfad, Object.assign({}, opt, {headers: {
    "Authorization": "Bearer " + token,
    "Accept": "application/vnd.github+json",
    "Content-Type": "application/json"
  }}));
  const d = await r.json().catch(() => ({}));
  if (r.status === 401) throw new Error("GitHub kennt den Token nicht. Ist er abgelaufen?");
  if (r.status === 403 || r.status === 404) throw new Error("Der Token darf in " + ghRepo() + " nicht schreiben (GitHub meldet " + r.status + ").");
  if (r.status === 409) throw new Error("Jemand hat die Datei gerade geändert. Bitte noch einmal versuchen.");
  if (!r.ok) throw new Error("GitHub meldet " + r.status + ": " + (d.message || ""));
  return d;
}
async function ghLesen(datei){
  const d = await ghAnfrage("/repos/" + ghRepo() + "/contents/" + datei + "?ref=main");
  return {text: ausBase64(d.content || ""), sha: d.sha};
}
async function ghSchreiben(datei, text, sha, nachricht){
  return ghAnfrage("/repos/" + ghRepo() + "/contents/" + datei, {
    method: "PUT",
    body: JSON.stringify({message: nachricht, content: zuBase64(text), sha: sha, branch: "main"})
  });
}

/* Die Dateien im Repository als Daten lesen, ohne sie auszuführen. */
function rezepteAusDatei(text){
  const a = text.indexOf("window.REZEPTE = ");
  if (a < 0) throw new Error("rezepte.js hat ein unerwartetes Format.");
  return Function("return " + text.slice(a + 17).replace(/;\s*$/, ""))();
}
function backenAusDatei(text){
  const a = text.indexOf(BACK_ANFANG), e = a < 0 ? -1 : text.indexOf(BACK_ENDE, a);
  if (a < 0 || e < 0) throw new Error("In backen.js ist der Block BACKEN_BASE nicht zu finden.");
  return Function("return [" + text.slice(a + BACK_ANFANG.length, e) + "]")();
}

async function rezepteInsRepo(){
  const knopf = $("#ghPush");
  try {
    if (knopf) knopf.disabled = true;
    toast("Lese das Repository …");
    const [rez, back] = await Promise.all([ghLesen("rezepte.js"), ghLesen("backen.js")]);
    const r = zusammen(rezepteAusDatei(rez.text), RECIPES);
    const b = zusammen(backenAusDatei(back.text), BACKEN);
    const neuText = rezepteDatei(r.liste);
    const backText = backenDatei(back.text, b.liste);
    const rezAnders = neuText !== rez.text, backAnders = backText !== back.text;
    if (!rezAnders && !backAnders){ toast("Im Repository steht schon alles"); return; }

    const zeile = (titel, l) => l.length ? "\n" + titel + " (" + l.length + "): " +
      l.slice(0, 8).join(", ") + (l.length > 8 ? " …" : "") : "";
    const text = "Das kommt ins Repository:" +
      zeile("Neue Gerichte", r.neu) + zeile("Geänderte Gerichte", r.geaendert) +
      zeile("Neue Backrezepte", b.neu) + zeile("Geänderte Backrezepte", b.geaendert) +
      zeile("Nicht übernommen, weil schon unter anderem Namen vorhanden", r.doppelt.concat(b.doppelt)) +
      ((!r.neu.length && !r.geaendert.length && !b.neu.length && !b.geaendert.length)
        ? "\nNur die Schreibweise der Dateien wird vereinheitlicht." : "") +
      "\n\nRezepte, die nur im Repository stehen, bleiben erhalten. Weiter?";
    if (!confirm(text)) return;

    const stempel = new Date().toLocaleDateString("de-DE");
    if (rezAnders) await ghSchreiben("rezepte.js", neuText, rez.sha, "Rezepte vom Gerät übernommen (" + stempel + ")");
    if (backAnders) await ghSchreiben("backen.js", backText, back.sha, "Backrezepte vom Gerät übernommen (" + stempel + ")");
    ghStatus("Zuletzt übertragen am " + stempel + ".");
    toast("Rezepte sind im Repository. In ein, zwei Minuten auch online.");
  } catch(err){
    ghStatus(err.message, true);
    toast("Hat nicht geklappt — Zahnrad zeigt den Grund");
  } finally {
    if (knopf) knopf.disabled = false;
  }
}

/* ---------- Oberfläche ---------- */
function ghStatus(text, warn){
  const el = $("#ghStatus");
  if (!el) return;
  const hat = !!(ghEinstellungen().token || "").trim();
  el.textContent = text || (hat ? "Token hinterlegt für " + ghRepo() + "." : "Kein Token hinterlegt.");
  el.className = "gstatus" + (warn ? " warn" : (hat ? " on" : ""));
}
function initGithub(){
  const feld = $("#ghToken");
  if (feld){
    feld.value = ghEinstellungen().token || "";
    feld.onchange = () => {
      const g = ghEinstellungen();
      g.token = feld.value.trim();
      try { localStorage.setItem(GH_KEY, JSON.stringify(g)); } catch(e){}
      ghStatus();
    };
  }
  $$("[data-ghpush]").forEach(b => b.onclick = rezepteInsRepo);
  const k = $("#ghPush"); if (k) k.onclick = rezepteInsRepo;
  ghStatus();
}
