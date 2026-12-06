/* Zdravé meníčko — Rezeptdaten
   Einzige Quelle für App und Kartendruck.
   cat = fleisch|fisch|veg|suppe, win = alle|we (nur Sa/So)
   zut = [Name, Menge für 4 Portionen, Einheit, Warengruppe g|f|m|v]
   ok  = im Review geprüft */
window.REZEPTE = [
{
  id: "ofengemuese", name: "Ofengemüse", cat: "veg", win: "alle",
  time: 45, kh: 12, ok: false,
  sub: "Ein Blech, viel Farbe, Feta obendrauf.",
  zut: [
    ["Blumenkohl, klein",1,"Kopf","g"],
    ["Zucchini",2,"","g"],
    ["Paprika, rot",2,"","g"],
    ["Zwiebel, rot",2,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["Olivenöl",5,"EL","v"],
    ["Oregano, getrocknet",2,"TL","v"],
    ["Feta",200,"g","m"],
    ["Salz",1,"TL","v"],
    ["Pfeffer",0.5,"TL","v"]
  ],
  steps: [
    "Ofen auf 220 °C Umluft vorheizen.",
    "Gemüse in gleich große Stücke schneiden — ungleiche Stücke sind der häufigste Fehler.",
    "Mit Öl, gepresstem Knoblauch, Oregano und Salz gründlich mischen.",
    "Auf zwei Bleche verteilen, nichts stapeln, sonst dünstet es statt zu rösten.",
    "25 Minuten backen, einmal wenden.",
    "Feta darüber bröseln, weitere 10 Minuten bis er Farbe nimmt."
  ],
  tipp: "Reste am nächsten Tag kalt mit einem Spiegelei — schmeckt fast besser."
},
{
  id: "lachs-brei", name: "Lachs mit Blumenkohl-Sellerie-Brei", cat: "fisch", win: "alle",
  time: 30, kh: 9, ok: false,
  sub: "Der Brei, der nach Kartoffel schmeckt, aber keine ist.",
  zut: [
    ["Lachsfilet",600,"g","f"],
    ["Blumenkohl",700,"g","g"],
    ["Knollensellerie",300,"g","g"],
    ["Sahne",100,"ml","m"],
    ["Butter",50,"g","m"],
    ["Zitrone",1,"","g"],
    ["Öl",2,"EL","v"],
    ["Muskat",1,"Prise","v"],
    ["Salz",1,"TL","v"],
    ["Pfeffer",0.5,"TL","v"]
  ],
  steps: [
    "Blumenkohl und Sellerie in Würfel schneiden, in wenig Salzwasser 15 Minuten weich kochen.",
    "Abgießen und 2 Minuten im heißen Topf ausdampfen lassen — das entscheidet, ob der Brei cremig oder wässrig wird.",
    "Mit Butter und Sahne fein pürieren, mit Muskat und Salz abschmecken.",
    "Lachs trocken tupfen und salzen.",
    "In heißem Öl auf der Hautseite 4 Minuten braten, wenden, 2 Minuten fertig ziehen.",
    "Mit Zitronenspalten servieren."
  ],
  tipp: "Klassisch mit Kartoffelbrei: 800 g mehlige Kartoffeln statt Blumenkohl und Sellerie."
},
{
  id: "sous-vide-rind", name: "Sous-Vide-Rindfleisch mit Salat", cat: "fleisch", win: "alle",
  time: 135, kh: 6, ok: false,
  sub: "Zwei Stunden Wasserbad, 90 Sekunden Pfanne.",
  zut: [
    ["Rinderhüfte am Stück",800,"g","f"],
    ["Butterschmalz",2,"EL","m"],
    ["Rosmarin",2,"Zweige","g"],
    ["Knoblauch",2,"Zehen","g"],
    ["Blattsalat, gemischt",200,"g","g"],
    ["Kirschtomaten",250,"g","g"],
    ["Salatgurke",1,"","g"],
    ["Zwiebel, rot",1,"","g"],
    ["Olivenöl",4,"EL","v"],
    ["Rotweinessig",2,"EL","v"],
    ["Dijonsenf",1,"TL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Fleisch salzen, mit Rosmarin und Knoblauch vakuumieren.",
    "2 Stunden bei 54 °C im Wasserbad garen (medium rare).",
    "Aus dem Beutel nehmen und sehr gründlich trocken tupfen — nasses Fleisch brät nicht, es dämpft.",
    "In sehr heißem Butterschmalz je Seite 45 Sekunden anbraten.",
    "5 Minuten ruhen lassen, dann quer zur Faser in Scheiben schneiden.",
    "Dressing aus Öl, Essig, Senf und Salz rühren, Salat und Gemüse damit anmachen, Fleisch darauf anrichten."
  ],
  tipp: "Ohne Sous-vide-Gerät: bei 80 °C Ofen auf 54 °C Kerntemperatur ziehen, dauert rund 90 Minuten."
},
{
  id: "gulasch", name: "Gulasch", cat: "fleisch", win: "alle",
  time: 150, kh: 10, ok: false,
  sub: "Zwiebeln sind hier die Sauce, nicht die Würze.",
  zut: [
    ["Rindergulasch",1000,"g","f"],
    ["Zwiebel",800,"g","g"],
    ["Schweineschmalz",3,"EL","m"],
    ["Paprikapulver, edelsüß",3,"EL","v"],
    ["Tomatenmark",2,"EL","v"],
    ["Knoblauch",3,"Zehen","g"],
    ["Rinderbrühe",400,"ml","v"],
    ["Kümmel, gemahlen",1,"TL","v"],
    ["Majoran",1,"TL","v"],
    ["Essig",1,"EL","v"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Zwiebeln in Streifen schneiden und in Schmalz 20 Minuten goldbraun schmoren.",
    "Fleisch salzen und portionsweise scharf anbraten.",
    "Topf von der Platte ziehen, erst dann Paprikapulver und Tomatenmark einrühren — im heißen Fett wird Paprika bitter.",
    "Mit Brühe ablöschen, Kümmel, Majoran und Knoblauch zugeben.",
    "Zugedeckt 2 Stunden bei kleinster Hitze schmoren.",
    "Die letzten 20 Minuten offen einkochen, mit Essig und Salz abschmecken."
  ],
  tipp: "Statt Knödel: Gurkensalat mit Rahm. Am zweiten Tag ist es besser, also gleich doppelte Menge."
},
{
  id: "cesnecka", name: "Česnečka", cat: "suppe", win: "alle",
  time: 30, kh: 7, ok: false,
  sub: "Knoblauchsuppe, die Hälfte kommt erst zum Schluss rein.",
  zut: [
    ["Rinderbrühe, kräftig",1500,"ml","v"],
    ["Knoblauch",10,"Zehen","g"],
    ["Speckwürfel",150,"g","f"],
    ["Butter",30,"g","m"],
    ["Majoran",2,"TL","v"],
    ["Kümmel",1,"TL","v"],
    ["Eier",4,"","m"],
    ["Käse, gerieben",100,"g","m"],
    ["Schnittlauch",1,"Bund","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Speckwürfel ohne Fett knusprig auslassen und herausnehmen.",
    "Butter in den Topf, die Hälfte des Knoblauchs fein gehackt kurz glasig dünsten, nicht bräunen.",
    "Brühe, Kümmel und Majoran zugeben, 15 Minuten leise ziehen lassen.",
    "Den restlichen Knoblauch erst jetzt hineinpressen — er bringt die Schärfe, die beim Kochen verloren geht.",
    "Eier verquirlen und unter Rühren einlaufen lassen, bis Fäden entstehen.",
    "In Tellern mit Speck, Käse und Schnittlauch anrichten."
  ],
  tipp: "Speck und Käse ersetzen die Brot- oder Kartoffelwürfel der klassischen Version."
},
{
  id: "kure-paprice", name: "Kuře na paprice", cat: "fleisch", win: "alle",
  time: 50, kh: 8, ok: false,
  sub: "Paprikarahm-Huhn, gebunden mit Frischkäse statt Mehl.",
  zut: [
    ["Hähnchenkeulen",1000,"g","f"],
    ["Zwiebel",2,"","g"],
    ["Butter",40,"g","m"],
    ["Paprikapulver, edelsüß",2,"EL","v"],
    ["Tomatenmark",1,"TL","v"],
    ["Hühnerbrühe",300,"ml","v"],
    ["Sauerrahm",200,"g","m"],
    ["Frischkäse",100,"g","m"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Keulen salzen und in Butter rundum kräftig anbraten, herausnehmen.",
    "Zwiebelwürfel im Bratfett glasig dünsten.",
    "Topf von der Platte nehmen, Paprikapulver und Tomatenmark einrühren.",
    "Mit Brühe ablöschen, Fleisch zurücklegen, zugedeckt 35 Minuten köcheln.",
    "Sauerrahm und Frischkäse glatt rühren, mit etwas heißer Sauce temperieren, dann einrühren. Nicht mehr kochen lassen, sonst flockt es.",
    "Abschmecken und mit Blumenkohlreis servieren."
  ],
  tipp: "Der Frischkäse ersetzt die Mehlschwitze und bindet die Sauce."
},
{
  id: "geschnetzeltes", name: "Geschnetzeltes", cat: "fleisch", win: "alle",
  time: 30, kh: 9, ok: false,
  sub: "Champignonrahm, scharf angebraten in Portionen.",
  zut: [
    ["Schweine- oder Putengeschnetzeltes",600,"g","f"],
    ["Champignons",400,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Sahne",200,"ml","m"],
    ["Frischkäse",100,"g","m"],
    ["Gemüsebrühe",150,"ml","v"],
    ["Weißwein",100,"ml","v"],
    ["Öl",2,"EL","v"],
    ["Petersilie",0.5,"Bund","g"],
    ["Salz",1,"TL","v"],
    ["Pfeffer",0.5,"TL","v"]
  ],
  steps: [
    "Fleisch trocken tupfen und portionsweise in sehr heißem Öl scharf anbraten, herausnehmen und erst dann salzen.",
    "Champignons in Scheiben in der Pfanne braten, bis das ausgetretene Wasser verdampft ist.",
    "Zwiebelwürfel zugeben und glasig dünsten.",
    "Mit Weißwein ablöschen und fast vollständig einkochen lassen.",
    "Brühe und Sahne zugeben, 5 Minuten reduzieren, Frischkäse einrühren.",
    "Fleisch zurück in die Pfanne, nur noch ziehen lassen, mit Petersilie bestreuen."
  ],
  tipp: "Spätzle gibt es am Wochenende. Unter der Woche passen Blumenkohlreis oder grüne Bohnen dazu."
},
{
  id: "nuggets", name: "Selbstgemachte Nuggets", cat: "fleisch", win: "alle",
  time: 30, kh: 5, ok: false,
  sub: "Panade aus Mandelmehl und Parmesan, aus dem Ofen.",
  zut: [
    ["Hähnchenbrustfilet",700,"g","f"],
    ["Mandelmehl",80,"g","v"],
    ["Parmesan, gerieben",60,"g","m"],
    ["Eier",2,"","m"],
    ["Paprikapulver",2,"TL","v"],
    ["Knoblauchpulver",1,"TL","v"],
    ["Öl",4,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Hähnchen in mundgerechte Stücke schneiden, trocken tupfen und salzen.",
    "Mandelmehl, Parmesan, Paprika- und Knoblauchpulver mischen.",
    "Stücke durch verquirltes Ei ziehen, dann in der Panade wenden und leicht andrücken.",
    "Auf ein Blech mit Backpapier legen und mit Öl beträufeln.",
    "Bei 200 °C Umluft 18 Minuten backen, nach 10 Minuten wenden.",
    "Mit Dip und Salat servieren."
  ],
  tipp: "Die Panade haftet nur an trockenem Fleisch. Ein kurzer Moment mit Küchenpapier spart später Ärger."
},
{
  id: "bigmac-rolle", name: "Big Mac Rolle", cat: "fleisch", win: "alle",
  time: 40, kh: 8, ok: false,
  sub: "Eiweiß-Käse-Boden, gerollt und kalt geschnitten.",
  zut: [
    ["Eier",6,"","m"],
    ["Frischkäse",150,"g","m"],
    ["Käse, gerieben",100,"g","m"],
    ["Flohsamenschalen",1,"TL","v"],
    ["Rinderhack",500,"g","f"],
    ["Gewürzgurken",4,"","v"],
    ["Eisbergsalat",0.25,"Kopf","g"],
    ["Mayonnaise",100,"g","v"],
    ["Naturjoghurt",50,"g","m"],
    ["Senf",1,"TL","v"],
    ["Paprikapulver",1,"TL","v"],
    ["Erythrit",1,"TL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Eier mit Frischkäse, geriebenem Käse, Flohsamenschalen und Salz glatt mixen.",
    "Masse auf einem Backblech mit Papier dünn und gleichmäßig ausstreichen.",
    "Bei 180 °C 15 Minuten backen, bis die Platte goldgelb und trocken ist.",
    "Auf ein frisches Backpapier stürzen und 5 Minuten abkühlen lassen.",
    "Hack krümelig braun braten, würzen und ebenfalls abkühlen lassen — warme Füllung weicht die Platte auf.",
    "Sauce aus Mayonnaise, Joghurt, Senf, Paprikapulver und Erythrit rühren. Platte bestreichen, Hack, Gurken und Salat darauf, aufrollen, 1 Stunde kalt stellen, in Scheiben schneiden."
  ],
  tipp: "Lässt sich am Vorabend machen und ist am nächsten Tag ein sehr gutes Mitnehmessen."
},
{
  id: "reispapier-pizza", name: "Reispapier-Pizza", cat: "veg", win: "alle",
  time: 20, kh: 18, ok: false,
  sub: "Zwei Blätter, Pfanne, drei Minuten.",
  zut: [
    ["Reispapier",8,"Blatt","v"],
    ["Mozzarella",250,"g","m"],
    ["passierte Tomaten",150,"g","v"],
    ["Kirschtomaten",150,"g","g"],
    ["Oregano",1,"TL","v"],
    ["Olivenöl",3,"EL","v"],
    ["Basilikum",0.5,"Bund","g"],
    ["Salz",0.5,"TL","v"]
  ],
  steps: [
    "Je zwei Blätter Reispapier kurz durch Wasser ziehen und aufeinanderlegen — doppelt hält es in der Pfanne.",
    "Nicht zu lange wässern, ein Sekundenbad genügt, sonst reißt das Papier.",
    "In einer Pfanne mit wenig Öl bei mittlerer Hitze knusprig backen, wenden.",
    "Passierte Tomaten dünn aufstreichen, salzen und mit Oregano würzen.",
    "Mozzarella und halbierte Kirschtomaten darauf verteilen, Deckel drauf, 3 Minuten bis der Käse schmilzt.",
    "Mit Basilikum und etwas Olivenöl servieren."
  ],
  tipp: "Grenzfall bei den Kohlenhydraten: zwei Blätter pro Person sind das Limit."
},
{
  id: "bohnen-curry", name: "Weiße-Bohnen-Curry", cat: "veg", win: "alle",
  time: 30, kh: 22, ok: false,
  sub: "Ein Drittel der Bohnen wird zerdrückt, das bindet.",
  zut: [
    ["weiße Bohnen, Dose",800,"g","v"],
    ["Kokosmilch",400,"ml","v"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["Ingwer",2,"cm","g"],
    ["gelbe Currypaste",2,"EL","v"],
    ["Blattspinat",200,"g","g"],
    ["Tomatenmark",1,"EL","v"],
    ["Limette",1,"","g"],
    ["Öl",2,"EL","v"],
    ["Koriander",0.5,"Bund","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Zwiebel, Knoblauch und Ingwer fein hacken und in Öl anbraten.",
    "Currypaste und Tomatenmark zugeben und eine Minute mitrösten.",
    "Mit Kokosmilch ablöschen.",
    "Abgetropfte Bohnen zugeben und 10 Minuten köcheln lassen.",
    "Ein Drittel der Bohnen am Topfrand zerdrücken — das bindet die Sauce ohne Mehl.",
    "Spinat zusammenfallen lassen, mit Limettensaft und Salz abschmecken, Koriander darüber."
  ],
  tipp: "Die Bohnen bringen Kohlenhydrate mit. Wer strenger rechnet, nimmt die halbe Menge und mehr Gemüse."
},
{
  id: "karottensuppe", name: "Karottenbuttersuppe", cat: "suppe", win: "alle",
  time: 35, kh: 18, ok: false,
  sub: "Kalte Butter zum Schluss macht sie samtig.",
  zut: [
    ["Karotte",1000,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Butter",100,"g","m"],
    ["Gemüsebrühe",800,"ml","v"],
    ["Ingwer",2,"cm","g"],
    ["Orange",1,"","g"],
    ["Sahne",100,"ml","m"],
    ["Salz",1,"TL","v"],
    ["Pfeffer",0.5,"TL","v"]
  ],
  steps: [
    "Karotten in Scheiben schneiden, Zwiebel würfeln.",
    "In der Hälfte der Butter 10 Minuten anschwitzen, ohne dass etwas Farbe nimmt.",
    "Brühe und geriebenen Ingwer zugeben, 20 Minuten weich kochen.",
    "Sehr fein pürieren, am besten zweimal.",
    "Die restliche Butter kalt und in Stücken einmixen — das ist der ganze Trick an der Suppe.",
    "Mit Orangensaft, Sahne und Salz abschmecken."
  ],
  tipp: "Ein Löffel Kürbiskernöl auf dem Teller macht aus der Suppe einen Gang."
},
{
  id: "huehnersuppe", name: "Hühnersuppe aus dem Ofen", cat: "suppe", win: "alle",
  time: 120, kh: 9, ok: false,
  sub: "Erst rösten, dann ziehen — nie kochen.",
  zut: [
    ["Hähnchen, ganz",1600,"g","f"],
    ["Karotte",3,"","g"],
    ["Knollensellerie",200,"g","g"],
    ["Lauch",1,"Stange","g"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["Lorbeerblätter",2,"","v"],
    ["Pfefferkörner",1,"TL","v"],
    ["Petersilie",0.5,"Bund","g"],
    ["Olivenöl",2,"EL","v"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Hähnchen salzen, mit Öl einreiben und bei 200 °C 40 Minuten rösten, bis die Haut braun ist — da sitzt der Geschmack.",
    "Hähnchen in einen großen Topf geben, den Bratensatz mit etwas Wasser lösen und dazugießen.",
    "Mit Wasser bedecken, halbierte Zwiebel, Lorbeer und Pfefferkörner zugeben.",
    "60 Minuten leise ziehen lassen, es darf nie sprudelnd kochen, sonst wird die Brühe trüb.",
    "Hähnchen herausnehmen, Fleisch ablösen. Brühe abseihen und salzen.",
    "Gemüse in Würfeln 10 Minuten in der Brühe garen, Fleisch zurückgeben, Petersilie darüber."
  ],
  tipp: "Die Hälfte der Brühe einfrieren, dann steht die nächste Suppe in 20 Minuten."
},
{
  id: "flammkuchen", name: "Flammkuchen", cat: "veg", win: "we",
  time: 40, kh: 0, ok: false,
  sub: "Rezept aus dem TM6 — kommt von dir.",
  todo: "TM6-Rezept",
  zut: [

  ],
  steps: [

  ],
  tipp: ""
},
{
  id: "chinesisch", name: "Chinesisch", cat: "fleisch", win: "alle",
  time: 30, kh: 0, ok: false,
  sub: "Platzhalter — wird spontan entschieden.",
  todo: "bewusst ohne Rezept",
  zut: [

  ],
  steps: [

  ],
  tipp: ""
},
{
  id: "lachsburger", name: "Lachsburger", cat: "fisch", win: "alle",
  time: 25, kh: 0, ok: false,
  sub: "Fünf Zutaten — Rezept kommt von dir.",
  todo: "Jamie Oliver, 5 Zutaten",
  zut: [

  ],
  steps: [

  ],
  tipp: ""
},
{
  id: "spaghetti", name: "Spaghetti mit Tomatensoße", cat: "veg", win: "we",
  time: 30, kh: 65, ok: false,
  sub: "Lange Sauce, kurzes Nudelwasser.",
  zut: [
    ["Spaghetti",500,"g","v"],
    ["passierte Tomaten",800,"g","v"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["Olivenöl",4,"EL","v"],
    ["Basilikum",1,"Bund","g"],
    ["Parmesan, gerieben",80,"g","m"],
    ["Salz",2,"TL","v"],
    ["Pfeffer",0.5,"TL","v"]
  ],
  steps: [
    "Zwiebel fein würfeln und in Olivenöl 5 Minuten glasig dünsten, Knoblauch 30 Sekunden mitdünsten.",
    "Passierte Tomaten zugeben, salzen und 20 Minuten offen köcheln — je länger, desto runder.",
    "Spaghetti in reichlich Salzwasser al dente kochen.",
    "Eine Tasse Nudelwasser aufheben, bevor du abgießt.",
    "Nudeln in die Sauce geben und mit etwas Nudelwasser binden.",
    "Basilikum erst abseits vom Herd zugeben, mit Parmesan servieren."
  ],
  tipp: "Unter der Woche: dieselbe Sauce über Zoodles oder Konjaknudeln."
},
{
  id: "schnitzel", name: "Schnitzel mit Salat", cat: "fleisch", win: "we",
  time: 35, kh: 30, ok: false,
  sub: "Panade schwimmen lassen, nicht andrücken.",
  zut: [
    ["Schweineschnitzel",4,"","f"],
    ["Mehl",80,"g","v"],
    ["Eier",2,"","m"],
    ["Semmelbrösel",150,"g","v"],
    ["Butterschmalz",150,"g","m"],
    ["Zitrone",1,"","g"],
    ["Blattsalat",200,"g","g"],
    ["Gurke",1,"","g"],
    ["Olivenöl",3,"EL","v"],
    ["Weißweinessig",2,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Schnitzel dünn klopfen, salzen.",
    "Der Reihe nach in Mehl, verquirltem Ei und Bröseln wenden, die Panade nur locker anlegen, nicht andrücken.",
    "Butterschmalz fingerhoch erhitzen — die Schnitzel müssen schwimmen, sonst wird die Panade nicht soufflierend.",
    "Je Seite 2–3 Minuten goldbraun backen, dabei die Pfanne leicht schwenken.",
    "Auf Küchenpapier abtropfen lassen.",
    "Salat mit Öl, Essig und Salz anmachen, Schnitzel mit Zitrone servieren."
  ],
  tipp: "Low-Carb-Variante für unter der Woche: nur mehlieren mit Mandelmehl, ohne Brösel."
},
{
  id: "fisch-paniert", name: "Panierter Fisch mit Salzkartoffeln", cat: "fisch", win: "we",
  time: 35, kh: 40, ok: false,
  sub: "Kabeljau, Butterschmalz, Zitrone.",
  zut: [
    ["Kabeljaufilet",700,"g","f"],
    ["Kartoffeln",1000,"g","g"],
    ["Mehl",80,"g","v"],
    ["Eier",2,"","m"],
    ["Semmelbrösel",120,"g","v"],
    ["Butterschmalz",4,"EL","m"],
    ["Zitrone",1,"","g"],
    ["Petersilie",0.5,"Bund","g"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Kartoffeln schälen und in Salzwasser 20 Minuten garen.",
    "Fisch trocken tupfen, salzen und mit Zitrone beträufeln.",
    "Nacheinander in Mehl, Ei und Bröseln wenden.",
    "In reichlich Butterschmalz je Seite 3–4 Minuten goldbraun braten, nur einmal wenden.",
    "Auf Küchenpapier abtropfen lassen.",
    "Mit Petersilienkartoffeln und Zitronenspalten servieren."
  ],
  tipp: "Unter der Woche: nur in Mandelmehl mehlieren, dazu Gurkensalat statt Kartoffeln."
},
{
  id: "wraps-bohnenmus", name: "Wraps mit Kidneybohnenmus", cat: "veg", win: "we",
  time: 25, kh: 45, ok: false,
  sub: "Bohnenmus mit Kreuzkümmel, alles kalt dazu.",
  zut: [
    ["Weizentortillas",8,"","v"],
    ["Kidneybohnen, Dose",800,"g","v"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",2,"Zehen","g"],
    ["Kreuzkümmel, gemahlen",2,"TL","v"],
    ["Paprikapulver",1,"TL","v"],
    ["Tomatenmark",2,"EL","v"],
    ["Öl",2,"EL","v"],
    ["Eisbergsalat",0.5,"Kopf","g"],
    ["Tomaten",2,"","g"],
    ["Käse, gerieben",150,"g","m"],
    ["Sauerrahm",200,"g","m"],
    ["Limette",1,"","g"]
  ],
  steps: [
    "Zwiebel und Knoblauch in Öl anbraten.",
    "Kreuzkümmel, Paprikapulver und Tomatenmark zugeben und kurz mitrösten.",
    "Abgetropfte Bohnen mit einem Schuss Wasser zugeben und 10 Minuten köcheln.",
    "Grob zerstampfen, kräftig salzen und mit Limettensaft abschmecken.",
    "Tortillas kurz in der trockenen Pfanne erwärmen, sonst brechen sie beim Rollen.",
    "Belegen, straff aufrollen und halbieren."
  ],
  tipp: "Low-Carb-Variante: das Mus in große Eisbergblätter statt in Tortillas."
},
{
  id: "wrap-roellchen", name: "Wrap-Ofenröllchen", cat: "fleisch", win: "we",
  time: 35, kh: 35, ok: false,
  sub: "Gerollt, übergossen, überbacken.",
  zut: [
    ["Weizentortillas",8,"","v"],
    ["Hähnchenbrustfilet",500,"g","f"],
    ["Frischkäse",200,"g","m"],
    ["Paprika",2,"","g"],
    ["Käse, gerieben",150,"g","m"],
    ["Sahne",100,"ml","m"],
    ["passierte Tomaten",200,"g","v"],
    ["Paprikapulver",2,"TL","v"],
    ["Öl",2,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Hähnchen würfeln und in heißem Öl scharf anbraten, mit Paprikapulver und Salz würzen.",
    "Paprika in feine Streifen schneiden und kurz mitbraten.",
    "Alles mit Frischkäse mischen, die Masse soll streichfähig sein.",
    "Tortillas belegen, straff aufrollen und dicht nebeneinander in eine Auflaufform setzen.",
    "Sahne und passierte Tomaten verrühren, darüber gießen, mit Käse bestreuen.",
    "Bei 200 °C 20 Minuten backen, bis der Käse Farbe hat."
  ],
  tipp: "Funktioniert genauso mit Resten vom Hähnchen aus der Hühnersuppe."
},
{
  id: "bratwurst-carbonara", name: "Bratwurstcarbonara", cat: "fleisch", win: "we",
  time: 25, kh: 0, ok: false,
  sub: "Fünf Zutaten — Rezept kommt von dir.",
  todo: "Jamie Oliver, 5 Zutaten",
  zut: [

  ],
  steps: [

  ],
  tipp: ""
},
{
  id: "zoodles-pesto", name: "Zoodles mit Pesto", cat: "veg", win: "alle",
  time: 20, kh: 9, ok: false,
  sub: "Zucchini statt Nudeln, Pesto selbst gerührt.",
  zut: [
    ["Zucchini",4,"","g"],
    ["Basilikum",1,"Bund","g"],
    ["Pinienkerne",60,"g","v"],
    ["Parmesan, gerieben",80,"g","m"],
    ["Knoblauch",2,"Zehen","g"],
    ["Olivenöl",100,"ml","v"],
    ["Kirschtomaten",250,"g","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Zucchini mit dem Spiralschneider zu Nudeln drehen, salzen und 10 Minuten in einem Sieb abtropfen lassen.",
    "Pinienkerne ohne Fett in der Pfanne goldbraun rösten und abkühlen lassen.",
    "Basilikum, Pinienkerne, Knoblauch, Parmesan und Öl zu einem groben Pesto mixen, salzen.",
    "Zoodles kräftig ausdrücken — je trockener, desto besser bindet das Pesto.",
    "In einer heißen Pfanne nur 2 Minuten schwenken, sie sollen Biss behalten.",
    "Vom Herd nehmen, Pesto und halbierte Kirschtomaten untermischen."
  ],
  tipp: "Pesto nie in der heißen Pfanne erhitzen, sonst wird das Basilikum bitter und grau."
},
{
  id: "haehnchen-brokkoli", name: "Hähnchen-Brokkoli-Pfanne", cat: "fleisch", win: "alle",
  time: 25, kh: 10, ok: false,
  sub: "Sesam, Sojasauce, alles in einer Pfanne.",
  zut: [
    ["Hähnchenbrustfilet",600,"g","f"],
    ["Brokkoli",700,"g","g"],
    ["Frühlingszwiebel",3,"","g"],
    ["Knoblauch",2,"Zehen","g"],
    ["Ingwer",2,"cm","g"],
    ["Sojasauce",4,"EL","v"],
    ["Sesamöl",2,"EL","v"],
    ["Sesam",3,"EL","v"],
    ["Öl",2,"EL","v"]
  ],
  steps: [
    "Brokkoli in kleine Röschen teilen und 3 Minuten in Salzwasser blanchieren, dann kalt abschrecken.",
    "Hähnchen in Streifen schneiden und in sehr heißem Öl portionsweise scharf anbraten.",
    "Knoblauch und geriebenen Ingwer kurz mitbraten, bis es duftet.",
    "Brokkoli zugeben und 3 Minuten mitbraten, er soll Röstspuren bekommen.",
    "Mit Sojasauce ablöschen und einmal durchschwenken.",
    "Vom Herd nehmen, Sesamöl, gerösteten Sesam und Frühlingszwiebelringe untermischen."
  ],
  tipp: "Das Blanchieren vorweg spart Zeit in der Pfanne und hält den Brokkoli grün statt grau."
},
{
  id: "rind-paprika-asia", name: "Rindfleischstreifen asiatisch", cat: "fleisch", win: "alle",
  time: 25, kh: 11, ok: false,
  sub: "Kurz gebraten, scharf abgeschmeckt.",
  zut: [
    ["Rinderminutensteaks",600,"g","f"],
    ["Paprika, rot",2,"","g"],
    ["Paprika, gelb",1,"","g"],
    ["Frühlingszwiebel",4,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["Ingwer",3,"cm","g"],
    ["Sojasauce",4,"EL","v"],
    ["Chiliflocken",1,"TL","v"],
    ["Sesamöl",2,"EL","v"],
    ["Öl",2,"EL","v"]
  ],
  steps: [
    "Fleisch quer zur Faser in dünne Streifen schneiden und trocken tupfen.",
    "Paprika in Streifen, Frühlingszwiebeln in Stücke schneiden, Knoblauch und Ingwer fein hacken.",
    "Fleisch in sehr heißem Öl portionsweise je 1 Minute anbraten und herausnehmen.",
    "Paprika 3 Minuten braten, Knoblauch, Ingwer und Chili zugeben.",
    "Fleisch zurückgeben, mit Sojasauce ablöschen, einmal durchschwenken.",
    "Mit Sesamöl und Frühlingszwiebeln abschmecken."
  ],
  tipp: "Die Pfanne muss rauchend heiß sein und das Fleisch in Portionen hinein — sonst kocht es im eigenen Saft."
},
{
  id: "halloumi-zucchini", name: "Halloumi mit Zucchini", cat: "veg", win: "alle",
  time: 25, kh: 8, ok: false,
  sub: "Gegrillter Käse, Minze, Zitrone.",
  zut: [
    ["Halloumi",400,"g","m"],
    ["Zucchini",3,"","g"],
    ["Minze",0.5,"Bund","g"],
    ["Zitrone",1,"","g"],
    ["Olivenöl",4,"EL","v"],
    ["Kirschtomaten",250,"g","g"],
    ["Pinienkerne",40,"g","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Halloumi in fingerdicke Scheiben schneiden und trocken tupfen.",
    "Zucchini längs in Streifen hobeln, mit Öl und Salz mischen.",
    "Zucchini in einer Grillpfanne von beiden Seiten je 2 Minuten mit Streifen braten.",
    "Halloumi ohne zusätzliches Fett 2 Minuten je Seite goldbraun braten.",
    "Pinienkerne rösten, Kirschtomaten halbieren.",
    "Alles anrichten, mit Zitronensaft, Olivenöl und gezupfter Minze beträufeln."
  ],
  tipp: "Halloumi erst kurz vor dem Servieren braten, kalt wird er gummiartig."
},
{
  id: "shakshuka", name: "Shakshuka mit Feta", cat: "veg", win: "alle",
  time: 30, kh: 10, ok: false,
  sub: "Eier in Paprikasugo, direkt aus der Pfanne.",
  zut: [
    ["Eier",8,"","m"],
    ["Paprika, rot",2,"","g"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["stückige Tomaten",500,"g","v"],
    ["Feta",200,"g","m"],
    ["Kreuzkümmel, gemahlen",1,"TL","v"],
    ["Paprikapulver",1,"TL","v"],
    ["Chiliflocken",0.5,"TL","v"],
    ["Olivenöl",3,"EL","v"],
    ["Petersilie",0.5,"Bund","g"]
  ],
  steps: [
    "Zwiebel und Paprika in Streifen schneiden und in Olivenöl 8 Minuten weich schmoren.",
    "Knoblauch, Kreuzkümmel, Paprikapulver und Chili zugeben und kurz mitrösten.",
    "Tomaten zugeben, salzen und 10 Minuten offen einkochen, bis die Sauce dicklich ist.",
    "Mit einem Löffel acht Mulden eindrücken und je ein Ei hineingleiten lassen.",
    "Deckel auflegen und 6 bis 8 Minuten garen, bis das Eiweiß fest und das Eigelb noch weich ist.",
    "Feta darüber bröseln und mit Petersilie bestreuen."
  ],
  tipp: "Die Sauce lässt sich ohne Eier einfrieren, dann steht das Essen beim nächsten Mal in 10 Minuten."
},
{
  id: "garnelen-knoblauchbutter", name: "Garnelen in Knoblauchbutter", cat: "fisch", win: "alle",
  time: 20, kh: 5, ok: false,
  sub: "Fünf Minuten Pfanne, dazu Blattspinat.",
  zut: [
    ["Garnelen, geschält",600,"g","f"],
    ["Blattspinat",400,"g","g"],
    ["Butter",80,"g","m"],
    ["Knoblauch",4,"Zehen","g"],
    ["Zitrone",1,"","g"],
    ["Chiliflocken",0.5,"TL","v"],
    ["Petersilie",0.5,"Bund","g"],
    ["Olivenöl",2,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Garnelen trocken tupfen und salzen.",
    "Butter mit Olivenöl erhitzen, Knoblauchscheiben und Chili darin 1 Minute ziehen lassen, ohne Farbe.",
    "Garnelen zugeben und je Seite 90 Sekunden braten, bis sie gerade undurchsichtig sind.",
    "Garnelen herausnehmen und den Spinat im Sud zusammenfallen lassen.",
    "Garnelen zurückgeben, mit Zitronensaft und Salz abschmecken.",
    "Mit Petersilie bestreuen und sofort servieren."
  ],
  tipp: "Garnelen sind fertig, sobald sie ein C bilden. Rollen sie sich zum O, sind sie zu lange in der Pfanne."
},
{
  id: "zucchini-lasagne", name: "Zucchini-Lasagne", cat: "fleisch", win: "alle",
  time: 55, kh: 9, ok: false,
  sub: "Lasagne ohne Platten, Zucchini übernimmt.",
  zut: [
    ["Zucchini",3,"","g"],
    ["Rinderhack",500,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",2,"Zehen","g"],
    ["passierte Tomaten",400,"g","v"],
    ["Tomatenmark",2,"EL","v"],
    ["Ricotta",250,"g","m"],
    ["Mozzarella",250,"g","m"],
    ["Parmesan, gerieben",60,"g","m"],
    ["Olivenöl",2,"EL","v"],
    ["Oregano",1,"TL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Zucchini längs in 3 bis 4 Millimeter dünne Streifen hobeln, salzen und 10 Minuten Wasser ziehen lassen, danach trocken tupfen.",
    "Zwiebel und Knoblauch in Öl glasig dünsten, Hack zugeben und krümelig braun braten.",
    "Tomatenmark mitrösten, passierte Tomaten und Oregano zugeben, 10 Minuten einkochen.",
    "Abwechselnd Zucchini, Hacksauce und Ricotta schichten, mit Sauce abschließen.",
    "Bei 200 Grad 35 Minuten backen, die letzten 10 Minuten Mozzarella und Parmesan darauf verteilen.",
    "Vor dem Anschneiden 10 Minuten ruhen lassen."
  ],
  tipp: "Das Salzen der Zucchini ist der ganze Trick. Wer es überspringt, bekommt eine Suppe statt einer Lasagne."
},
{
  id: "blumenkohl-auflauf", name: "Blumenkohl-Käse-Auflauf", cat: "fleisch", win: "alle",
  time: 45, kh: 11, ok: false,
  sub: "Mit Schinken und viel Käse überbacken.",
  zut: [
    ["Blumenkohl",1200,"g","g"],
    ["Kochschinken",200,"g","f"],
    ["Sahne",300,"ml","m"],
    ["Frischkäse",150,"g","m"],
    ["Käse, gerieben",200,"g","m"],
    ["Muskat",1,"Prise","v"],
    ["Salz",2,"TL","v"],
    ["Pfeffer",0.5,"TL","v"]
  ],
  steps: [
    "Blumenkohl in Röschen teilen und 8 Minuten in Salzwasser kochen, er soll noch Biss haben.",
    "Gut abtropfen lassen und kurz ausdampfen, sonst wird der Auflauf wässrig.",
    "Sahne mit Frischkäse, Muskat, Salz und Pfeffer glatt rühren.",
    "Blumenkohl und Schinkenstreifen in eine Form schichten, Sauce darübergießen.",
    "Käse darüber streuen.",
    "Bei 200 Grad 25 Minuten backen, bis die Oberfläche goldbraun ist."
  ],
  tipp: "Ein Löffel Senf in der Sauce hebt den Käsegeschmack, ohne dass man ihn herausschmeckt."
},
{
  id: "haehnchen-caprese", name: "Hähnchen Caprese", cat: "fleisch", win: "alle",
  time: 30, kh: 6, ok: false,
  sub: "Tomate, Mozzarella, Basilikum, überbacken.",
  zut: [
    ["Hähnchenbrustfilet",600,"g","f"],
    ["Mozzarella",250,"g","m"],
    ["Tomaten",3,"","g"],
    ["Pesto, grün",3,"EL","v"],
    ["Basilikum",1,"Bund","g"],
    ["Rucola",100,"g","g"],
    ["Olivenöl",2,"EL","v"],
    ["Balsamico",1,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Filets längs halbieren oder flach klopfen, salzen und pfeffern.",
    "In Olivenöl je Seite 2 Minuten scharf anbraten, damit sie Farbe bekommen.",
    "In eine Auflaufform legen und je einen Löffel Pesto darauf streichen.",
    "Tomaten und Mozzarella in Scheiben dachziegelartig darauflegen.",
    "Bei 200 Grad 15 Minuten backen, bis der Käse geschmolzen ist.",
    "Mit Basilikum belegen und mit Rucola, Balsamico und Olivenöl servieren."
  ],
  tipp: "Tomatenscheiben vorher salzen und abtupfen, sonst sammelt sich Wasser in der Form."
},
{
  id: "moussaka-lowcarb", name: "Auberginen-Hack-Auflauf", cat: "fleisch", win: "alle",
  time: 60, kh: 12, ok: false,
  sub: "Moussaka ohne Kartoffel, mit Käsehaube.",
  zut: [
    ["Auberginen",3,"","g"],
    ["Lammhack",600,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["stückige Tomaten",400,"g","v"],
    ["Zimt",0.5,"TL","v"],
    ["Oregano",1,"TL","v"],
    ["Sahne",250,"ml","m"],
    ["Eier",2,"","m"],
    ["Käse, gerieben",150,"g","m"],
    ["Olivenöl",5,"EL","v"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Auberginen in Scheiben schneiden, salzen und 15 Minuten Wasser ziehen lassen, dann trocken tupfen.",
    "Scheiben mit Öl bestreichen und im Ofen bei 220 Grad 15 Minuten vorbacken.",
    "Zwiebel und Knoblauch anbraten, Hack krümelig braun braten.",
    "Tomaten, Zimt und Oregano zugeben und 15 Minuten einkochen lassen.",
    "Auberginen und Hacksauce abwechselnd schichten.",
    "Sahne mit Eiern und Käse verquirlen, darüber gießen und bei 190 Grad 25 Minuten goldbraun backen."
  ],
  tipp: "Der halbe Teelöffel Zimt ist kein Fehler — er macht den Unterschied zur normalen Hacksauce."
},
{
  id: "gefuellte-paprika", name: "Gefüllte Paprika", cat: "fleisch", win: "alle",
  time: 50, kh: 14, ok: false,
  sub: "Hack und Feta statt Reis.",
  zut: [
    ["Paprika",4,"","g"],
    ["Rinderhack",500,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",2,"Zehen","g"],
    ["Feta",150,"g","m"],
    ["Blumenkohl",300,"g","g"],
    ["passierte Tomaten",400,"g","v"],
    ["Paprikapulver",2,"TL","v"],
    ["Olivenöl",2,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Blumenkohl im Mixer zu reiskorngroßen Stücken zerkleinern.",
    "Paprika am Stielansatz aufschneiden und entkernen.",
    "Zwiebel und Knoblauch anbraten, Hack zugeben und krümelig braten, mit Paprikapulver und Salz würzen.",
    "Blumenkohlreis und zerbröselten Feta untermischen.",
    "Paprika füllen, in eine Form setzen und die passierten Tomaten angießen.",
    "Zugedeckt bei 190 Grad 30 Minuten backen, danach 10 Minuten offen."
  ],
  tipp: "Die Deckel mitbacken und zum Servieren aufsetzen, das sieht nach mehr Mühe aus als es war."
},
{
  id: "wirsingrouladen", name: "Wirsingrouladen", cat: "fleisch", win: "alle",
  time: 60, kh: 10, ok: false,
  sub: "Klassisch gefüllt, in Rahmsauce geschmort.",
  zut: [
    ["Wirsing",1,"Kopf","g"],
    ["Rinderhack",600,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Eier",1,"","m"],
    ["Mandelmehl",40,"g","v"],
    ["Speckwürfel",100,"g","f"],
    ["Gemüsebrühe",300,"ml","v"],
    ["Sahne",200,"ml","m"],
    ["Senf",1,"TL","v"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Acht große Wirsingblätter ablösen und 3 Minuten in Salzwasser blanchieren, kalt abschrecken.",
    "Die dicke Mittelrippe flach schneiden, sonst bricht das Blatt beim Rollen.",
    "Hack mit gewürfelter Zwiebel, Ei, Mandelmehl und Salz verkneten.",
    "Je zwei Blätter überlappend auslegen, Füllung daraufsetzen, Seiten einschlagen und aufrollen.",
    "Rouladen mit Speck in einem Bräter rundum anbraten, mit Brühe ablöschen.",
    "Zugedeckt 30 Minuten schmoren, Sahne und Senf einrühren und die Sauce offen einkochen."
  ],
  tipp: "Mit Küchengarn binden oder mit Zahnstochern feststecken, sonst gehen sie im Bräter auf."
},
{
  id: "koenigsberger-klopse", name: "Königsberger Klopse", cat: "fleisch", win: "alle",
  time: 45, kh: 9, ok: false,
  sub: "Kapernsauce, gebunden mit Frischkäse.",
  zut: [
    ["Hackfleisch, gemischt",600,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Eier",1,"","m"],
    ["Mandelmehl",40,"g","v"],
    ["Sardellenfilets",2,"","v"],
    ["Gemüsebrühe",800,"ml","v"],
    ["Kapern",3,"EL","v"],
    ["Sahne",200,"ml","m"],
    ["Frischkäse",100,"g","m"],
    ["Zitrone",1,"","g"],
    ["Lorbeerblätter",2,"","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Hack mit Zwiebelwürfeln, Ei, Mandelmehl, gehackten Sardellen und Salz verkneten.",
    "Mit feuchten Händen Klopse formen.",
    "Brühe mit Lorbeer aufkochen, Hitze reduzieren und die Klopse 15 Minuten ziehen lassen, nicht kochen.",
    "Klopse herausnehmen, Brühe auf die Hälfte einkochen.",
    "Sahne und Frischkäse einrühren, mit Kapern und Zitronensaft abschmecken.",
    "Klopse zurück in die Sauce geben und ziehen lassen."
  ],
  tipp: "Die beiden Sardellen schmeckt niemand heraus, sie geben der Sauce aber den herzhaften Boden."
},
{
  id: "rahmschnitzel", name: "Rahmschnitzel ohne Panade", cat: "fleisch", win: "alle",
  time: 30, kh: 7, ok: false,
  sub: "Nur mehliert, dafür viel Pilzrahm.",
  zut: [
    ["Schweineschnitzel",4,"","f"],
    ["Champignons",400,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Sahne",250,"ml","m"],
    ["Gemüsebrühe",150,"ml","v"],
    ["Frischkäse",80,"g","m"],
    ["Mandelmehl",3,"EL","v"],
    ["Butterschmalz",2,"EL","m"],
    ["Petersilie",0.5,"Bund","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Schnitzel flach klopfen, salzen und dünn in Mandelmehl wenden.",
    "In heißem Butterschmalz je Seite 3 Minuten braten, herausnehmen und warm stellen.",
    "Champignons in Scheiben in derselben Pfanne braten, bis das Wasser verdampft ist.",
    "Zwiebelwürfel zugeben und glasig dünsten.",
    "Mit Brühe ablöschen, Sahne und Frischkäse einrühren, 5 Minuten einkochen.",
    "Schnitzel zurücklegen, kurz ziehen lassen, mit Petersilie bestreuen."
  ],
  tipp: "Pilze brauchen Platz. Zu viele auf einmal in der Pfanne, und sie kochen statt zu braten."
},
{
  id: "hackbraten-speck", name: "Hackbraten im Speckmantel", cat: "fleisch", win: "alle",
  time: 70, kh: 8, ok: false,
  sub: "Eine Form, eine Stunde Ofen.",
  zut: [
    ["Hackfleisch, gemischt",1000,"g","f"],
    ["Bacon",150,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Eier",2,"","m"],
    ["Mandelmehl",60,"g","v"],
    ["Senf",2,"EL","v"],
    ["Paprikapulver",2,"TL","v"],
    ["Käse, gerieben",100,"g","m"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Zwiebel fein würfeln und in etwas Öl glasig dünsten, abkühlen lassen.",
    "Hack mit Eiern, Mandelmehl, Senf, Zwiebel, Paprikapulver und Salz gründlich verkneten.",
    "Käse unterheben und einen Laib formen.",
    "Baconscheiben überlappend darüberlegen, sodass der Laib ganz bedeckt ist.",
    "Bei 180 Grad 50 Minuten backen.",
    "10 Minuten ruhen lassen, erst dann schneiden."
  ],
  tipp: "Eine Kerntemperatur von 70 Grad ist der sichere Punkt — darüber wird der Braten trocken."
},
{
  id: "frikadellen-gurkensalat", name: "Frikadellen mit Gurkensalat", cat: "fleisch", win: "alle",
  time: 35, kh: 7, ok: false,
  sub: "Ohne Brötchen, mit Rahmgurken.",
  zut: [
    ["Hackfleisch, gemischt",700,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Eier",1,"","m"],
    ["Mandelmehl",50,"g","v"],
    ["Senf",1,"EL","v"],
    ["Majoran",1,"TL","v"],
    ["Salatgurke",1,"","g"],
    ["Sauerrahm",200,"g","m"],
    ["Dill",0.5,"Bund","g"],
    ["Essig",2,"EL","v"],
    ["Butterschmalz",2,"EL","m"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Gurke hobeln, salzen und 15 Minuten Wasser ziehen lassen, dann ausdrücken.",
    "Sauerrahm mit Essig, gehacktem Dill und Salz verrühren und die Gurke untermischen.",
    "Hack mit Zwiebel, Ei, Mandelmehl, Senf, Majoran und Salz verkneten.",
    "Flache Frikadellen formen, dann garen sie gleichmäßig durch.",
    "In Butterschmalz bei mittlerer Hitze je Seite 5 Minuten braten.",
    "Mit dem Gurkensalat servieren."
  ],
  tipp: "Mittlere Hitze und Geduld. Zu heiß, und die Frikadelle ist außen dunkel und innen roh."
},
{
  id: "kasseler-sauerkraut", name: "Kasseler mit Sauerkraut", cat: "fleisch", win: "alle",
  time: 40, kh: 11, ok: false,
  sub: "Rahmwirsing dazu, fertig.",
  zut: [
    ["Kasseler, ausgelöst",800,"g","f"],
    ["Sauerkraut",500,"g","v"],
    ["Wirsing",400,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Sahne",200,"ml","m"],
    ["Wacholderbeeren",5,"","v"],
    ["Lorbeerblätter",1,"","v"],
    ["Butter",40,"g","m"],
    ["Gemüsebrühe",200,"ml","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Sauerkraut mit Zwiebelwürfeln, Wacholder, Lorbeer und Brühe aufsetzen und 25 Minuten köcheln.",
    "Wirsing in feine Streifen schneiden.",
    "Kasseler in dicke Scheiben schneiden und in Butter von beiden Seiten anbraten, nur erwärmen.",
    "Wirsing in Butter 5 Minuten dünsten, Sahne angießen und einkochen lassen.",
    "Mit Salz und Muskat abschmecken.",
    "Kasseler auf Sauerkraut und Rahmwirsing anrichten."
  ],
  tipp: "Kasseler ist bereits gegart. Wer es kocht, bekommt trockenes Fleisch — es soll nur heiß werden."
},
{
  id: "blumenkohl-pizza", name: "Pizza auf Blumenkohlboden", cat: "veg", win: "alle",
  time: 50, kh: 14, ok: false,
  sub: "Der Boden wird ausgedrückt, nicht geknetet.",
  zut: [
    ["Blumenkohl",1000,"g","g"],
    ["Eier",2,"","m"],
    ["Mozzarella",250,"g","m"],
    ["Parmesan, gerieben",80,"g","m"],
    ["passierte Tomaten",200,"g","v"],
    ["Oregano",2,"TL","v"],
    ["Kirschtomaten",200,"g","g"],
    ["Basilikum",0.5,"Bund","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Blumenkohl im Mixer fein zerkleinern und 5 Minuten in der Mikrowelle oder im Topf garen.",
    "Abkühlen lassen und in einem Küchentuch so trocken wie möglich auswringen — das entscheidet alles.",
    "Mit Eiern, Parmesan und Salz vermengen und auf Backpapier dünn ausstreichen.",
    "Bei 220 Grad 20 Minuten vorbacken, bis der Rand bräunt.",
    "Passierte Tomaten mit Oregano und Salz würzen, dünn aufstreichen.",
    "Mozzarella und Kirschtomaten darauf, weitere 10 Minuten backen, mit Basilikum servieren."
  ],
  tipp: "Aus einem Kilo Blumenkohl kommt erstaunlich viel Wasser. Wringen, bis wirklich nichts mehr tropft."
},
{
  id: "caesar-salat", name: "Caesar Salat mit Hähnchen", cat: "fleisch", win: "alle",
  time: 25, kh: 6, ok: false,
  sub: "Ohne Croûtons, dafür mit Parmesanchips.",
  zut: [
    ["Hähnchenbrustfilet",500,"g","f"],
    ["Römersalat",2,"Kopf","g"],
    ["Parmesan, gerieben",120,"g","m"],
    ["Mayonnaise",150,"g","v"],
    ["Sardellenfilets",4,"","v"],
    ["Knoblauch",1,"Zehen","g"],
    ["Zitrone",1,"","g"],
    ["Senf",1,"TL","v"],
    ["Olivenöl",2,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Für die Chips 80 g Parmesan in kleinen Häufchen auf Backpapier verteilen und bei 200 Grad 6 Minuten backen, dann abkühlen lassen.",
    "Hähnchen salzen und in Olivenöl je Seite 4 Minuten braten, 5 Minuten ruhen lassen.",
    "Sardellen, Knoblauch, Senf, Zitronensaft und Mayonnaise zu einem glatten Dressing mixen.",
    "Salat in breite Streifen schneiden und mit dem Dressing mischen.",
    "Hähnchen aufschneiden und daraufgeben.",
    "Restlichen Parmesan und die gebrochenen Chips darüber verteilen."
  ],
  tipp: "Die Parmesanchips ersetzen das Knusprige der Croûtons vollständig und halten in der Dose eine Woche."
},
{
  id: "gyrossalat", name: "Gyrossalat", cat: "fleisch", win: "alle",
  time: 30, kh: 9, ok: false,
  sub: "Mit Feta und Tzatziki.",
  zut: [
    ["Schweinenacken",600,"g","f"],
    ["Gyrosgewürz",2,"EL","v"],
    ["Eisbergsalat",1,"Kopf","g"],
    ["Tomaten",3,"","g"],
    ["Zwiebel, rot",1,"","g"],
    ["Feta",200,"g","m"],
    ["Salatgurke",1,"","g"],
    ["Naturjoghurt",300,"g","m"],
    ["Knoblauch",2,"Zehen","g"],
    ["Olivenöl",3,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Fleisch in dünne Streifen schneiden, mit Gyrosgewürz und Öl mischen und 15 Minuten ziehen lassen.",
    "Für das Tzatziki die Gurke raspeln, salzen, ausdrücken und mit Joghurt und gepresstem Knoblauch verrühren.",
    "Fleisch in einer sehr heißen Pfanne portionsweise braun braten.",
    "Salat, Tomaten und Zwiebelringe in einer Schüssel mischen.",
    "Fleisch darauf verteilen und Feta darüber bröseln.",
    "Tzatziki dazu reichen."
  ],
  tipp: "Die Gurke fürs Tzatziki wirklich kräftig ausdrücken, sonst schwimmt der Salat nach zehn Minuten."
},
{
  id: "thunfischsalat-avocado", name: "Thunfischsalat mit Avocado", cat: "fisch", win: "alle",
  time: 15, kh: 6, ok: false,
  sub: "Vorratskammer trifft Kühlschrank.",
  zut: [
    ["Thunfisch, Dose",300,"g","v"],
    ["Avocado",2,"","g"],
    ["Eier",4,"","m"],
    ["Blattsalat",150,"g","g"],
    ["Zwiebel, rot",1,"","g"],
    ["Kirschtomaten",200,"g","g"],
    ["Mayonnaise",80,"g","v"],
    ["Zitrone",1,"","g"],
    ["Olivenöl",2,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Eier 8 Minuten kochen, abschrecken und vierteln.",
    "Thunfisch abtropfen lassen und mit Mayonnaise und Zitronensaft verrühren.",
    "Avocado würfeln und sofort mit Zitrone beträufeln, damit sie nicht braun wird.",
    "Salat, halbierte Tomaten und Zwiebelringe auf Tellern anrichten.",
    "Thunfischcreme, Avocado und Eier darauf verteilen.",
    "Mit Olivenöl und Salz abschmecken."
  ],
  tipp: "Steht in einer Viertelstunde und funktioniert auch als Mitnehmessen, wenn die Avocado separat bleibt."
},
{
  id: "tafelspitzsalat", name: "Tafelspitzsalat", cat: "fleisch", win: "alle",
  time: 20, kh: 7, ok: false,
  sub: "Für übrig gebliebenen Braten, mit Kürbiskernöl.",
  zut: [
    ["Tafelspitz, gegart",500,"g","f"],
    ["Blattsalat",200,"g","g"],
    ["Zwiebel, rot",1,"","g"],
    ["Kürbiskerne",50,"g","v"],
    ["Kürbiskernöl",4,"EL","v"],
    ["Apfelessig",3,"EL","v"],
    ["Senf",1,"TL","v"],
    ["Schnittlauch",0.5,"Bund","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Fleisch in sehr dünne Scheiben schneiden, am besten kalt direkt aus dem Kühlschrank.",
    "Zwiebel in hauchdünne Ringe schneiden und 5 Minuten in Essig ziehen lassen, das nimmt die Schärfe.",
    "Kürbiskerne ohne Fett rösten.",
    "Aus Essig, Senf, Kürbiskernöl und Salz ein Dressing rühren.",
    "Fleisch, Salat und Zwiebeln locker mischen und das Dressing darübergeben.",
    "Mit Kernen und Schnittlauch bestreuen."
  ],
  tipp: "Funktioniert mit jedem Rest von Rinderbraten, Sous-Vide-Rindfleisch oder Kasseler."
},
{
  id: "ziegenkaese-salat", name: "Ziegenkäse-Walnuss-Salat", cat: "veg", win: "alle",
  time: 25, kh: 15, ok: false,
  sub: "Mit Roter Bete und Honigsenf.",
  zut: [
    ["Ziegenkäserolle",300,"g","m"],
    ["Rote Bete, gegart",300,"g","g"],
    ["Feldsalat",150,"g","g"],
    ["Walnüsse",80,"g","v"],
    ["Honig",1,"EL","v"],
    ["Senf",1,"TL","v"],
    ["Balsamico",3,"EL","v"],
    ["Olivenöl",4,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Ziegenkäse in acht Scheiben schneiden und auf ein Blech legen.",
    "Mit etwas Honig beträufeln und unter dem Grill 4 Minuten überbacken, bis er Farbe nimmt.",
    "Walnüsse grob hacken und ohne Fett rösten.",
    "Rote Bete in Spalten schneiden.",
    "Dressing aus Balsamico, Senf, Olivenöl und Salz rühren.",
    "Feldsalat und Rote Bete anrichten, Käse und Nüsse darauf verteilen."
  ],
  tipp: "Rote Bete bringt die meisten Kohlenhydrate dieser Karte mit. In dieser Menge bleibt es im Rahmen."
},
{
  id: "wurstsalat", name: "Wurstsalat mit Bergkäse", cat: "fleisch", win: "alle",
  time: 15, kh: 6, ok: false,
  sub: "Schweizer Art, ohne Kochen.",
  zut: [
    ["Lyoner",400,"g","f"],
    ["Bergkäse",200,"g","m"],
    ["Zwiebel, rot",1,"","g"],
    ["Gewürzgurken",4,"","v"],
    ["Essig",4,"EL","v"],
    ["Öl",5,"EL","v"],
    ["Senf",1,"TL","v"],
    ["Schnittlauch",0.5,"Bund","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Wurst und Käse in schmale Streifen schneiden.",
    "Zwiebel in feine Ringe, Gewürzgurken in Scheiben schneiden.",
    "Aus Essig, Senf, Öl und Salz ein kräftiges Dressing rühren.",
    "Alles mischen und mindestens 20 Minuten durchziehen lassen.",
    "Vor dem Servieren noch einmal abschmecken, Salz und Säure verlieren sich beim Ziehen.",
    "Mit Schnittlauch bestreuen."
  ],
  tipp: "Schmeckt am nächsten Tag besser. Gleich die doppelte Menge machen."
},
{
  id: "kaese-lauch-suppe", name: "Käse-Lauch-Suppe", cat: "suppe", win: "alle",
  time: 30, kh: 12, ok: false,
  sub: "Der Klassiker mit Hackfleisch.",
  zut: [
    ["Rinderhack",500,"g","f"],
    ["Lauch",3,"Stange","g"],
    ["Zwiebel",1,"","g"],
    ["Schmelzkäse",300,"g","m"],
    ["Sahne",200,"ml","m"],
    ["Gemüsebrühe",1000,"ml","v"],
    ["Öl",2,"EL","v"],
    ["Paprikapulver",2,"TL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Hack in Öl krümelig braun braten und mit Paprikapulver und Salz würzen.",
    "Zwiebelwürfel zugeben und glasig dünsten.",
    "Lauch in Ringe schneiden, gründlich waschen und 3 Minuten mitdünsten.",
    "Mit Brühe ablöschen und 10 Minuten köcheln lassen.",
    "Hitze reduzieren und den Schmelzkäse löffelweise einrühren, bis er aufgelöst ist.",
    "Sahne zugeben und abschmecken, nicht mehr kochen lassen."
  ],
  tipp: "Lauchringe in eine Schüssel Wasser geben und umrühren, dann sinkt der Sand nach unten."
},
{
  id: "kuerbissuppe-ingwer", name: "Kürbissuppe mit Ingwer", cat: "suppe", win: "alle",
  time: 35, kh: 16, ok: false,
  sub: "Hokkaido mit Schale, Kokos und Limette.",
  zut: [
    ["Hokkaido-Kürbis",1200,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Ingwer",3,"cm","g"],
    ["Kokosmilch",400,"ml","v"],
    ["Gemüsebrühe",700,"ml","v"],
    ["Limette",1,"","g"],
    ["Kürbiskerne",40,"g","v"],
    ["Olivenöl",2,"EL","v"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Kürbis halbieren, entkernen und mit Schale in Würfel schneiden.",
    "Zwiebel und geriebenen Ingwer in Öl anschwitzen.",
    "Kürbis zugeben, kurz mitbraten und mit Brühe auffüllen.",
    "20 Minuten weich kochen.",
    "Kokosmilch zugeben und fein pürieren.",
    "Mit Limettensaft und Salz abschmecken, mit gerösteten Kürbiskernen servieren."
  ],
  tipp: "Hokkaido muss nicht geschält werden, die Schale wird beim Kochen weich und gibt Farbe."
},
{
  id: "tom-kha-gai", name: "Tom Kha Gai", cat: "suppe", win: "alle",
  time: 30, kh: 9, ok: false,
  sub: "Kokos-Hühnersuppe, sauer und scharf.",
  zut: [
    ["Hähnchenbrustfilet",500,"g","f"],
    ["Kokosmilch",800,"ml","v"],
    ["Hühnerbrühe",400,"ml","v"],
    ["Champignons",250,"g","g"],
    ["Zitronengras",2,"Stange","g"],
    ["Ingwer",4,"cm","g"],
    ["Limette",2,"","g"],
    ["Fischsauce",3,"EL","v"],
    ["Chilischoten",2,"","g"],
    ["Koriander",0.5,"Bund","g"]
  ],
  steps: [
    "Zitronengras andrücken und in Stücke schneiden, Ingwer in Scheiben schneiden.",
    "Kokosmilch mit Brühe, Zitronengras und Ingwer aufsetzen und 10 Minuten leise ziehen lassen.",
    "Die groben Stücke herausfischen, sie haben ihren Geschmack abgegeben.",
    "Hähnchen in Streifen und Champignons in Scheiben zugeben, 8 Minuten garen.",
    "Mit Fischsauce, Limettensaft und zerdrückten Chilis abschmecken.",
    "Mit Koriander servieren."
  ],
  tipp: "Die Suppe nach dem Zugeben der Kokosmilch nicht mehr sprudelnd kochen, sonst flockt sie."
},
{
  id: "krautsuppe-hack", name: "Krautsuppe mit Hackfleisch", cat: "suppe", win: "alle",
  time: 40, kh: 11, ok: false,
  sub: "Ein Topf, hält zwei Tage.",
  zut: [
    ["Weißkohl",800,"g","g"],
    ["Rinderhack",500,"g","f"],
    ["Zwiebel",1,"","g"],
    ["Paprika, rot",1,"","g"],
    ["stückige Tomaten",400,"g","v"],
    ["Gemüsebrühe",1000,"ml","v"],
    ["Paprikapulver",2,"TL","v"],
    ["Kümmel",1,"TL","v"],
    ["Öl",2,"EL","v"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Hack in Öl krümelig braun braten und herausnehmen.",
    "Zwiebelwürfel und Paprikastreifen im Bratfett andünsten.",
    "Weißkohl in feine Streifen schneiden und 5 Minuten mitdünsten.",
    "Paprikapulver und Kümmel zugeben, Tomaten und Brühe angießen.",
    "20 Minuten köcheln lassen, bis der Kohl weich ist.",
    "Hack zurückgeben und kräftig abschmecken."
  ],
  tipp: "Ein Schuss Essig am Ende macht die Suppe runder, ohne dass sie sauer schmeckt."
},
{
  id: "brokkoli-cheddar-suppe", name: "Brokkoli-Cheddar-Suppe", cat: "suppe", win: "alle",
  time: 30, kh: 10, ok: false,
  sub: "Cremig ohne Mehlschwitze.",
  zut: [
    ["Brokkoli",900,"g","g"],
    ["Cheddar, gerieben",250,"g","m"],
    ["Zwiebel",1,"","g"],
    ["Sahne",200,"ml","m"],
    ["Frischkäse",100,"g","m"],
    ["Gemüsebrühe",800,"ml","v"],
    ["Butter",40,"g","m"],
    ["Muskat",1,"Prise","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Zwiebel in Butter glasig dünsten.",
    "Brokkoli in Röschen teilen, Stiele schälen und würfeln, alles zugeben.",
    "Mit Brühe auffüllen und 12 Minuten kochen.",
    "Ein Drittel der Röschen herausnehmen und beiseitestellen.",
    "Rest pürieren, Sahne und Frischkäse einrühren.",
    "Topf vom Herd ziehen, Cheddar einrühren und die Röschen zurückgeben."
  ],
  tipp: "Käse immer abseits vom Herd einrühren. Kocht er, wird die Suppe fädig."
},
{
  id: "zucchini-cremesuppe", name: "Zucchini-Cremesuppe", cat: "suppe", win: "alle",
  time: 25, kh: 8, ok: false,
  sub: "Vier Zutaten, zwanzig Minuten.",
  zut: [
    ["Zucchini",1000,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Frischkäse",200,"g","m"],
    ["Gemüsebrühe",700,"ml","v"],
    ["Knoblauch",2,"Zehen","g"],
    ["Olivenöl",3,"EL","v"],
    ["Basilikum",0.5,"Bund","g"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Zwiebel und Knoblauch in Olivenöl anschwitzen.",
    "Zucchini würfeln und 5 Minuten mitdünsten, bis sie Farbe nehmen.",
    "Mit Brühe auffüllen und 10 Minuten kochen.",
    "Frischkäse zugeben und fein pürieren.",
    "Mit Salz und Pfeffer abschmecken.",
    "Mit Basilikum und einem Faden Olivenöl servieren."
  ],
  tipp: "Zucchini vorher anbräunen statt nur zu kochen, das ist der Unterschied zwischen fad und würzig."
},
{
  id: "burstgulas", name: "Buřtguláš", cat: "fleisch", win: "alle",
  time: 40, kh: 11, ok: false,
  sub: "Wurstgulasch, böhmisch — lebt von den Zwiebeln.",
  zut: [
    ["Debreziner",600,"g","f"],
    ["Zwiebel",700,"g","g"],
    ["Schweineschmalz",3,"EL","m"],
    ["Paprikapulver, edelsüß",2,"EL","v"],
    ["Tomatenmark",2,"EL","v"],
    ["Knoblauch",3,"Zehen","g"],
    ["Rinderbrühe",400,"ml","v"],
    ["Majoran",1,"TL","v"],
    ["Kümmel, gemahlen",1,"TL","v"],
    ["Essig",1,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Zwiebeln in Streifen schneiden und in Schmalz 20 Minuten goldbraun schmoren, sie sind die Sauce.",
    "Wurst in dicke Scheiben schneiden und kurz mitbraten, bis die Ränder Farbe nehmen.",
    "Topf von der Platte ziehen, erst dann Paprikapulver und Tomatenmark einrühren, sonst wird es bitter.",
    "Mit Brühe ablöschen, Knoblauch, Kümmel und Majoran zugeben.",
    "20 Minuten offen einköcheln lassen, bis die Sauce sämig ist.",
    "Mit Essig und Salz abschmecken."
  ],
  tipp: "Klassisch mit Brot. Ohne Brot schmeckt es mit einem Klecks Sauerrahm genauso gut."
},
{
  id: "fleischkuechlein", name: "Fleischküchlein mit Salzkartoffeln", cat: "fleisch", win: "we",
  time: 40, kh: 38, ok: false,
  sub: "Schwäbisch, mit Petersilienkartoffeln.",
  zut: [
    ["Hackfleisch, gemischt",700,"g","f"],
    ["Kartoffeln",1000,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Eier",1,"","m"],
    ["Semmelbrösel",60,"g","v"],
    ["Senf",1,"EL","v"],
    ["Majoran",1,"TL","v"],
    ["Butterschmalz",3,"EL","m"],
    ["Petersilie",0.5,"Bund","g"],
    ["Butter",30,"g","m"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Kartoffeln schälen und in Salzwasser 20 Minuten garen.",
    "Zwiebel fein würfeln und in etwas Fett glasig dünsten, abkühlen lassen.",
    "Hack mit Zwiebel, Ei, Bröseln, Senf, Majoran und Salz verkneten und 10 Minuten ruhen lassen.",
    "Flache Küchlein formen, dann garen sie gleichmäßig durch.",
    "In Butterschmalz bei mittlerer Hitze je Seite 5 Minuten braten.",
    "Kartoffeln abgießen, mit Butter und Petersilie schwenken und dazu servieren."
  ],
  tipp: "Unter der Woche ohne Brösel und mit Gurkensalat statt Kartoffeln."
},
{
  id: "pizza-margherita", name: "Pizza Margherita", cat: "veg", win: "we",
  time: 110, kh: 62, ok: false,
  sub: "Langer Teig, kurze Backzeit, heißer Ofen.",
  zut: [
    ["Mehl, Typ 00",500,"g","v"],
    ["Trockenhefe",1,"Prise","v"],
    ["Wasser",320,"ml","v"],
    ["Olivenöl",3,"EL","v"],
    ["passierte Tomaten",400,"g","v"],
    ["Mozzarella",375,"g","m"],
    ["Basilikum",1,"Bund","g"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Mehl, Wasser, Hefe und Salz verkneten, bis der Teig glatt ist, und zugedeckt 90 Minuten gehen lassen.",
    "Ofen mit Blech oder Stein auf höchster Stufe mindestens 30 Minuten vorheizen, das ist der halbe Erfolg.",
    "Teig in vier Stücke teilen und mit den Händen ausziehen, nicht ausrollen, damit der Rand luftig bleibt.",
    "Passierte Tomaten salzen und dünn aufstreichen, einen Rand frei lassen.",
    "Mozzarella abtropfen lassen, zupfen und verteilen.",
    "Je Pizza 6 bis 8 Minuten backen, bis der Rand Blasen wirft, Basilikum erst danach darauflegen."
  ],
  tipp: "Mozzarella eine halbe Stunde vorher abtropfen lassen, sonst schwimmt die Pizza."
},
{
  id: "gulasch-spaetzle", name: "Gulasch mit Spätzle und Salat", cat: "fleisch", win: "we",
  time: 160, kh: 58, ok: false,
  sub: "Die Sonntagsvariante mit allem drum und dran.",
  zut: [
    ["Rindergulasch",1000,"g","f"],
    ["Zwiebel",800,"g","g"],
    ["Schweineschmalz",3,"EL","m"],
    ["Paprikapulver, edelsüß",3,"EL","v"],
    ["Tomatenmark",2,"EL","v"],
    ["Knoblauch",3,"Zehen","g"],
    ["Rinderbrühe",400,"ml","v"],
    ["Kümmel, gemahlen",1,"TL","v"],
    ["Majoran",1,"TL","v"],
    ["Mehl",400,"g","v"],
    ["Eier",4,"","m"],
    ["Blattsalat",200,"g","g"],
    ["Essig",3,"EL","v"],
    ["Öl",4,"EL","v"],
    ["Salz",3,"TL","v"]
  ],
  steps: [
    "Zwiebeln in Streifen 20 Minuten in Schmalz goldbraun schmoren.",
    "Fleisch salzen und portionsweise scharf anbraten.",
    "Topf von der Platte ziehen, Paprikapulver und Tomatenmark einrühren, mit Brühe ablöschen.",
    "Mit Kümmel, Majoran und Knoblauch zugedeckt 2 Stunden bei kleinster Hitze schmoren.",
    "Für die Spätzle Mehl, Eier, Salz und einen Schuss Wasser schlagen, bis der Teig Blasen wirft, und ins siedende Salzwasser schaben.",
    "Salat mit Essig, Öl und Salz anmachen und alles zusammen servieren."
  ],
  tipp: "Das Gulasch am Vortag kochen, dann hast du am Sonntag nur noch die Spätzle zu machen."
},
{
  id: "quesadillas", name: "Quesadillas mit Bohnen und Käse", cat: "veg", win: "we",
  time: 25, kh: 46, ok: false,
  sub: "In der trockenen Pfanne, von beiden Seiten knusprig.",
  zut: [
    ["Weizentortillas",8,"","v"],
    ["schwarze Bohnen, Dose",800,"g","v"],
    ["Käse, gerieben",250,"g","m"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",2,"Zehen","g"],
    ["Paprika, rot",1,"","g"],
    ["Kreuzkümmel, gemahlen",2,"TL","v"],
    ["Paprikapulver",1,"TL","v"],
    ["Limette",1,"","g"],
    ["Sauerrahm",200,"g","m"],
    ["Öl",2,"EL","v"],
    ["Salz",1,"TL","v"]
  ],
  steps: [
    "Zwiebel, Knoblauch und Paprika fein würfeln und in Öl anbraten.",
    "Kreuzkümmel und Paprikapulver kurz mitrösten, abgetropfte Bohnen zugeben.",
    "Die Hälfte der Bohnen zerdrücken, das hält die Füllung später zusammen, und mit Limette und Salz abschmecken.",
    "Je eine Tortilla zur Hälfte mit Füllung und Käse belegen und zuklappen.",
    "In der trockenen Pfanne je Seite 3 Minuten backen, bis der Käse schmilzt und die Außenseite Flecken bekommt.",
    "In Spalten schneiden und mit Sauerrahm servieren."
  ],
  tipp: "Nicht zu voll füllen, sonst quillt alles heraus und verbrennt in der Pfanne."
},
{
  id: "vanillepudding", name: "Vanillepudding", cat: "veg", win: "we",
  time: 20, kh: 28, ok: false,
  sub: "Selbst gekocht, mit echter Vanille.",
  zut: [
    ["Milch",1000,"ml","m"],
    ["Sahne",100,"ml","m"],
    ["Zucker",80,"g","v"],
    ["Speisestärke",60,"g","v"],
    ["Eigelb",3,"","m"],
    ["Vanilleschote",1,"","v"],
    ["Salz",1,"Prise","v"]
  ],
  steps: [
    "Vanilleschote längs aufschlitzen und das Mark herauskratzen.",
    "Stärke, Zucker und Eigelbe mit etwa 150 ml der Milch glatt rühren, es darf kein Klümpchen bleiben.",
    "Restliche Milch mit Sahne, Vanillemark, Schote und Salz aufkochen und die Schote entfernen.",
    "Topf vom Herd ziehen, die angerührte Masse unter Rühren einlaufen lassen.",
    "Zurück auf die Platte und unter ständigem Rühren einmal aufwallen lassen, bis es bindet.",
    "In Schälchen füllen und mit Frischhaltefolie direkt auf der Oberfläche abkühlen lassen."
  ],
  tipp: "Im Thermomix: alle Zutaten einfüllen, 7 Minuten bei 90 Grad auf Stufe 4. Bitte beim Review auf dein TM5-Rezept anpassen."
},
{
  id: "karotten-kartoffelsuppe", name: "Karotten-Kartoffelsuppe", cat: "suppe", win: "we",
  time: 35, kh: 0, ok: false,
  sub: "Hausrezept — Zubereitung sitzt im Kopf.",
  todo: "bewusst ohne Rezept",
  zut: [

  ],
  steps: [

  ],
  tipp: ""
},
{
  id: "ofenpfannkuchen", name: "Ofenpfannkuchen", cat: "veg", win: "alle",
  time: 35, kh: 42, ok: false,
  sub: "Geht im Ofen hoch wie ein Soufflé.",
  zut: [
    ["Eier",6,"","m"],
    ["Milch",400,"ml","m"],
    ["Mehl",240,"g","v"],
    ["Butter",60,"g","m"],
    ["Zucker",2,"EL","v"],
    ["Salz",1,"TL","v"],
    ["Puderzucker",2,"EL","v"],
    ["Zitrone",1,"","g"]
  ],
  steps: [
    "Ofen auf 220 Grad Ober- und Unterhitze vorheizen, mit der leeren Form darin.",
    "Eier, Milch, Mehl, Zucker und Salz glatt mixen und 10 Minuten stehen lassen.",
    "Butter in die heiße Form geben und schwenken, bis sie schäumt.",
    "Teig hineingießen und sofort zurück in den Ofen.",
    "20 Minuten backen und die Tür dabei geschlossen lassen, sonst fällt er zusammen.",
    "Mit Puderzucker und Zitrone servieren, am besten gleich."
  ],
  tipp: "Er fällt nach ein paar Minuten in sich zusammen, das gehört dazu. Trotzdem sofort auf den Tisch."
},
{
  id: "ofensuppe-rind", name: "Ofensuppe mit Rind", cat: "suppe", win: "alle",
  time: 180, kh: 10, ok: false,
  sub: "Alles in einen Bräter, der Ofen macht den Rest.",
  zut: [
    ["Rindfleisch zum Schmoren",800,"g","f"],
    ["Karotte",4,"","g"],
    ["Knollensellerie",250,"g","g"],
    ["Lauch",1,"Stange","g"],
    ["Zwiebel",2,"","g"],
    ["Knoblauch",4,"Zehen","g"],
    ["passierte Tomaten",200,"g","v"],
    ["Rinderbrühe",1500,"ml","v"],
    ["Lorbeerblätter",2,"","v"],
    ["Pfefferkörner",1,"TL","v"],
    ["Olivenöl",3,"EL","v"],
    ["Petersilie",0.5,"Bund","g"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Ofen auf 160 Grad vorheizen.",
    "Fleisch in große Würfel schneiden, trocken tupfen, salzen und im Bräter auf dem Herd rundum scharf anbraten.",
    "Zwiebeln und Knoblauch zugeben und kurz mitbraten, Tomaten einrühren.",
    "Brühe, Lorbeer und Pfefferkörner angießen, Deckel auflegen.",
    "2 Stunden in den Ofen stellen, danach das grob geschnittene Gemüse zugeben.",
    "Weitere 30 Minuten ohne Deckel garen, abschmecken und mit Petersilie servieren."
  ],
  tipp: "Im Ofen kocht nichts über und nichts brennt an. Einmal anbraten, dann ist Ruhe."
},
{
  id: "ofensuppe-huhn", name: "Ofensuppe mit Huhn", cat: "suppe", win: "alle",
  time: 110, kh: 9, ok: false,
  sub: "Ein Bräter, keine Aufsicht nötig.",
  zut: [
    ["Hähnchenschenkel",1000,"g","f"],
    ["Karotte",4,"","g"],
    ["Knollensellerie",200,"g","g"],
    ["Lauch",1,"Stange","g"],
    ["Zwiebel",1,"","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["Hühnerbrühe",1500,"ml","v"],
    ["Lorbeerblätter",2,"","v"],
    ["Pfefferkörner",1,"TL","v"],
    ["Olivenöl",2,"EL","v"],
    ["Petersilie",0.5,"Bund","g"],
    ["Salz",2,"TL","v"]
  ],
  steps: [
    "Ofen auf 180 Grad vorheizen.",
    "Hähnchenschenkel salzen, mit Öl einreiben und im Bräter 25 Minuten offen rösten, bis die Haut braun ist.",
    "Zwiebel, Knoblauch, Lorbeer und Pfefferkörner zugeben und mit Brühe aufgießen.",
    "Zugedeckt 45 Minuten in den Ofen.",
    "Gemüse in Würfeln zugeben und weitere 20 Minuten garen.",
    "Fleisch von den Knochen lösen, zurück in die Suppe geben, abschmecken und mit Petersilie bestreuen."
  ],
  tipp: "Das Rösten am Anfang ist der ganze Geschmack. Wer das Huhn nur kocht, bekommt blasse Brühe."
},
{
  id: "hackfleisch-wraps-aus-der-pfanne", name: "Hackfleisch-Wraps aus der Pfanne", cat: "fleisch", win: "we",
  time: 20, kh: 35, ok: false,
  sub: "Würziges BBQ-Hackfleisch wird heiß und krümelig gebraten und mit Käse und Salat im Wrap eingerollt.",
  zut: [
    ["Wrap, Tortilla",4,"","m"],
    ["Hackfleisch, gemischt",500,"g","f"],
    ["Paprikapulver, edelsüß",4,"TL","v"],
    ["BBQ-Gewürzmischung",4,"TL","v"],
    ["Salz",2,"TL","v"],
    ["Käse, Scheibletten",8,"","m"],
    ["Salat, Eisberg",1,"Kopf","g"],
    ["Sauce, Hamburger",4,"EL","m"]
  ],
  steps: [
    "Das Hackfleisch in eine Schüssel geben und mit Paprikapulver, BBQ-Gewürzmischung und Salz gründlich vermengen.",
    "Eine beschichtete Pfanne ohne Fett auf mittlerer bis hoher Hitze gut vorheizen, bis sie spürbar heiß ist.",
    "Das Hackfleisch in die Pfanne geben und unter ständigem Rühren krümelig braten, bis es vollständig durchgegart und leicht gebräunt ist, etwa 6 bis 8 Minuten.",
    "Den Salat waschen, trocken schleudern und in grobe Streifen schneiden, damit er beim Einrollen nicht durchweicht.",
    "Die Wraps kurz in einer trockenen Pfanne oder in der Mikrowelle erwärmen, bis sie biegsam sind.",
    "Auf jeden Wrap zuerst etwas Hackfleisch, dann Käse, Salat und einen Esslöffel Sauce geben, dabei die Mitte frei lassen.",
    "Die Seiten einklappen und den Wrap fest von unten aufrollen, damit die Füllung beim Essen nicht herausfällt."
  ],
  tipp: "Wer Kohlenhydrate sparen möchte, ersetzt den Wrap durch große Eisbergsalatblätter, die das Hackfleisch genauso gut umhüllen."
},
{
  id: "linsen-spaetzle-und-wuerstchen", name: "Linsen, Spätzle und Würstchen", cat: "fleisch", win: "we",
  time: 35, kh: 24, ok: false,
  sub: "Ein Eintopf aus Tellerlinsen und Röstgemüse, im Varoma gleichzeitig mit Spätzle und Würstchen gegart.",
  zut: [
    ["Zwiebel",1,"","g"],
    ["Lauch",67,"g","g"],
    ["Karotte",67,"g","g"],
    ["Knollensellerie",53,"g","g"],
    ["Öl",20,"g","v"],
    ["Speck, geräuchert",80,"g","f"],
    ["Wasser",600,"ml","v"],
    ["Linsen, Tellerlinsen",167,"g","v"],
    ["Gemüsebrühe, Gewürzpaste selbst gemacht",1,"TL","v"],
    ["Essig",20,"ml","v"],
    ["Tomatenmark",13,"g","v"],
    ["Salz",0.3,"TL","v"],
    ["Zucker",0.7,"TL","v"],
    ["Spätzle",267,"g","m"],
    ["Würstchen",4,"","f"]
  ],
  steps: [
    "Zwiebel, Porree, Möhren, Sellerie und 20 g Öl im Mixtopf 4 Sekunden auf Stufe 5 zerkleinern.",
    "Speckwürfel mit 10 g Öl zugeben und 3 Minuten bei 120 °C auf Stufe 1 dünsten, bis der Speck Farbe annimmt.",
    "Wasser, Linsen, Gewürzpaste, Essig, Tomatenmark, Salz und Zucker zugeben. Den Varoma aufsetzen, die Spätzle darin verteilen und darauf achten, dass einige Dampfschlitze frei bleiben. Den Varoma verschließen und 20 Minuten auf Stufe 1 garen.",
    "Den Varoma-Deckel vorsichtig öffnen, die Würstchen auf die Spätzle legen, wieder verschließen und weitere 5 Minuten garen.",
    "Den Varoma absetzen, die Linsen abschmecken und mit Spätzle und Würstchen servieren."
  ],
  tipp: "Wird der Linseneintopf am Ende zu dick, mit etwas heißem Wasser verdünnen, da Linsen beim Stehen stark nachquellen."
},
{
  id: "miso-ramen-suppe", name: "Miso-Ramen-Suppe", cat: "suppe", win: "we",
  time: 15, kh: 75, ok: false,
  sub: "Knoblauch, Ingwer und Sesamöl werden zuerst angebraten, dann mit Brühe abgelöscht, und die Miso-Paste kommt erst zum Schluss hinein, damit sie aromatisch bleibt.",
  zut: [
    ["Knoblauch",4,"Zehen","g"],
    ["Ingwer",40,"g","g"],
    ["Shiitake, getrocknet",20,"g","g"],
    ["Pak Choi",4,"","g"],
    ["Sesamöl",4,"EL","v"],
    ["Tofu, geräuchert",200,"g","m"],
    ["Gemüsebrühe",1600,"ml","v"],
    ["Miso, hell",2,"EL","v"],
    ["Gochujang, Chilipaste",2,"TL","v"],
    ["Ramen-Nudeln",500,"g","v"],
    ["Eier",4,"","m"],
    ["Frühlingszwiebel",4,"","g"],
    ["Sesam, geröstet",4,"EL","v"]
  ],
  steps: [
    "Knoblauch pressen, Ingwer fein hacken, Shiitake nach Packungsangabe in Wasser einweichen, Pak Choi längs halbieren und Tofu würfeln.",
    "Sesamöl im großen Topf bei mittlerer bis starker Hitze erhitzen und den Tofu darin goldbraun anbraten, danach Knoblauch und Ingwer kurz mitbraten, bis es duftet.",
    "Mit der Gemüsebrühe ablöschen, Gochujang einrühren und die Brühe zum Kochen bringen.",
    "Eingeweichte Shiitake ausdrücken und in Scheiben schneiden, Frühlingszwiebeln in feine Ringe (weißer Teil) und ca. 1 cm lange Stücke (grüner Teil) schneiden.",
    "Die Hitze deutlich reduzieren, Miso in einer Kelle Brühe glatt rühren und in den Topf geben, ohne die Suppe danach noch aufzukochen. Pak Choi, Shiitake und Ramen-Nudeln dazugeben und 3 bis 5 Minuten ziehen lassen, bis die Nudeln gar sind; dabei gelegentlich lockern, damit sie nicht verkleben.",
    "Eier 6 Minuten wachsweich kochen, abschrecken, schälen und halbieren.",
    "Die Suppe auf vier Schüsseln verteilen und mit Ei, Frühlingszwiebeln und geröstetem Sesam garnieren."
  ],
  tipp: "Die Nudeln klumpen oft zusammen, deshalb in einer Portion Brühe zügig lockern; als Low-Carb-Alternative eignen sich Shirataki-Nudeln, die nur 2 bis 3 Minuten erwärmt werden müssen."
},
{
  id: "pho-bo", name: "Pho Bo", cat: "suppe", win: "we",
  time: 40, kh: 78, ok: false,
  sub: "Klare vietnamesische Rinderbrühe mit Zimt, Sternanis und Kardamom, deren Tiefe aus den karamellisierten Zwiebeln kommt.",
  zut: [
    ["Zwiebel",2,"","g"],
    ["Knoblauch",2,"Zehen","g"],
    ["Ingwer",1,"","g"],
    ["Kardamomkapsel",3,"","v"],
    ["Sesamöl",1,"EL","v"],
    ["Zimtstange",1,"Stange","v"],
    ["Sternanis",2,"","v"],
    ["Zucker",1,"TL","v"],
    ["Rinderbrühe",1.5,"l","v"],
    ["Sojasauce",1,"EL","v"],
    ["Fischsauce",1,"EL","v"],
    ["Mungbohnensprossen",300,"g","g"],
    ["Frühlingszwiebel",2,"Bund","g"],
    ["Minze",5,"Zweige","g"],
    ["Koriander",1,"Bund","g"],
    ["Limette",2,"","g"],
    ["Chilischote, rot",1,"","g"],
    ["Reisbandnudeln",300,"g","v"],
    ["Rinderfilet, mager",200,"g","f"]
  ],
  steps: [
    "Zwiebeln halbieren und in feine Streifen schneiden, Knoblauch und ungeschälten Ingwer in dünne Scheiben schneiden und die Kardamomkapseln mit dem Messer andrücken, bis sie aufplatzen.",
    "Sesamöl in einem großen Topf erhitzen und Zwiebeln, Knoblauch, Ingwer, Zimt, Sternanis und Kardamom 3 Minuten anbraten, dann den Zucker unter Rühren karamellisieren lassen, bis er goldbraun ist.",
    "Mit der Rinderbrühe ablöschen und 15 Minuten köcheln lassen, damit sich die Aromen entfalten.",
    "Mungbohnensprossen abbrausen und abtropfen lassen, Lauchzwiebeln in weiße und grüne Ringe schneiden, Minze und Koriander waschen, trocken schütteln und die Blätter grob hacken.",
    "Limetten heiß abwaschen, eine Limette auspressen, die andere in Spalten schneiden und die Chili in feine Ringe schneiden, die Reisbandnudeln nach Packungsangabe in kochendem Wasser garen.",
    "Rinderfilet mit einem scharfen Messer in sehr feine Streifen schneiden, Zimt, Sternanis und Kardamom aus der Brühe fischen und die Brühe mit Soja-, Fischsauce und Limettensaft abschmecken.",
    "Nudeln auf vier Schalen verteilen, die rohen Rindfleischstreifen darauflegen, mit der kochend heißen Brühe übergießen und sofort mit Sprossen, Lauchzwiebeln, Kräutern, Chili und Limette servieren."
  ],
  tipp: "Das Rinderfilet lässt sich besser in dünne Scheiben schneiden, wenn es 30 Minuten im Gefrierfach angezogen ist, und als Low-Carb-Alternative zu den Reisbandnudeln passen Zucchininudeln oder Shirataki-Nudeln."
},
{
  id: "rinderlende-in-sahnesosse-mit-preiselbee", name: "Rinderlende in Sahnesoße mit Preiselbeeren – Svíčková na smetaně", cat: "fleisch", win: "we",
  time: 150, kh: 18, ok: false,
  sub: "Das Fleisch wird zuerst scharf angebraten und dann lange mit Wurzelgemüse, Senf und Gewürzen geschmort, danach wird die Soße püriert und mit Sahne verfeinert.",
  zut: [
    ["Rinderlende",800,"g","f"],
    ["Speck, geräuchert",100,"g","f"],
    ["Karotte",100,"g","g"],
    ["Knollensellerie",100,"g","g"],
    ["Petersilienwurzel",100,"g","g"],
    ["Zwiebel",1,"","g"],
    ["Senf, mittelscharf",50,"g","v"],
    ["Zucker",2,"EL","v"],
    ["Essig",2,"EL","v"],
    ["Öl",100,"ml","v"],
    ["Butter",20,"g","m"],
    ["Mehl",1,"EL","v"],
    ["Schlagsahne",250,"ml","m"],
    ["Lorbeerblatt",3,"","v"],
    ["Piment, ganz",5,"","v"],
    ["Pfefferkörner",5,"","v"],
    ["Rinderbrühe",1,"l","v"],
    ["Zitrone",1,"","g"],
    ["Preiselbeeren",2,"EL","g"],
    ["Salz",1,"Prise","v"],
    ["Semmelknödel",4,"","v"]
  ],
  steps: [
    "Den Speck in Streifen schneiden und in Öl oder Öl mit Butter anbraten; das Fleisch darin rundum scharf anbraten, herausnehmen und das grob geschnittene Wurzelgemüse und die Zwiebel im Bratfett anrösten, bis die Möhren Farbe annehmen.",
    "Den Zucker zugeben und im Gemüse karamellisieren lassen, bis es goldbraun ist, dann mit Senf, Gewürzen und Essig ablöschen.",
    "Das Fleisch auf das Gemüse legen, mit der Rinderbrühe aufgießen, den Topf zudecken und im vorgeheizten Ofen bei 180 °C 1,5 bis 2 Stunden schmoren, bis das Fleisch weich ist.",
    "Das Fleisch herausnehmen und die Soße mit Lorbeer und Piment durch ein Sieb passieren oder fein pürieren.",
    "Mehl in etwas kaltem Wasser glatt rühren, in die kochende Soße einrühren und mindestens 20 Minuten köcheln lassen, bis die Soße sämig ist.",
    "Das Fleisch in Scheiben schneiden, die Soße mit der Sahne verfeinern, aber nicht mehr kochen lassen, und mit Zitronensaft, Salz und einem Stück kalter Butter abschmecken.",
    "Mit Semmelknödeln servieren und mit Zitronenscheiben und Preiselbeeren garnieren."
  ],
  tipp: "Die Soße darf nach dem Zugeben der Sahne nicht mehr kochen, sonst gerinnt sie; für eine kohlenhydratarme Variante Mehl und Knödel weglassen, die Soße mit etwas mehr Sahne binden und Blumenkohlpüree statt Knödel servieren."
},
{
  id: "eierlikoer", name: "Eierlikör", cat: "veg", win: "alle",
  time: 25, kh: 50, ok: false,
  sub: "Die Eier werden im Mixtopf bei 80 °C nur bis zum leichten Andicken erhitzt, damit die Masse glatt bleibt und nicht gerinnt.",
  zut: [
    ["Eigelb",4,"","m"],
    ["Zucker",150,"g","v"],
    ["Vanilleextrakt",1,"TL","v"],
    ["Milch",300,"ml","m"],
    ["Sahne",200,"ml","m"],
    ["Weinbrand",200,"ml","v"]
  ],
  steps: [
    "Eigelb, Zucker und Vanilleextrakt in den Mixtopf geben und 30 Sekunden auf Stufe 5 verrühren, bis eine helle, cremige Masse entsteht.",
    "Milch und Sahne zugeben und 7 Minuten bei 80 °C auf Stufe 2 erhitzen, bis die Masse leicht andickt; sie darf nicht kochen, sonst gerinnen die Eier.",
    "Den Mixtopf offen etwa 10 Minuten abkühlen lassen, damit der Alkohol nicht sofort verfliegt und die Eier nicht stocken.",
    "Den Weinbrand zugeben und 20 Sekunden auf Stufe 4 unterrühren.",
    "Den Likör durch ein feines Sieb in saubere Flaschen füllen, verschließen und vollständig abkühlen lassen.",
    "Im Kühlschrank lagern und vor dem Servieren gut schütteln."
  ],
  tipp: "Den Eierlikör mindestens einen Tag vor dem Servieren ansetzen, dann verbindet sich der Geschmack besser; zum Zuckerersatz eignet sich Erythrit im Verhältnis 1:1, die Masse wird dann allerdings etwas dünnflüssiger."
},
{
  id: "kuerbisrisotto-mit-parmesan", name: "Kürbisrisotto mit Parmesan", cat: "veg", win: "we",
  time: 40, kh: 68, ok: false,
  sub: "Der Kürbis wird im Mixtopf fein zerkleinert, damit er cremig in den Reis einzieht.",
  zut: [
    ["Parmesan",67,"g","m"],
    ["Petersilie",1,"Bund","g"],
    ["Kürbis",333,"g","g"],
    ["Ingwer",13,"g","g"],
    ["Frühlingszwiebel",1,"Bund","g"],
    ["Knoblauch",1,"","g"],
    ["Olivenöl",27,"g","v"],
    ["Risottoreis",200,"g","v"],
    ["Wasser",400,"ml","v"],
    ["Weißwein",100,"ml","v"],
    ["Gemüsebrühe-Gewürzpaste",0.7,"TL","v"],
    ["Salz",1.5,"TL","v"],
    ["Pfeffer",1,"Prise","v"],
    ["Butter",13,"g","m"]
  ],
  steps: [
    "Parmesan im Mixtopf 10 Sek. auf Stufe 10 zerkleinern und umfüllen, dann die Petersilie 3 Sek. auf Stufe 8 zerkleinern und ebenfalls umfüllen.",
    "Den Kürbis 8 Sek. auf Stufe 5 zerkleinern und umfüllen, den Mixtopf danach spülen.",
    "Ingwer 3 Sek. auf Stufe 8 zerkleinern, Frühlingszwiebeln und Knoblauch zugeben und 5 Sek. auf Stufe 5 zerkleinern, anschließend mit dem Spatel nach unten schieben.",
    "Olivenöl 3 Min. bei 120 °C auf Stufe 1 dünsten, dann den Risottoreis zugeben und ebenfalls 3 Min. bei 120 °C auf Stufe 1 dünsten, bis die Körner glasig sind.",
    "Den zerkleinerten Kürbis, Wasser, Wein, Gewürzpaste, Salz und Pfeffer zugeben, mit dem Spatel gut vermischen und 27 Min. bei 100 °C auf Stufe 1,5 garen, bis der Reis weich ist und die Flüssigkeit cremig gebunden hat.",
    "Butter, die zerkleinerte Petersilie und den Parmesan unterheben, abschmecken und auf 4 Teller verteilen.",
    "Sofort heiß servieren, da Risotto beim Stehen schnell fest wird."
  ],
  tipp: "Für Low Carb den Risottoreis durch fein geriebenen Blumenkohl ersetzen und ihn nur 3 bis 4 Minuten mitgaren, sonst wird er matschig."
},
{
  id: "klassische-bolognese", name: "Klassische Bolognese", cat: "fleisch", win: "alle",
  time: 90, kh: 15, ok: false,
  sub: "Eine langsam geköchelte Hackfleischsauce, deren Aroma durch das angeröstete Gemüse, das Tomatenmark und den Hauch Zimt entsteht.",
  zut: [
    ["Knoblauch",2,"Zehen","g"],
    ["Zwiebel, rot",2,"","g"],
    ["Staudensellerie",2,"Stange","g"],
    ["Karotte",1,"","g"],
    ["Knollensellerie",150,"g","g"],
    ["Olivenöl",3,"EL","v"],
    ["Zimt",0.25,"TL","v"],
    ["Rinderhackfleisch",350,"g","f"],
    ["Tomatenmark",50,"g","v"],
    ["Rotwein",100,"ml","v"],
    ["Tomaten, passiert",400,"g","v"],
    ["Tomaten, gestückelt",400,"g","v"],
    ["Thymian, frisch",5,"Zweige","g"],
    ["Lorbeerblatt",2,"Blatt","v"],
    ["Oregano, getrocknet",1,"EL","v"],
    ["Salz",1,"TL","v"],
    ["Pfeffer, schwarz",0.5,"TL","v"]
  ],
  steps: [
    "Knoblauch, Zwiebeln und Staudensellerie fein würfeln, Karotte und Knollensellerie grob reiben.",
    "Olivenöl in einem großen Topf erhitzen und Knoblauch, Zwiebeln und Staudensellerie darin etwa 5 Minuten dünsten, bis die Zwiebeln glasig sind.",
    "Zimt dazugeben, kurz mitrösten und das Hackfleisch zugeben. Das Hack bei mittlerer bis starker Hitze krümelig anbraten, bis es vollständig braun ist, und dabei nicht rühren, damit es kräftig Röstaromen bekommt.",
    "Geriebene Karotte und Knollensellerie mit anbraten, dann das Tomatenmark zugeben und 1 bis 2 Minuten mitrösten, bis es dunkler wird.",
    "Mit Rotwein ablöschen, den Bratensatz vom Topfboden lösen und einkochen lassen, danach passierte und gestückelte Tomaten einrühren.",
    "Thymianblätter abzupfen und mit Lorbeerblättern und Oregano zur Soße geben, mit Salz und Pfeffer würzen.",
    "Bei niedrigster Stufe und geschlossenem Deckel etwa 60 Minuten köcheln lassen, zwischendurch umrühren, und vor dem Servieren die Lorbeerblätter entfernen."
  ],
  tipp: "Eine doppelte Menge kochen und portionsweise einfrieren, und als Low-Carb-Beilage eignen sich dünn gehobelte Zucchini oder Zucchini-Spaghetti statt Nudeln."
},
{
  id: "pizzateig-thermomix", name: "Pizzateig - Thermomix", cat: "veg", win: "we",
  time: 90, kh: 71, ok: false,
  sub: "Hefeteig, der im Mixtopf in zwei Minuten geknetet wird und eine Stunde zum Gehen braucht.",
  zut: [
    ["Olivenöl, nativ",30,"g","v"],
    ["Wasser",220,"ml","v"],
    ["Zucker",1,"TL","v"],
    ["Hefe, frisch",20,"g","m"],
    ["Mehl",400,"g","v"],
    ["Salz",1,"TL","v"],
    ["Belag für Pizza",1,"","s"]
  ],
  steps: [
    "Eine große Schüssel leicht einfetten.",
    "Wasser, Zucker, Hefe, Mehl, Olivenöl und Salz in den Mixtopf geben und 2 Minuten auf Teigstufe kneten, bis ein glatter, geschmeidiger Teig entsteht.",
    "Den Teig zu einer Kugel formen, in die vorbereitete Schüssel legen, abdecken und etwa 60 Minuten gehen lassen, bis sich das Volumen verdoppelt hat.",
    "Den Backofen auf 230 °C Ober-/Unterhitze vorheizen und ein Backblech mit Backpapier belegen.",
    "Den Teig auf dem Backpapier formen: Mit den Fingerspitzen von der Mitte zu den Rändern drücken, dabei einen kleinen Rand hochziehen, ohne den Teig zu zerreißen.",
    "Den gewünschten Belag gleichmäßig verteilen und die Pizza 20 bis 25 Minuten backen, bis der Rand goldbraun ist."
  ],
  tipp: "Den Teig am Vortag im Kühlschrank gehen lassen, dann wird er aromatischer und lässt sich besser dehnen; vor dem Formen etwa 30 Minuten bei Raumtemperatur ruhen lassen."
},
{
  id: "kaesefondue-klassisch", name: "Käsefondue klassisch", cat: "veg", win: "we",
  time: 25, kh: 7, ok: false,
  sub: "Greyerzer und Emmentaler werden im Weißwein geschmolzen und mit Speisestärke und Kirschwasser gebunden, damit die Käsemasse glatt bleibt.",
  zut: [
    ["Knoblauch",1,"","g"],
    ["Käse, Greyerzer",400,"g","m"],
    ["Käse, Emmentaler",200,"g","m"],
    ["Weißwein, trocken",300,"ml","v"],
    ["Speisestärke",1,"EL","v"],
    ["Kirschwasser",2,"EL","v"],
    ["Muskat",1,"Prise","v"],
    ["Pfeffer, schwarz",1,"Prise","v"],
    ["Baguette",400,"g","v"]
  ],
  steps: [
    "Den Knoblauch halbieren und die Innenwand des Caquelons damit gründlich einreiben.",
    "Den Käse fein reiben und mit der Speisestärke vermischen, damit er später nicht klumpt.",
    "Den Wein bei mittlerer Hitze erhitzen, bis er leicht simmert und sich kleine Bläschen am Rand bilden, aber nicht kochen.",
    "Den Käse esslöffelweise in den Wein geben und jeweils warten, bis er geschmolzen ist, dabei ständig in Achtern rühren.",
    "Kirschwasser, Muskat und Pfeffer unterrühren und die Masse bei niedriger Hitze etwa 5 Minuten cremig köcheln lassen, ohne dass sie richtig kocht.",
    "Das Baguette in mundgerechte Würfel schneiden, auf Gabeln spießen und das Fondue auf dem Rechaud bei kleiner Flamme servieren."
  ],
  tipp: "Wird die Masse zu dick, mit einem Schluck warmem Wein glattrühren, und als Low-Carb-Alternative zum Brot eignen sich blanchierte Brokkoliröschen, Paprikastreifen und Radieschen."
},
{
  id: "roesti-cheeseburger", name: "Rösti-Cheeseburger", cat: "veg", win: "we",
  time: 30, kh: 58, ok: false,
  sub: "Zwei Drillings-Rösti mit geschmolzenem Käse zwischen sich ersetzen das Fleisch und ergeben einen knusprigen Burger.",
  zut: [
    ["Kartoffeln, Drillinge",500,"g","g"],
    ["Zwiebel",2,"","g"],
    ["Mehl, Type 550",50,"g","v"],
    ["Salz",1,"TL","v"],
    ["Muskat",1,"Prise","v"],
    ["Öl, Raps",3,"EL","v"],
    ["Raclettekäse",4,"","m"],
    ["Burger Buns",4,"","v"],
    ["Feldsalat",100,"g","g"],
    ["Mayonnaise",4,"EL","m"]
  ],
  steps: [
    "Kartoffeln schälen und grob raspeln, Zwiebeln fein würfeln, anschließend Kartoffeln und Zwiebeln mit Mehl, Salz und Muskat gründlich vermischen; hat sich viel Flüssigkeit abgesetzt, diese vorher abgießen, sonst zerfallen die Rösti.",
    "Die Masse in acht gleich große Portionen zu je etwa 2 EL teilen.",
    "Öl in einer großen, guten Pfanne bei mittlerer bis hoher Hitze erhitzen und jeweils eine Portion mit einem flexiblen Pfannenwender flach drücken; zwei oder vier Rösti gleichzeitig braten, nicht drei.",
    "Jede Rösti von beiden Seiten ca. 4 bis 5 Minuten goldbraun braten, dabei die Hitze reduzieren, sobald sie zu dunkel wird.",
    "Je einen Käsescheibe auf eine Rösti legen, eine zweite Rösti darauflegen, den Doppel-Rösti einmal wenden und braten, bis der Käse geschmolzen ist.",
    "Die Buns aufschneiden und im Toaster rösten, die Unterseiten mit Mayonnaise bestreichen und mit Feldsalat belegen.",
    "Die Doppel-Rösti auf die Unterseiten legen, die Oberhälften aufsetzen und sofort servieren."
  ],
  tipp: "Für eine Low-Carb-Variante die Buns weglassen, die Doppel-Rösti auf Salatblättern anrichten und mit Kräutersoße servieren."
},
{
  id: "rinderbaeckchen-rotwein", name: "Butterzarte Rinderbäckchen in kräftiger Rotweinsoße", cat: "fleisch", win: "we",
  time: 210, kh: 9, ok: false,
  sub: "Drei Stunden im Ofen, dann zerfallen sie unter der Gabel.",
  zut: [
    ["Rinderbäckchen",1200,"g","f"],
    ["Zwiebel",2,"","g"],
    ["Karotte",2,"","g"],
    ["Knollensellerie",150,"g","g"],
    ["Knoblauch",3,"Zehen","g"],
    ["Tomatenmark",2,"EL","v"],
    ["Rotwein",500,"ml","v"],
    ["Rinderbrühe",400,"ml","v"],
    ["Thymian, frisch",4,"Zweige","g"],
    ["Rosmarin",2,"Zweige","g"],
    ["Lorbeerblätter",2,"","v"],
    ["Wacholderbeeren",4,"","v"],
    ["Butterschmalz",2,"EL","m"],
    ["Butter",30,"g","m"],
    ["Salz",1,"TL","v"],
    ["Pfeffer",0.5,"TL","v"]
  ],
  steps: [
    "Ofen auf 160 °C Ober- und Unterhitze vorheizen. Die Bäckchen von groben Sehnen und Silberhaut befreien, trocken tupfen, salzen und pfeffern.",
    "Butterschmalz in einem ofenfesten Bräter stark erhitzen und die Bäckchen rundum kräftig anbraten, bis sie eine dunkle Kruste haben. Herausnehmen.",
    "Zwiebeln, Karotten und Sellerie grob würfeln, im Bratfett 8 bis 10 Minuten rösten, bis sie Farbe nehmen. Knoblauch und Tomatenmark dazugeben und 2 Minuten mitrösten, bis das Tomatenmark dunkel wird.",
    "Mit einem Drittel des Rotweins ablöschen und fast ganz einkochen lassen. Mit dem restlichen Wein in zwei weiteren Schritten genauso verfahren — das gibt der Soße Tiefe und Farbe.",
    "Brühe angießen, Thymian, Rosmarin, Lorbeer und angedrückte Wacholderbeeren dazugeben, die Bäckchen wieder einlegen. Sie sollen zu zwei Dritteln in der Flüssigkeit liegen.",
    "Zugedeckt etwa 3 Stunden im Ofen schmoren, nach der Hälfte wenden. Fertig sind sie, wenn eine Gabel ohne Widerstand hineingleitet.",
    "Bäckchen herausnehmen und warm halten. Die Soße durch ein Sieb passieren, das Gemüse gut ausdrücken, und auf etwa 400 ml einkochen.",
    "Vom Herd nehmen, die kalte Butter in Stücken einrühren, mit Salz und Pfeffer abschmecken und die Bäckchen in der Soße servieren."
  ],
  tipp: "Am Vortag geschmort und in der Soße aufgewärmt schmecken sie noch besser; dazu passt ein Sellerie- oder Blumenkohlpüree, wer nicht auf Kohlenhydrate achtet, nimmt Kartoffelpüree oder Semmelknödel."
}
];
