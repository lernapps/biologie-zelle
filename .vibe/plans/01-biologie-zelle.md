---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 7, explainer-readable-without-js: 1, usable-at-360px: 1 }
---

# Plan: biologie-zelle, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-08. Explore, Plan, Code, Commit.*

## Goal

Lernende (Klasse 5-6, Welle 1) prüfen am Beispiel, was lebt, bedienen ein virtuelles Mikroskop, stellen ein
Zwiebelhaut-Präparat her und zeichnen es, vergleichen Tier- und Pflanzenzelle und ordnen Zelle, Gewebe, Organ,
Organsystem und Organismus. Ein Zoom mit Größenleiste zeigt immer, wo man gerade ist.

## Key decisions

- Archetyp `explainer`: Lernende lesen Seiten, sehen Bilder und üben dazwischen; das Mikroskop ist eine Vue-Komponente.
  Kann: Texte, Bilder, Tabellen, 6 Fragetypen, Komponenten, Glossar. Kann nicht: Zeitgeber, Spiel, eigene Farben.
  `interactive` passt nicht, weil die Seiten erklären.
- Die Welle baut nur Stufe 5-6 (Regeln Abschnitt 1).
- Kennzeichen des Lebendigen (Orchestrator, gilt für das ganze Epic): Bewegung, Reizbarkeit, Stoffwechsel, Wachstum und
  Entwicklung, Fortpflanzung, Aufbau aus Zellen. „Reizbarkeit" mit Erklärung („reagiert auf Reize wie Licht oder
  Berührung"). Regel: Ein Lebewesen zeigt alle Kennzeichen, wenigstens in einem Abschnitt seines Lebens.
