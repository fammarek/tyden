/* ============================================================
   Týden — erinnerungen.js
   Einkaufsliste an Apple Erinnerungen, über einen Kurzbefehl auf dem iPad.
   Eine Web-Seite kommt an Erinnerungen nicht heran, ein Kurzbefehl schon.
   Die App reicht ihm den Text weiter, eine Position pro Zeile; der
   Kurzbefehl legt daraus einzelne Erinnerungen an. So braucht es weder ein
   Konto noch eine Anmeldung, und nichts läuft nach 24 Stunden ab.
   Die Titel kommen aus mstodo.js, damit beide Wege gleich schreiben.
   ============================================================ */

const ER_STANDARD = "Tyden Einkauf";

function erName(was){
  const s = DB.settings;
  const backen = (s.erKurzbefehlBacken || "").trim();
  if (was === "Backen" && backen) return backen;
  return (s.erKurzbefehl || "").trim() || ER_STANDARD;
}

/* Eigene Funktion, damit Tests den Sprung in die Kurzbefehle-App abfangen können. */
function erOeffnen(url){ location.href = url; }

function erSenden(titel, was){
  if (!titel.length){ toast("Nichts offen zum Senden"); return; }
  const url = "shortcuts://run-shortcut?name=" + encodeURIComponent(erName(was)) +
    "&input=text&text=" + encodeURIComponent(titel.join("\n"));
  erOeffnen(url);
  toast(titel.length + (titel.length === 1 ? " Position geht" : " Positionen gehen") +
    " an den Kurzbefehl " + erName(was));
}

function initErinnerungen(){
  const s = DB.settings;
  const feld = $("#erKurzbefehl");
  if (feld){
    feld.value = s.erKurzbefehl || "";
    feld.placeholder = ER_STANDARD;
    feld.onchange = () => { s.erKurzbefehl = feld.value.trim(); save(); };
  }
  const feldB = $("#erKurzbefehlBacken");
  if (feldB){
    feldB.value = s.erKurzbefehlBacken || "";
    feldB.onchange = () => { s.erKurzbefehlBacken = feldB.value.trim(); save(); };
  }
  const a = $("#shopErinnerung");
  if (a) a.onclick = () => erSenden(msTitelDerWoche(), "Einkauf");
  const b = $("#bakeErinnerung");
  if (b) b.onclick = () => erSenden(msTitelBacken(), "Backen");
}
