# Auftrag: lernapps/apps#403

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Die Zelle: Zoom ins Lebendige

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, dass alle Lebewesen aus Zellen bestehen, wie ich sie mit dem Mikroskop sichtbar mache, wie Zellen zu Geweben, Organen und Organismen zusammenarbeiten und wie Bakterien und Viren gebaut sind.

| | |
|---|---|
| Explainer | Strang-App `biologie/zellen` (Strang „Lebewesen bestehen aus Zellen“) |
| Stufen | 5-6, 9-10 |
| Kapitel · Bausteine | 3 · 8 |

## Didaktik
Ein **Zoom** mit einer Größenleiste am Rand, die immer zeigt, wo man gerade ist (Zentimeter, Millimeter, Mikrometer, Nanometer): vom Lebewesen über das Organ zur Zelle (5-6), dann zum Bakterium und Virus als noch kleineren Formen (9-10). Ein **virtuelles Mikroskop** (Objektiv wechseln, scharf stellen, zeichnen) ist das Werkzeug; ein **Vergleichsschema** der Zelltypen wächst mit (Tierzelle, Pflanzenzelle, Bakterienzelle, Virus).

## Abgrenzung
Hier geht es um den Bau der Zellen und ihre Organisation zum Organismus. Nicht hier: der Zoom in den Zellkern zu Chromosom und DNA und die Zellteilung (#404; er setzt den Zoom fort, steht aber eigenständig, weil die Meiose die Befruchtung aus #413 braucht), was in der Zelle mit Stoffen und Energie passiert (#405, ein Bilanz-Modell statt eines Zooms), Krankheiten durch Bakterien und Viren und die Abwehr (#414).

## Kapitel

### 1 · Leben unter dem Mikroskop (5-6)
Ich kann Lebewesen von Nicht-Lebendigem unterscheiden, ein Mikroskop bedienen, ein Präparat herstellen und das Gesehene zeichnen.

*Führt Zoom und virtuelles Mikroskop ein. Einstieg: Ist eine Kerze lebendig? Die Kennzeichen des Lebendigen werden an Beispielen geprüft. Dann lernen die Kinder das Mikroskop Schritt für Schritt (Teile benennen, Objektiv wechseln, scharf stellen) und stellen ein Zwiebelhaut-Präparat her, das sie nach Regeln zeichnen.*

Bausteine: [Kennzeichen des Lebendigen](https://lernapps.net/apps/map/biologie/c/kennzeichen-des-lebendigen/) · [Mikroskopieren](https://lernapps.net/apps/map/biologie/c/mikroskopieren/) · [Präparat und Zeichnung](https://lernapps.net/apps/map/biologie/c/praeparat-und-zeichnung/)

### 2 · Von der Zelle zum Organismus (5-6)
Ich kann Tier- und Pflanzenzelle vergleichen und erklären, wie Zellen, Gewebe, Organe und Organismus zusammenhängen.

*Greift das Mikroskop auf: Zwiebelhaut und Mundschleimhaut nebeneinander, die Unterschiede werden in ein Vergleichsschema eingetragen. Dann zoomt das Bild wieder heraus: Zelle → Gewebe → Organ → Organsystem → Organismus, als Treppe, die man hoch- und hinunterlaufen kann.*

Bausteine: [Tierzelle und Pflanzenzelle](https://lernapps.net/apps/map/biologie/c/tierzelle-pflanzenzelle/) · [Organisationsebenen](https://lernapps.net/apps/map/biologie/c/organisationsebenen/)

### 3 · Kleiner als die Zelle: Bakterien und Viren (9-10)
Ich kann den Bau einer Bakterienzelle mit Tier- und Pflanzenzelle vergleichen, erklären, wie schnell sich Bakterien vermehren, und warum Viren keine Zellen sind.

*Erweitert den Zoom: Die Größenleiste geht unter die Tier- und Pflanzenzelle. Das Vergleichsschema aus 5-6 bekommt eine dritte Spalte (Bakterienzelle, ohne Zellkern). Die Vermehrung wird als Simulation gezeigt (Verdoppeln alle 20 Minuten, die Kurve explodiert). Das Virus prüft man an den Kennzeichen des Lebendigen aus dem ersten Kapitel.*

Bausteine: [Bakterienzelle](https://lernapps.net/apps/map/biologie/c/bakterienzelle/) · [Vermehrung der Bakterien](https://lernapps.net/apps/map/biologie/c/vermehrung-der-bakterien/) · [Viren](https://lernapps.net/apps/map/biologie/c/viren/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/zellen`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 8 Bausteine.
- `lernapps check` meldet keine Fehler.