- Zoom-Leiste nur auf Seiten mit Größenbezug: mikroskop, praeparat, tierzelle-pflanzenzelle, ebenen; nicht auf kennzeichen.
- Kein `scope` in app.yaml: kein `open-task`, kein eigenes Material der Lehrkraft; optional laut structure.md.
- Vorlagen vor eigenen Zeichnungen (Nachtrag 3), geprüft am 2026-12-08: (a) Tier- und Pflanzenzelle: LadyofHats `Animal cell structure en.svg` und `Plant cell structure-en.svg` (gemeinfrei) geöffnet und angesehen: viel zu detailliert für Klasse 5-6 (Golgi, ER, Ribosomen, Geißel), Beschriftung englisch und fest eingebaut; nicht übernommen, die eigenen Schemata zeigen nur die geforderten Teile. (b) Mikroskop: das Commons-Foto `Optical microscope nikon alphaphot.jpg` (gemeinfrei) trägt eingebrannte Nummern 1-9, eine Nikon-Marke und ist ein Binokular, nicht übernommen; eine beschriftete Zeichnung habe ich nicht gefunden (Commons sperrte die Suche mit HTTP 429), darum eigene Zeichnung. (c) Körperumriss und Verdauung: aus lernapps/biologie-koerper übernommen. (d) Pflanzentreppe: kein Foto-Satz gefunden, darum eigene Zeichnungen (Foto-Blattzelle von Commons war ein Elektronenmikroskopbild, nicht für Klasse 5-6).
- Nachweis in der Medienübersicht: Die Seite zeigt nur das Feld `licence`, nicht `source`. Umgehung: Urheber im Feld `licence` (z. B. „CC-BY-2.0, loganrickert, verkleinert"). TODO(app-templates): Medienübersicht soll `source` zeigen.
- 3D (Nachtrag 5): Freie Modelle geprüft: NIH 3D (Suche liefert 404), Smithsonian 3D (403), Sketchfab (Suche erreichbar, Download braucht Konto: nicht möglich). Darum baut Fable beide Zellen (Schema, CC BY-SA 4.0).
- Musterseite ist `mikroskop` (nicht `kennzeichen`): sie trägt Zoom-Leiste und MikroskopZoom. Name, Farben, Stufen der Leiste
  mit der Musterseite melden.

- Entscheidung des Menschen (über den Orchestrator, 2026-12-12): Die Apps der ersten Runde bleiben vorerst so, wie sie sind. Kein Merge, keine weiteren Änderungen an `work`, bis der Orchestrator sich meldet. Stand: Commit 8d56884, CI grün.

## Notes

- Strang: `biologie/zellen` („Lebewesen bestehen aus Zellen"). Welle 1 = Stufe 5-6. Inhalt kommt vom Auftrag #403
  (Orchestrator), deckt diese Kompetenzen der Karte (map/biologie.json, geladen 2026-12-08):
  - Kapitel 1 „Leben unter dem Mikroskop": `kennzeichen-des-lebendigen` (Schritt 1), `mikroskopieren` (1),
    `praeparat-und-zeichnung` (2, braucht mikroskopieren).
  - Kapitel 2 „Von der Zelle zum Organismus": `tierzelle-pflanzenzelle` (3, braucht kennzeichen + praeparat),
    `organisationsebenen` (4).
  - Kapitel 3 (`bakterienzelle`, `vermehrung-der-bakterien`, `viren`, 9-10) kommt später als Inkrement.
  - Kein Baustein von außen nötig: alle Voraussetzungen stehen im Explainer. Keine Sammel-Wiederholung nötig.
- Didaktik: erst beobachten, dann erklären. Zoom mit Größenleiste (cm, mm, µm), virtuelles Mikroskop als Komponente,
  Vergleichsschema Tierzelle/Pflanzenzelle wächst mit. Bewerten am Fall: kein Kapitel hier verlangt es.
- Archetyp: `explainer` (Seiten mit Erklärung, Bildern und Übungen dazwischen; Komponente für das Mikroskop).
- Übungsmuster (Referenz Biologie): Teile und Funktionen = `labelled-figure` + `matching`; Klassifizieren =
  `multiple-choice`; Reihenfolge/Ebenen = `ordering` (ordering+ bei Organisationsebenen und Präparieren in Schritten);
  Zeichnen nach Regeln = Prüfliste `multiple-choice`/`true-false` mit Begründung.
- Bilder: siehe Bilderliste im Checkpoint „Recherche". Mikrofotos gemeinfrei/CC BY/CC BY-SA von Wikimedia Commons.
  Schemata, Zoom, Mikroskop-Modell: Fable-Agent (CC BY-SA 4.0, Urheber Oliver Jägle). 3D: Zelle-Modell als GLB in
  `assets/3d/`, vorgerenderte Ansichten (Regeln Abschnitt 5).

### Recherche (Stand 2026-12-08)

Quellen geöffnet: Lernlandkarte (map/biologie.json, Kompetenz-Texte), Auftrag #403, Regeln #417, Klexikon-API
(Artikel Zelle, Mikroskop, Zwiebel: Struktur und Sprachniveau; kein Satz übernommen). KMK-Bildungsstandards 2024:
Seite des IQB gefunden (https://www.iqb.hu-berlin.de/bista/subject/2024_06_13WeBiS_.pdf), den Volltext habe ich
nicht gelesen: **ungeprüft**. Fakten stammen vorerst aus der Karte; Faktenprüfung macht der Fachprüfer.

Pro Kompetenz: wie Lernende dahin kommen, welche Fehlvorstellung die Rückmeldung fängt:
- `kennzeichen-des-lebendigen`: sie prüfen Kerze, Feuer, Auto, Samen, Hefe an den Kennzeichen (Stoffwechsel, Reiz,
  Wachstum, Fortpflanzung, Bewegung, Zellen) und begründen. Fehler: „Was sich bewegt, lebt" (Wolke, Feuer), „Pflanzen leben nicht".
- `mikroskopieren`: sie benennen Teile am Bild, wechseln im virtuellen Mikroskop das Objektiv und stellen scharf.
  Fehler: mit dem starken Objektiv beginnen; Vergrößerung = Okular × Objektiv falsch rechnen.
- `praeparat-und-zeichnung`: sie ordnen die Schritte des Zwiebelhaut-Präparats (ordering+) und prüfen eine Zeichnung an Regeln
  (Bleistift, Umrisse, Beschriftungslinien, Titel, Vergrößerung). Fehler: Schattieren, Luftblasen als Zellen.
- `tierzelle-pflanzenzelle`: Zwiebelhaut und Mundschleimhaut nebeneinander, Vergleichsschema füllen (labelled-figure,
  matching). Fehler: „Tierzellen haben keinen Kern", Zellwand = Zellmembran.
- `organisationsebenen`: Treppe Zelle → Gewebe → Organ → Organsystem → Organismus an einem Beispiel ordnen (ordering+).
  Fehler: Gewebe und Organ verwechseln, Organ ohne Gewebe.

Scope: drin sind die 5 Bausteine 5-6; draußen: Zellkern-Zoom (#404), Stoffwechsel (#405), Bakterien/Viren (Inkrement 9-10).
Größen: cm, mm, µm. Nur Deutsch. Keine Fotos von Menschen als Ganzes; Mundschleimhaut-Mikrofoto ist erlaubt (nur #410-414 verbieten Menschen-Fotos), auf Wunsch des Orchestrators bestätigen.

#### Bilderliste (nur Metadaten von Commons geprüft; die Bilder selbst konnte ich wegen HTTP 429 noch **nicht ansehen**)

| Seite | Bild (Commons-Datei) | Urheber | Lizenz | Passt weil |
|---|---|---|---|---|
| Mikroskop (K1) | Optical microscope nikon alphaphot.jpg (1200×1817) | GcG (jawp) | gemeinfrei | Foto eines Schulmikroskops; Teile beschriften (labelled-figure) |
| Präparat (K1) | Onion Epidermis Cells W.M. 40x - 183.jpg und Geschwister (2560×1920) | loganrickert | CC BY 2.0 | echte Zwiebelhaut, 40×, OpenFlexure; Maßstab prüfen |
| Präparat (K1) | Zwiebel 100x jod.jpg (640×480, zu klein) | Zituba | gemeinfrei | Zwiebelhaut mit Iod, 100×; nur als Ersatz |
| Präparat/Vergleich (K1/K2) | Cells from a red onion epidermal peel.tif (998×698, unter 1200 px) | Adrian J. Hunter | CC BY-SA 3.0 | rote Zwiebel, Zellwand, Vakuole sichtbar |
| Vergleich (K2) | Cheekcells stained.jpg (2048×1536) | Mulletsrokk | CC BY-SA 3.0 | Mundschleimhautzellen, Kern gut sichtbar |
| Pflanzenzelle (K2) | Epidermal Cells of Plant Leaf..jpg (2048×1887) | Cltschirhart | CC BY-SA 3.0 | Epidermis eines Blatts, Zellwände |
| Gewebe (K2) | Under the microscope Esophagus.jpg (2100×2219) | Photograper09 | CC BY-SA 4.0 | Gewebe-Foto (Epithel); Lernende sehen: viele Zellen ergeben Gewebe |
| Organ (K2) | Leber Schaf.jpg (1703×1210) | Uwe Gille | CC BY-SA 3.0 | Organ als Foto; **eher nicht**: tierisches Organ ohne Schlachtbezug nur wenn der Orchestrator zustimmt |
| Schema (K2) | Animal cell structure en.svg | LadyofHats | gemeinfrei | Vorlage nur zur Orientierung; Schemata zeichnet der Fable-Agent selbst |

Lücken: Wasserpest (Elodea) mit Chloroplasten, beschriftetes Lichtmikroskop-Schema, Gewebe Pflanze (Blattquerschnitt),
Kerze/Lebewesen-Fotos für Kennzeichen (Tiere, Pflanzen, Hefe). Commons und Wikipedia sperrten die Abfragen (HTTP 429);
Suche muss ich später wiederholen. Zeichnungen (Zoom-Leiste, Zelle als Schema, Treppe, Mikroskop-Teile) beauftrage ich nach dem Plan beim Fable-Agenten.

### Prüfungen (Lernende Klasse 5, Fachprüfer Biologie), Funde und Änderungen

- Musterseite `mikroskop`, Lernenden-Prüfung: Zelle/µm ohne Erklärung, Größenleiste unverständlich, Fachwörter nach Gebrauch,
  Regler schwer, „40" dreifach, Übungen am Text. Geändert: Einstieg mit Haar-Vergleich, Bildunterschrift der Leiste,
  Definitionen vor Gebrauch, Regler mit Richtung, 10×10 als Beispiel, Übung am Modell.
- Ganze App, Fachprüfer (Lauf 1): Sachfehler (Zellwand „nur Pflanzen", Chloroplasten „nur Pflanzen", Zwiebel bildet keinen Zucker,
  Blatt macht „Zucker aus Licht", Lebewesen/Fortpflanzung einzeln, „Zellen nur mit Mikroskop"), Sicherheit im Versuch (Messer, Iod nur
  Klasse, Schutzbrille), Fachbegriffe Fotosynthese, Tubus/Revolver. Alles geändert.
- Ganze App, beide Prüfer (Lauf 1+2), Anspruch der Übungen (Nachtrag 4): rund 40 % mehr als Wiedergabe. Ersetzt: u. a. „Pflanzen
  sind keine Lebewesen (wahr/falsch)" → Keimling-Vorhersage; „Katze, Hefe, Bohne: wie viele Kennzeichen?" → Fremdes-Ding-Fall;
  „Tierzellen haben keinen Zellkern" → Foto deuten; „Ein Organ besteht nicht aus Geweben" → Blatt-Streitfall; „Wie viele Ebenen
  dazwischen?" → Atmungssystem-Fall; „Okular×Objektiv rechnen" (doppelt) → Zellen im Sichtfeld, echte Länge aus Zeichnung.
  Antwortpositionen gemischt. Lauf 2 (Fachprüfer): 27 Übungen, 74 % mehr als Wiedergabe, 37 % davon nicht trivial; danach weitere
  triviale ersetzt (Roboterhund, Keimling, Selin-Dunkelbild, Kontrolle, Mia-zu-dick, Zeichenfehler mit Regeln).
- Drei weitere Fachprüfer-Läufe nur über die Übungen (Lauf 3 und 4 nach `subject.md`): rund 10 von 25 Übungen trivial oder schwach; richtige
  Option fast immer an Platz 1 und die längste; Signalwörter (immer, nur, kaputt) in falschen Optionen; drei fachlich angreifbare Stellen
  (Feuer „Stoffwechsel ja", nichts-erkennbar widersprach dem Seitentext, „gleichmäßige Masse ohne Kammern"). Geändert: Auswahlfragen mit gleich
  langen, neutralen Optionen und gemischter Position (je 4× Platz 1, 2, 3), Übungen zu Fall, Foto deuten, Fehler im Protokoll, Tabellendaten,
  Versuchsplan (Vermutung, Variable, Kontrolle, Ergebnis), Fleck-Ort im Okular. Lauf 5 nicht gelaufen: Stand nach Lauf 4 plus diese Änderungen
  ist ungeprüft.
- 3D (Nachtrag 6 Ergänzung): Poster = Rendering der ersten Viewer-Ansicht (aus dem Betrachter aufgenommen, 4:3), Marker per Sichtprüfung bei 360 und
  1280 px, Knopf „3D-Modell laden" verdeckt bei 360 px keinen Marker; beide Modelle mit durchsichtiger Hülle in vier Drehungen im App-Betrachter
  geprüft (Innenteile von allen Seiten erkennbar, Farben durch die Hülle gedämpft); Zeichnungen stehen als eigene Abbildung daneben.
- Nicht durch mich lösbar (Plattform, gemeldet): Knopf „Lösung" nach dem ersten Fehlversuch, „Richtige Antwort" doppelt, Matching-Hinweis
  ohne Ort, Medienübersicht ohne Quelle/Link, Mehrfachauswahl verrät nach dem ersten Fehler die Lösung, Quellenband verdeckt Bildrand.
- Ungeprüft: Lauf auf echten Schul-Tablets; Fotos haben keinen Maßstab (Quelle nennt keinen); Mitochondrien nur in der Tierzelle.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Schnitt und Kandidaten passen. Mundschleimhaut-Mikrofoto ja. Kein Organ-Foto (Schafsleber); Treppe an Pflanze mit Fotos (Blattzellen, Blattgewebe, Blatt, Spross, Pflanze) und am Menschen als Zeichnung (Körperumriss aus #410, sobald da). Kerze: Zeichnung oder CC0-Foto. KMK-Volltext: kmk.org .../2024_06_13-WeBiS_Biologie_MSA.pdf. Commons: eigener User-Agent, 1-2 s Pause, Special:FilePath?width=1200, jedes Bild vor Einbau ansehen.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: (Auftrag lernapps/apps#403, Orchestrator in Rolle des Menschen) „Ich verstehe, dass alle Lebewesen aus Zellen bestehen, wie ich sie mit dem Mikroskop sichtbar mache, wie Zellen zu Geweben, Organen und Organismen zusammenarbeiten und wie Bakterien und Viren gebaut sind." Welle 1 baut nur Stufe 5-6.
- Learners: Biologie, Klasse 5-6, Gymnasium; kein Vorwissen über Zellen. (Auftrag: Stufen 5-6, 9-10; Welle 1 = 5-6)
- Model and focus: Zoom mit Größenleiste am Rand, virtuelles Mikroskop (Objektiv wechseln, scharf stellen, zeichnen) als Werkzeug; Vergleichsschema der Zelltypen wächst mit. Erst beobachten, dann erklären.
- Hurdles: Fehlvorstellungen mit eigenem Hinweis in der Rückmeldung (Regeln Abschnitt 4); Zwiebelhaut-Präparat und Mundschleimhaut als Versuche; Experiment: Vermutung, Variable, Kontrolle, Ergebnis.
- Content: aus Karte, KMK-Standards 2024 und geprüften Quellen; Bilder frei lizenziert (Regeln Abschnitt 5); Zeichnungen und 3D durch Fable-Agenten.
- Amount: 2 Kapitel (1 Leben unter dem Mikroskop, 2 Von der Zelle zum Organismus), 5 Bausteine. Kapitel 3 (9-10) später als Inkrement.
- Languages: nur Deutsch, einfache Sprache, „du" (Regeln Abschnitt 2).
- Look and feel: fixed by the archetype (Look der Runtime, ruhig wie ein Arbeitsblatt; Dark Mode folgt dem Gerät).
- Terms: Begriffe wie KMK 2024 und Karte (Zellmembran, Zellplasma, Zellkern, Zellwand, Vakuole, Chloroplast; Zellatmung mit f). Experiment: Vermutung, Variable, Kontrolle, Ergebnis.
- Finding the app: Zelle, Mikroskop, Zwiebelhaut, Tierzelle Pflanzenzelle, Organisationsebenen, Klasse 5 6 Biologie.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan. Kennzeichen: Bewegung, Reizbarkeit, Stoffwechsel, Wachstum und Entwicklung, Fortpflanzung, Aufbau aus Zellen. Zoom-Leiste nur auf mikroskop, praeparat, tierzelle-pflanzenzelle, ebenen. Musterseite mikroskop statt kennzeichen; Name, Farben, Stufen der Leiste mit der Musterseite melden.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->


**Seiten** (Reihenfolge nach `requires`; eine Kompetenz, eine Seite):

| Kap. | Seite (id) | Kompetenz | Öffnung / Wechsel / Belohnung |
|---|---|---|---|
| 1 Leben unter dem Mikroskop | `kennzeichen` Ist eine Kerze lebendig? | `kennzeichen-des-lebendigen` | Einstieg: Kerze, Auto, Samen, Hefe, Wolke zuordnen (lebt / lebt nicht) mit Grund; dann die Kennzeichen lesen; Übung: Fall prüfen. Belohnung: eigene Prüfliste. |
| | `mikroskop` Das Mikroskop kennenlernen | `mikroskopieren` | Einstieg: Teile am Foto benennen (labelled-figure, matching); dann virtuelles Mikroskop: Objektiv wechseln, scharf stellen, Vergrößerung = Okular × Objektiv. |
| | `praeparat` Zwiebelhaut sehen und zeichnen | `praeparat-und-zeichnung` | Einstieg: Zwiebelhaut-Foto 40×; Schritte des Präparats ordnen (ordering+); Zeichenregeln an einer Zeichnung prüfen (Fehler finden). Belohnung: Zeichnung nach Regeln. Anleitung für Klasse/Zuhause (Iod nur mit Lehrkraft). |
| 2 Von der Zelle zum Organismus | `tierzelle-pflanzenzelle` Zwiebelhaut und Mundschleimhaut | `tierzelle-pflanzenzelle` | Einstieg: zwei Mikrofotos nebeneinander („Was fällt auf?"); Vergleichsschema füllt sich; Teile benennen (labelled-figure + matching); Fehlvorstellung „Tierzellen haben keinen Kern". |
| | `ebenen` Zelle, Gewebe, Organ, Organismus | `organisationsebenen` | Einstieg: Treppe an der Pflanze mit Fotos (Blattzellen → Blattgewebe → Blatt → Spross → Pflanze), dann am Menschen (Zeichnung, Körperumriss aus #410 sobald da); ordering+ zum Ordnen. |

Kein Baustein von außen: keine Recap-Seite. Zusätzlich: Seite „Medienübersicht" (Runtime), Glossar, Tutor-Seiten (Runtime).
Geschichte: keine feste Rahmenhandlung (Klasse 5-6: ein Ort/Aufgabe genügt); wiederkehrendes Bild ist der **Zoom mit Größenleiste** am Rand jeder Seite (cm → mm → µm).

**Muster** (Name · Kompetenzart · Form · Beispiel · Daten):
- `Prüfen am Fall` · beurteilen · `multiple-choice`/`true-false` mit Grund je Antwort · „Kerze: bewegt sich, wächst, braucht Sauerstoff – lebt sie?" · `data/dinge.yaml` (Ding, Kennzeichen erfüllt).
- `Teile benennen` · benennen · `labelled-figure` + `matching` Teil ↔ Aufgabe · Mikroskop, Zelle · `data/teile.yaml`.
- `Schritte ordnen` · ordnen · `ordering` (heute; ordering+ wenn veröffentlicht) · Präparat herstellen, Ebenen · `data/schritte.yaml`.
- `Fehler finden` · prüfen · `multiple-choice` am Bild (Zeichnung mit Fehlern als `material`).
- `Vergleichen` · unterscheiden · `table` Vergleichsschema Tierzelle/Pflanzenzelle, wächst von Seite zu Seite · `data/zelltypen.yaml`.

**Figuren** (alle Zeichnungen: Fable-Agent, SVG, CC BY-SA 4.0, Urheber Oliver Jägle, keine Texte im SVG, Beschriftung über `labelled-figure`): Zoom-Größenleiste (cm, mm, µm, wiederkehrend, feste Farben pro Stufe), Kerze, Mikroskop-Teile (Schema), Zelle Tier und Pflanze (Schema mit nummerierten Marken), Treppe der Ebenen, Mensch-Ebenen (Zeichnung). Fotos: siehe Bilderliste. 3D: Zelle als GLB in `assets/3d/` mit vorgerenderten Ansichten (Regler dreht), erst nach der Musterseite; melde „ordering+" und 3D-Betrachter dem Orchestrator.

**Komponente** `MikroskopZoom` (einzige): Lernende wählen Objektiv (4×, 10×, 40×), drehen den Schärferegler und sehen das vorgerenderte Bild (scharf/unscharf, Zwiebelhaut Fotofolge); Größenleiste zeigt die Stufe. Prüft: erst Objektiv klein, dann scharf stellen; gibt Vergrößerung aus. Kann nicht: eigenes Präparat, Zeichnen im Browser. Warum kein Block: Regler mit Zustand. Text ohne JavaScript: Beschreibung und Bildfolge. Es ist keine Pflichtübung (Frage daneben).

**Wie ein späterer Agent Kapitel 3 ergänzt:** Datei `chapter.yaml` im neuen Kapitelordner; Zoom-Größenleiste um die Stufe nm erweitern; `zelltypen.yaml` um Bakterienzelle und Virus ergänzen.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] (skipped: Orchestrator hat die Musterseite auf 'mikroskop' geändert; die Seite kennzeichen kommt als normale Seite danach) Musterseite K1 'kennzeichen' (Ist eine Kerze lebendig?): Fable-Agent zeichnet Zoom-Größenleiste (cm-mm-µm) und Kerze; Seite mit Einstieg (Dinge zuordnen), Kennzeichen, Pflichtübung mit Rückmeldung je Fehler; data/dinge.yaml; Glossar; Lernenden-Prüfung
- [x] Musterseite K1 'mikroskop' (ersetzt 'kennzeichen' als Muster, Entscheidung Orchestrator): Fable-Agent zeichnet Zoom-Größenleiste (cm|mm|µm) und Mikroskop-Schema; Foto Mikroskop mit labelled-figure + matching; Komponente MikroskopZoom mit Test und nojs; Pflichtübung mit Rückmeldung je Fehler; Glossar; Lernenden-Prüfung; Name, Farben, Stufen der Leiste melden
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. Zoom-Leiste und Farbe #B85400 angenommen, nur auf Seiten mit Größenbezug. Fachprüfer vor Veröffentlichen. Mikroskop-Foto erneut versuchen (User-Agent, Special:FilePath?width=1200); bei Erfolg Foto im Einstieg. Plattform-Funde meldet der Orchestrator. Nichts umbauen.
- [x] Seite K1 'mikroskop': Mikroskop-Foto/Schema mit labelled-figure + matching, Komponente MikroskopZoom (Objektiv, scharf stellen) mit Test und nojs; Fable-Agent rendert Bildfolge
- [x] Seite K1 'praeparat': Zwiebelhaut-Foto, Schritte ordnen (ordering, ordering+ vermerkt), Zeichenregeln mit Fehlerbild, Versuchsanleitung mit Sicherheitshinweis
- [x] Kapitel 1 abschließen: chapter.yaml, Rückblick, Bildnachweise (src/images mit Quelle, Urheber, Lizenz), Medienübersicht
- [x] Seite K2 'tierzelle-pflanzenzelle': Zwiebelhaut und Mundschleimhaut nebeneinander, Vergleichsschema (data/zelltypen.yaml), Zell-Schema labelled-figure (Fable), Übungen mit Fehlvorstellungen
- [x] Seite K2 'ebenen': Treppe an der Pflanze (Fotos) und am Menschen (Zeichnung, Umriss aus #410 wenn da), ordering+, Fehler Gewebe/Organ; 3D-Zelle als GLB in assets/3d/ mit vorgerenderten Ansichten und Meldung an Orchestrator
- [x] Kapitel 2 abschließen: chapter.yaml, Rückblick, Nachweise; Zoom-Leiste und Vergleichsschema in beiden Kapiteln gleich; Alltext und Eigenschaftsprüfung aller Übungen per Skript (falsche Antworten scheitern)
- [x] Zwei Prüfer starten (Lernende 11 Jahre, Fachprüfer Biologie) über Musterseite und ganze App; Funde und Änderungen im PR; LICENSE, LICENSE-CONTENT.md, README auf Oliver Jägle (MIT / CC BY-SA 4.0)
- [x] Seite K1 'kennzeichen' (Ist eine Kerze lebendig?): Kerzen-Zeichnung, sechs Kennzeichen (festgelegte Liste), Dinge zuordnen, Pflichtübung mit Rückmeldung je Fehler; data/dinge.yaml; keine Zoom-Leiste
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen als erste Version
- [x] (skipped: Squash-Merge nach main macht der Orchestrator) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] (skipped: Erst nach dem Merge durch den Orchestrator möglich) Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Die Zelle: Zoom ins Lebendige"
subject: biologie
grades: [5, 6]
summary: >-
  Von der Kerze zur Zelle: Woran erkennst du ein Lebewesen? Du stellst ein Mikroskop scharf, siehst Zwiebelhaut und
  Mundschleimhaut und lernst, wie Zellen zu Geweben, Organen und ganzen Lebewesen werden. Mit Bildern, zwei 3D-Zellen
  und Aufgaben mit sofortiger Rückmeldung.
url: https://lernapps.github.io/biologie-zelle/   # TODO: Adresse aus dem Lauf "deploy" nach der Veröffentlichung eintragen, nicht ableiten
topics:
  - { title: "Ist eine Kerze lebendig?", path: leben-unter-dem-mikroskop/kennzeichen/ }
  - { title: "Das Mikroskop kennenlernen", path: leben-unter-dem-mikroskop/mikroskop/ }
  - { title: "Zwiebelhaut sehen und zeichnen", path: leben-unter-dem-mikroskop/praeparat/ }
  - { title: "Tierzelle und Pflanzenzelle", path: von-der-zelle-zum-organismus/tierzelle-pflanzenzelle/ }
  - { title: "Von der Zelle zum Lebewesen", path: von-der-zelle-zum-organismus/ebenen/ }
keywords: [Zelle, Mikroskop, Zwiebelhaut, Tierzelle, Pflanzenzelle, Gewebe, Organ, Lebewesen, Kennzeichen des Lebendigen]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-zelle
commit: TODO nach dem Merge die volle Id des Commits auf main eintragen
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Commit; Recherche, Plan, Musterseite und Veröffentlichen bestanden (Veröffentlichen zweimal: nach Nachtrag 7 neu). Veröffentlichen mit Ja des Menschen. Merge, Katalogeintrag und Schließen des Issues liegen bei Orchestrator und Mensch.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Sechs Nachträge und fünf weitere Anweisungen des Orchestrators (im Namen des Menschen), weit über dem Ziel von drei: Klexikon als Quelle, vorhandene Bilder vor eigenen, Übungsniveau, Tooling 0.24.1 und 3D als beschriftete Abbildung, Poster und Legenden, Struktur und Funktion, drei kleine Lücken, Anhebung auf Tooling 0.26.1, Stopp, Ja zur Veröffentlichung.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

- Medienübersicht zeigte nur `licence`: Urheber dort eingetragen (bis Tooling 0.26, jetzt `author`).
- Musterseite: `mikroskop` statt `kennzeichen`.
- Reihenfolge der Richtigantworten bei Auswahlfragen von Hand gesetzt, weil die Optionen nicht gemischt werden.
- Adresse der App im Entwurf aus Repository-Namen abgeleitet: vor dem Eintrag durch die Adresse aus dem Lauf `deploy` ersetzen.
- Textmenge pro Seite liegt über dem Hinweis-Wert (360 bis 605 Wörter): bewusst, weil Struktur und Funktion vor den Übungen erklärt sein müssen.
- Prüfläufe der Lernenden und der Fachlehrkraft liefen mit Modell-Agenten, nicht mit Kindern.
