---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer "Die Zelle: Zoom ins Lebendige" (Repo `biologie-zelle`, Strang `biologie/zellen`, Issue lernapps/apps#403,
Epic #417). Regeln des Epics: `.epic/regeln.md`. Welle 1 baut nur Stufe 5-6; Kapitel 3 (9-10) kommt als Inkrement.

## Curriculum

Biologie, Gymnasium Sekundarstufe I, Klasse 5-6 (Welle 1). Orientierung: KMK-Bildungsstandards Biologie MSA 2024
(https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2024/2024_06_13-WeBiS_Biologie_MSA.pdf): Strang
„Lebewesen bestehen aus Zellen", Kompetenz E 1.2 „mikroskopieren sachgerecht". Die Reihenfolge gibt die Lernlandkarte
(`https://lernapps.net/apps/map/biologie.json`), nicht ein Lehrplan.

## Competencies

Kapitel `leben-unter-dem-mikroskop` (Kapitel 1):
- `kennzeichen-des-lebendigen`: „Ich kann an den Kennzeichen des Lebendigen erklären, ob etwas ein Lebewesen ist." Seite `kennzeichen`.
- `mikroskopieren`: „Ich kann die Teile eines Lichtmikroskops benennen und ein Präparat damit scharf einstellen." Seite `mikroskop`.
- `praeparat-und-zeichnung`: „Ich kann ein einfaches Frischpräparat herstellen und davon eine beschriftete Zeichnung anfertigen." Seite `praeparat`.

Kapitel `von-der-zelle-zum-organismus` (Kapitel 2):
- `tierzelle-pflanzenzelle`: „Ich kann Tier- und Pflanzenzellen an Zellmembran, Zellplasma, Zellkern, Zellwand, Vakuole und Chloroplasten unterscheiden." Seite `tierzelle-pflanzenzelle`.
- `organisationsebenen`: „Ich kann an einem Beispiel die Ebenen Zelle, Gewebe, Organ, Organsystem und Organismus ordnen." Seite `ebenen`.

Übungs-ids stehen je Seite im Abschnitt `uebung` der Seitendatei.

## Content structure

Eine Seite = eine Kompetenz. Seitendateien: `src/leben-unter-dem-mikroskop/{kennzeichen,mikroskop,praeparat}.yaml`,
`src/von-der-zelle-zum-organismus/{tierzelle-pflanzenzelle,ebenen}.yaml`. Abschnitte mit festen ids: `einstieg` (etwas
ansehen, vor der Erklärung), dann sprechende ids je Seite (z. B. `teile`, `ausprobieren`, `zeichnen`, `vergleich`,
`pflanze`, `mensch`), `versuch` (nur `praeparat`: Anleitung mit Sicherheitshinweis), `uebung` (Pflicht), `rueckblick`
(letzte Seite eines Kapitels, ein `note`-Kasten „Das kannst du jetzt"). Höchstens 350 Wörter Lesetext je Seite und höchstens 4
Textblöcke (Definitionen zählen mit) hintereinander: Bild, Tabelle oder Aufgabe dazwischen. Fachwörter stehen als
`definition` vor ihrem ersten Gebrauch auf der Seite. Es gibt keine Datendateien in `src/data/`: alle Übungen stehen in der Seitendatei.
Die Zoom-Größenleiste (`zoom-leiste-{cm,mm,um}.svg`, aktive Stufe = Zeiger) steht auf `mikroskop`, `praeparat`,
`tierzelle-pflanzenzelle`, `ebenen`, nicht auf `kennzeichen`. Keine Rahmenhandlung. `scope` ist nicht gesetzt.

## Terminology

Begriffe wie KMK 2024 und Lernlandkarte: Zelle, Gewebe, Organ, Organsystem, Organismus, Zellmembran, Zellplasma,
Zellkern, Zellwand, Vakuole, Chloroplast, Fotosynthese, Zellatmung (mit f). Angepasstheit, nicht „Anpassung" (Merkmal).
Sechs Kennzeichen des Lebendigen (festgelegt vom Orchestrator für das ganze Epic): Bewegung, Reizbarkeit, Stoffwechsel,
Wachstum und Entwicklung, Fortpflanzung, Aufbau aus Zellen. „Reizbarkeit" heißt: reagiert auf Reize wie Licht oder
Berührung. Ein Lebewesen zeigt alle Kennzeichen, wenigstens in einem Abschnitt seines Lebens.
Experiment: Vermutung, Variable, Kontrolle, Ergebnis. Einheiten mit Leerzeichen: 0,1 mm, 10 µm, 37 °C; Dezimalkomma.
„Du"-Anrede, einfache Sprache. Fachwörter auf jeder Seite beim ersten Vorkommen erklären und ins Glossar.
Nur Deutsch. Keine Sprachausgabe.

## Structure and function (Nachtrag 7, vor allen anderen Regeln)

Zu jedem Teil, das eine Seite zeigt oder nennt, steht im Text Bau, Aufgabe und Grund („weil …, darum …"), kindgerecht mit
Vergleich aus dem Alltag, **vor** jeder Übung dazu. Einstieg und Übungen fragen keinen Zusammenhang, den die Seite nicht vorher
erklärt hat. Mindestens eine Übung je Seite schließt an einem neuen Fall von Bau auf Aufgabe oder umgekehrt
(`tasthaare`, `muenze`, `ohne-deckglas`, `topfpflanze`, `herzmuskel`). Die Tabelle Teil | Bau | Funktion | Grund | Stelle im Text |
Übung liegt in `.vibe/research/struktur-funktion.md` und wird bei jedem neuen Teil ergänzt. Tabellen im Text haben höchstens drei
Spalten („Teil und Bau", „Aufgabe", „Warum so gebaut?").

## Exercise patterns

Jede Seite endet mit `uebung`, 4-6 Aufgaben, gemischte Typen (mindestens ein `matching` mit `distractors` oder eine `number`),
mindestens die Hälfte Anwenden, Erklären oder Deuten (Nachtrag 4). Falsche Optionen sind echte Kinder-Fehlvorstellungen, ähnlich
lang wie die richtige und im Ton gleich; die Position der richtigen Option wechselt. Jede falsche Option hat ein `info`.
- Beobachtung deuten / Fehler finden: `single-choice` oder `multiple-choice` mit Foto oder Zeichnung als `material`, z. B.
  `praeparat` → `kreise-deuten`, `fleck-ort`, `zeichenfehler`; `tierzelle-pflanzenzelle` → `tom-kern`.
- Vorhersage / Fall: `kennzeichen` → `keimling`, `hefe-teig`, `fremdes-ding`; `tierzelle-pflanzenzelle` → `kartoffel-gruen`, `zelle-bestimmen`;
  `ebenen` → `moehre`, `raupen-folge`; `mikroskop` → `zu-dunkel`, `nichts-erkennbar`, `ben-protokoll`.
- Regel auf Daten anwenden: `kennzeichen` → `lebewesen-zaehlen` (`number` mit Tabelle als `material`).
- Teile benennen: `labelled-figure` (Legende) in der Erklärung, in der Aufgabe `matching` mit `pairsFrom: material`,
  `legend: false` und `distractors`: `mikroskop` → `teile-benennen`, `tierzelle-pflanzenzelle` → `pflanzenzelle-benennen`.
- Versuch planen (Vermutung, Variable, Kontrolle, Ergebnis): `praeparat` → `versuch-planen` (`matching`).
- Ebenen ordnen und zuordnen: `ebenen` → `ebenen-ordnen` (`ordering`, ordering+ vermerkt), `beispiele-ebenen` (`matching`).
- Rechnen mit Größen: `zellen-im-sichtfeld`, `echte-laenge`, `zellen-pro-mm`.
Typische Fehlvorstellungen: „Pflanzen reagieren nicht auf Licht", „Tierzellen haben keinen Kern", „grün = Pflanzenzelle",
„Wachsen und Bewegen genügt für Leben", „Gewebe = Organ", „stärkere Vergrößerung zeigt mehr".

## Figures

Eigene Zeichnungen (Fable-Agent, SVG, CC BY-SA 4.0, Urheber Oliver Jägle, kein Text im SVG, unten rechts ca. 35 Einheiten frei,
Beschriftung über `labelled-figure` mit Marken): `src/images/` `kerze`, `mikroskop-schema`, `zoom-leiste-{cm,mm,um}`,
`zwiebel-{4x,10x,40x}` (nur Vorlage, derzeit nicht eingebaut), `zeichnung-gut`, `zeichnung-fehler`, `zelle-pflanze` (2D, für `matching` und `ebenen`), `pflanze-{2-gewebe,3-blatt,4-spross,5-pflanze}`. Körperumriss `koerper-umriss`, `koerper-verdauung-mit-umriss`:
kopiert aus lernapps/biologie-koerper (Herkunft im Dateikopf), nicht ändern.
Fotos (Wikimedia Commons, Quelle mit Link und Urheber in `source`): `zwiebel-40x-foto.jpg` (loganrickert, CC BY 2.0),
`mundschleimhaut.jpg` (Mulletsrokk, CC BY-SA 3.0); beide verkleinert, mindestens 1200 px breit, unter 300 kB. Fotos ohne
Maßstab nennen keine Maßangabe in der Bildunterschrift.
Zoom-Größenleiste: wiederkehrendes Bild, Stufen cm | mm | µm | nm, feste Farben je Stufe: cm #B85400, mm #1F6FB2, µm #7A3E9D,
nm #1A7F54 (blass, gestrichelt, kommt in K3); Strichmarken cm=3 große, mm=6 mittlere, µm=10 feine, nm=Punkte; Zeiger über der
aktiven Stufe. Komponente `MikroskopZoom` (`src/components/`, zeichnet die Zwiebelhaut selbst, ohne Bilddateien,
Logik und Test in `MikroskopZoom.ts` und `.test.ts`; Objektive 4×, 10×, 40×, Okular 10×, Sichtfeld 18 mm / Objektiv).
3D (Option `model` von `labelled-figure`, Marker mit `node`): `src/models/{pflanzenzelle,tierzelle}.glb` mit `.yaml` (Nachweis), Poster `src/images/zelle-3d-poster-{pflanze,tier}.jpg`; `three@0.187.0` als devDependency. Knoten Pflanze: Zellwand, Zellmembran, Zellplasma, Vakuole, Zellkern, Chloroplast_1 bis _6; Tier: Zellmembran, Zellplasma, Zellkern, Mitochondrien. Die Übung zum Benennen bleibt `matching` auf der 2D-Zeichnung.
Keine Organ-Fotos von Tieren. Hohe Bilder (Körperumriss) möglichst klein halten.

## Sources

Lernlandkarte, Auftrag #403, Regeln #417, KMK 2024 (nur Stichwörter geprüft), Klexikon/MiniKlexikon für Sprachniveau und
Bildquellen (kein Satz übernommen). Weitere Fakten nur aus Behörden, Lehrbüchern, Fachgesellschaften, mit Link.
Fakten übernehmen, keine Sätze. Fachlich geprüft durch den Fachprüfer vor Veröffentlichung.

## Adding a chapter or round

1. Kapitel 3 (9-10): `src/<kapitel>/chapter.yaml` und Seiten für `bakterienzelle`, `vermehrung-der-bakterien`, `viren`,
   Kapitel in `src/app.yaml` eintragen.
2. Zoom-Größenleiste um die Stufe nm erweitern; `src/data/zelltypen.yaml` um Bakterienzelle und Virus ergänzen.
3. Viren an den sechs Kennzeichen prüfen (Kapitel 1).
4. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt. Übungen aus den Mustern (mindestens die Hälfte Anwenden, Erklären oder Deuten; falsche Antworten aus echten Fehlvorstellungen), Bilder mit Nachweis, `npx --no -- lernapps check`, Commit auf `increment/9-10`.

## Rules learned from mistakes

- Commons und Wikipedia sperren schnelle Abfragen (HTTP 429): eigener User-Agent, eine Anfrage nach der anderen, 1-2 s Pause,
  Vorschau über `Special:FilePath/<Datei>?width=1200`, jedes Bild vor dem Einbau ansehen.

## Bildnachweis und Tabellen (Tooling 0.26)

- Jedes Bild hat `source`, `author` und `licence`. `licence` ist nur die SPDX-Kennung (`CC-BY-SA-4.0`, `CC-BY-2.0`), den Urheber
  nennt `author` (eigene Zeichnungen: Oliver Jägle). Den Hinweis „verkleinert“ trägt `source`. Modelle: Nachweis in `src/models/<name>.yaml`.
- Tabellen dürfen auf 360 px nicht breiter als die Seite sein: höchstens drei Spalten mit kurzen Wörtern. Was Platz braucht
  (Bau, Aufgabe, Warum), steht als Liste im Text.
- 3D-Modelle: Die Marker sitzen selbst auf dem Teil (`node`). `x`/`y` gelten nur für das Poster, das auch eine Zeichnung sein darf.
- Mehrfachauswahl: Jede `info` sagt etwas Wahres über die Option selbst, kein „richtig“ oder „falsch“.

## Aufgaben je Seite (Stand der ersten Version)

| Seite | Aufgaben (id, Art) |
|---|---|
| kennzeichen | `lebewesen-auswahl` (Mehrfachauswahl), `kennzeichen-zuordnen` (Zuordnung mit Ablenkern), `lebewesen-zaehlen` (Zahl), `hefe-teig` (Mehrfachauswahl), `keimling`, `tasthaare` (Bau → Aufgabe) |
| mikroskop | `teile-benennen` (Zuordnung), `zellen-im-sichtfeld` (Zahl), `zu-dunkel`, `objektiv-erkennen` (Zahl), `muenze` (Bau → Folge) |
| praeparat | `kreise-deuten`, `fleck-ort`, `ohne-deckglas` (dickes Stück statt Häutchen), `versuch-planen` (Zuordnung), `zeichenfehler` (Mehrfachauswahl), `echte-laenge` (Zahl) |
| tierzelle-pflanzenzelle | `pflanzenzelle-benennen` (Zuordnung), `tom-kern`, `kartoffel-gruen`, `topfpflanze` (Bau → Aufgabe), `zellen-pro-mm` (Zahl) |
| ebenen | `ebenen-ordnen` (Reihenfolge), `beispiele-ebenen` (Zuordnung), `moehre`, `herzmuskel` (Bau → Aufgabe) |

Jede Seite endet mit einem Block `ausblick` bzw. `rueckblick`. Der Abschnitt `pflanzenteile` auf `tierzelle-pflanzenzelle` erklärt alle Zellteile
als Liste mit Bau, Aufgabe und „Warum so?“. Kapitel 3 (Bakterien, Viren) ist nicht gebaut.
