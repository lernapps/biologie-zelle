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

Eine Seite = eine Kompetenz. Abschnitte mit gleichen ids: `einstieg` (etwas ansehen oder zuordnen, vor der Erklärung),
`erklaerung`, `uebung` (Pflicht, Rückmeldung je Fehler), optional `versuch` (Anleitung für Klasse oder Zuhause mit
Sicherheitshinweis). Höchstens 350 Wörter Lesetext je Seite. Kapitel enden mit einem Rückblick. Mikrofoto-Seiten zeigen
die Zoom-Größenleiste (`mikroskop`, `praeparat`, `tierzelle-pflanzenzelle`, `ebenen`), `kennzeichen` nicht.
Keine Rahmenhandlung; wiederkehrendes Bild ist die Zoom-Größenleiste.

## Terminology

Begriffe wie KMK 2024 und Lernlandkarte: Zelle, Gewebe, Organ, Organsystem, Organismus, Zellmembran, Zellplasma,
Zellkern, Zellwand, Vakuole, Chloroplast, Fotosynthese, Zellatmung (mit f). Angepasstheit, nicht „Anpassung" (Merkmal).
Sechs Kennzeichen des Lebendigen (festgelegt vom Orchestrator für das ganze Epic): Bewegung, Reizbarkeit, Stoffwechsel,
Wachstum und Entwicklung, Fortpflanzung, Aufbau aus Zellen. „Reizbarkeit" heißt: reagiert auf Reize wie Licht oder
Berührung. Ein Lebewesen zeigt alle Kennzeichen, wenigstens in einem Abschnitt seines Lebens.
Experiment: Vermutung, Variable, Kontrolle, Ergebnis. Einheiten mit Leerzeichen: 0,1 mm, 10 µm, 37 °C; Dezimalkomma.
„Du"-Anrede, einfache Sprache. Fachwörter auf jeder Seite beim ersten Vorkommen erklären und ins Glossar.
Nur Deutsch. Keine Sprachausgabe.

## Exercise patterns

- Prüfen am Fall: `multiple-choice`/`true-false`, Grund je Antwort; Daten `src/data/dinge.yaml`.
- Teile benennen: `labelled-figure` + `matching` Teil ↔ Aufgabe; Daten `src/data/teile.yaml`.
- Schritte ordnen: `ordering` (ordering+ vermerkt; heute das einfache `ordering`); Daten `src/data/schritte.yaml`.
- Fehler finden: `multiple-choice` mit Bild als `material`.
- Vergleichen: `table` Vergleichsschema Tierzelle/Pflanzenzelle; Daten `src/data/zelltypen.yaml`.
Falsche Antworten haben je einen eigenen Hinweis mit typischer Fehlvorstellung („Pflanzen leben nicht", „Tierzellen
haben keinen Kern").

## Figures

Bilder in `src/images/`; jedes fremde mit Quelle, Urheber, Lizenz, Link (Medienübersicht). Erlaubt: gemeinfrei, CC0,
CC BY, CC BY-SA. Fotos mindestens 1200 px breit, unter etwa 300 kB, Alternativtext sagt, was man sehen soll.
Zeichnungen: Fable-Agent, SVG, CC BY-SA 4.0, Urheber Oliver Jägle, kein Text im SVG (Beschriftung über
`labelled-figure`), unten rechts ca. 35 Einheiten frei fürs Lizenz-Abzeichen, Kontrast mindestens 4,5:1.
Zoom-Größenleiste: wiederkehrendes Bild, Stufen cm | mm | µm, feste Farben je Stufe: cm #B85400 (Orange), mm #1F6FB2 (Blau), µm #7A3E9D (Violett), nm #1A7F54 (Grün, gestrichelt, kommt in
K3); Strichmarken cm=3 große, mm=6 mittlere, µm=10 feine, nm=Punkte; Dateien `src/images/zoom-leiste-{cm,mm,um}.svg`, die
aktive Stufe ist gefüllt, Zeiger darüber. Komponente `MikroskopZoom` mit vorgerenderter Bildfolge. 3D: Zelle als GLB in `assets/3d/`.
Keine Organ-Fotos von Tieren; Treppe der Ebenen an einer Pflanze mit Fotos und am Menschen als Zeichnung.

## Sources

Lernlandkarte, Auftrag #403, Regeln #417, KMK 2024 (nur Stichwörter geprüft), Klexikon/MiniKlexikon für Sprachniveau und
Bildquellen (kein Satz übernommen). Weitere Fakten nur aus Behörden, Lehrbüchern, Fachgesellschaften, mit Link.
Fakten übernehmen, keine Sätze. Fachlich geprüft durch den Fachprüfer vor Veröffentlichung.

## Adding a chapter or round

1. Kapitel 3 (9-10): `src/<kapitel>/chapter.yaml` und Seiten für `bakterienzelle`, `vermehrung-der-bakterien`, `viren`,
   Kapitel in `src/app.yaml` eintragen.
2. Zoom-Größenleiste um die Stufe nm erweitern; `src/data/zelltypen.yaml` um Bakterienzelle und Virus ergänzen.
3. Viren an den sechs Kennzeichen prüfen (Kapitel 1).
4. Übungen aus den Mustern, Bilder mit Nachweis, `npx --no -- lernapps check`, Commit auf `increment/9-10`.

## Rules learned from mistakes

- Commons und Wikipedia sperren schnelle Abfragen (HTTP 429): eigener User-Agent, eine Anfrage nach der anderen, 1-2 s Pause,
  Vorschau über `Special:FilePath/<Datei>?width=1200`, jedes Bild vor dem Einbau ansehen.
