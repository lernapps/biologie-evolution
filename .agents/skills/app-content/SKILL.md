---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Evolution: Wie Vielfalt entsteht“ (Strang `biologie/vielfalt`, Issue lernapps/apps#408), Klassen 9-10, nur Deutsch. Gemeinsame Regeln des Epics: `.epic/regeln.md` (gehen dem Issue vor), Auftrag: `.epic/auftrag.md`. Recherche: `.vibe/research/` (Fakten mit Quellen, Bilderliste, Tabelle Struktur und Funktion).

## Curriculum

Biologie, Klassen 9-10 (14 bis 16 Jahre). Grundlage ist die Lernlandkarte (lernapps.net/apps/map/biologie.json) und die KMK-Bildungsstandards Biologie 2024; kein Lehrplan eines Landes. Ein Baustein, `artbegriff`, ist aus 7-8 und steht allein in seinem Kapitel. Voraussetzungen von außen (`zuechtung`, `angepasstheit-fortbewegung`, `dna-modell`, `meiose`, `fortpflanzung-wirbeltiere`) stehen auf Sammel-Wiederholungen am Kapitelanfang.

## Competencies

Aus der Karte, nicht umformuliert. Kapitel, Seite (Datei), Übungs-Ids:
1. `src/darwin-idee/`: Wiederholung `recap`; `darwin` (`evolutionstheorie-darwin`: lava-maeuse, fehler-finden, naechste-generation, reiher), `selektion` (`angepasstheit-selektion`: rueckgang, zahlen-deuten, anteil-dunkel, heft-fehler, stabschrecke), `mutation-modifikation` (`mutation-und-modifikation`: mutationen-finden, ableger, mutation-urteil, neue-farbe).
2. `src/spuren-der-zeit/`: `fossilien` (`fossilien`: muschel-qualle, kohlenstoff, leitfossil, fossilarten, brueckentier-fehler), `erdzeitalter` (`erdzeitalter`: dinosaurier-minuten, dinos-mensch, kreide-sekunden, zeitalter-zuordnen, fossil-devon).
3. `src/stammbaum-mensch/`: `stammbaum` (`stammbaum`: stammbaum-bauen, lesen-baum, homolog-analog, gegenwart-vorfahr), `natuerliches-system` (`natuerliches-system`: stufen-ordnen, fuchs-katze, gattung, wal-system), `evolution-des-menschen` (`evolution-des-menschen`: vom-affen, busch-tabelle, schaedel-neu, schaedel-lesen, gehirn-zuwachs).
4. `src/neue-arten/`: Wiederholung `recap`; `artbegriff` (`artbegriff`, Stufe 7-8: maultier-chromosomen, liger, rassen-arten, fossil-art), `evolutionsfaktoren` (`evolutionsfaktoren`: faktor-zuordnen, drift-daten, seeelefant, drift-fehler), `artbildung` (`artbildung`: bruecke, finken-deuten, neue-art-pruefen, apfelfliege).
Die Selbsteinschätzung steht je Kapitel in `chapter.yaml` unter `selfAssessment`.

## Content structure

Eine Kompetenz, eine Seite. Abschnitte mit festen Ids: `ziel` (Was du hier lernst, mit Frage), `einstieg` (beobachten oder vorhersagen), `erklaerung` (Bild, Legende, Definition; je Teil Bau, Grund, Aufgabe), `merke`, `uebung` (Aufgaben), `ausblick`. Erst die ganze Erklärung, dann die Übungen (Nachtrag 7). Mindestens die Hälfte der Übungen verlangt Anwenden, Erklären oder Deuten, mindestens eine einen neuen Fall. Pro Seite höchstens 350 Wörter Lesetext. Pro Seite eine Zeile in `.vibe/research/struktur-funktion.md`.

## Terminology

„Angepasstheit“ (nicht „Anpassung“, wenn ein Merkmal gemeint ist), Variation, Überproduktion, Selektion, Fortpflanzungserfolg, Mutation (erblich), Modifikation (nicht erblich), Art, Population. Nie „das Tier wollte“, „die Giraffe streckte sich“, „höher entwickelt“, „vom Affen“. Dezimalkomma, Einheiten mit Leerzeichen (66 Mio. Jahre, 9,7 mm). Zahlen mit „etwa“ oder Spanne, wo die Quellen streuen. „Vermutung, Variable, Kontrolle, Ergebnis“ bei Versuchen. Anrede „du“. Figuren: Klasse 9b im Naturkundemuseum, Lehrer Herr Okafor, Lernende aus dem Pool Lena, Tarik, Mia, Ida, Karim (gemeinsame Gruppe der Apps 9-10); beim ersten Auftritt kurz eingeführt.

## Exercise patterns

Vorhersage begründen (Simulation), Daten deuten (Tabelle, Balken), Fehler in einer Aussage finden, Zuordnen (`matching`), Ordnen (`ordering`) auf der Zeitleiste, Uhrzeit rechnen (`number`, typische Fehlwerte), Merkmalsmatrix zum Stammbaum, Fälle bewerten (Maultier, Liger, Hunderassen), am Kapitelende ein Fall mit Urteil (Fakt oder Wertung). Verbote: richtige Option immer die längste oder freundlichste; Wörter der Frage in der richtigen Option; Regel im Aufgabentext; „immer/nie“ nur in falschen Optionen; absurde Ablenker; richtige Option meist an Platz 1.

## Figures

Komponenten in `src/components/` (je `.vue`, `.ts`, `.test.ts`):
- `KaeferSimulation`: 100 Käfer (oder wählbar 10, 50, 100) in zwei Farben, Vögel fressen 30 % der auffälligen und 10 % der getarnten, Überlebende füllen die Population auf. Props: `boden`, `voegel`, `anteilDunkel`, `groesse`, `groessen`, `maxGenerationen`, `alt`, `texte`. Lernende vermuten zuerst; jeder Wechsel von Boden, Vögeln oder Größe startet neu. Seiten: `darwin`, `evolutionsfaktoren`.
- `TrennungSimulation`: zwei Ufer mit hellem und dunklem Boden, optional Brücke (20 % wechseln). Logik in `KaeferSimulation.ts` (`stepTwo`, `migrate`). Seite: `artbildung`.
- `ErdZeitleiste`: waagerechter Streifen der Erdgeschichte als 24-Stunden-Tag (Erde 0:00, heute 24:00), vier Zoomstufen, Ären und Perioden in ICS-Farben, nummerierte Marker und Liste. Daten `src/data/erdzeitalter.yaml`, `ereignisse.yaml` (ICS 2024/12). Seite: `erdzeitalter`.
- `StammbaumBauen` (Übungskomponente): fester Baum aus fünf Wirbeltiergruppen, sechs Stellen; Lernende setzen ein Merkmal. Seite: `stammbaum`.
Bilder in `src/images/` mit `source`, `author`, `licence` (SPDX), Alternativtext: `darwin.jpg` (gemeinfrei), `birkenspanner-paar.jpg` (iNaturalist, CC BY und CC0), `archaeopteryx-abguss.jpg`, `tiktaalik-fossil.jpg` (GBIF, Yale, CC0), `schaedel-vergleich.svg` (eigene Zeichnung, Fable-Agent, CC BY-SA 4.0). Erlaubt: gemeinfrei, CC0, CC BY, CC BY-SA. Keine Abbildungen, die Evolution als Leiter oder „vom Affen zum Menschen“ zeigen (der Schädelvergleich steht in einem Raster mit dem Hinweis, dass die Reihenfolge nichts über Abstammung sagt).

## Sources

`.vibe/research/fakten-1-2.md`, `fakten-3-4.md`: je Aussage zwei geöffnete Quellen. Ausgelassen: Silbermöwe als Ringspezies (Liebers 2004), Hörnchenpaar am Grand Canyon, Haeckel-Stammbaum. Birkenspanner nach heutigem Stand (Mutation im Gen cortex, Majerus/Cook). Darwinfinken-Zahlen nur mit geöffneter Quelle, sonst als Modell gekennzeichnet. Ungeprüft siehe Ende der Faktendateien.

## Adding a chapter or round

1. Kompetenz mit Id aus der Karte wählen, Seite in `src/<kapitel>/<seite>.yaml` anlegen, in `pages` der `chapter.yaml` eintragen, Kapitel in `chapters` der `src/app.yaml`.
2. Fakten in `.vibe/research/` mit zwei Quellen; Zeile in `struktur-funktion.md`.
3. Erklärung vor Übungen; Übungen nach den Mustern oben, Nachweise für Bilder.
4. 1 bis 3 ihrer Übungen in `selfAssessment` des Kapitels aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
5. `npx vp check --fix`, `npx --no -- lernapps check`, Lernenden- und Fachprüfer (`lernapps-learner-check`), Commit.

## Rules learned from mistakes

- Prüfer fanden bei allen Explainern des Epics immer wieder dasselbe: richtige Option am längsten oder freundlichsten, Figur behauptet offensichtlich Falsches, Wörter der Frage in der richtigen Option, Regel im Aufgabentext. Siehe „Exercise patterns“.
- Erklärung vor Übung: Keine Übung fragt einen Zusammenhang, den die Seite vorher nicht ganz erklärt hat (Nachtrag 7).
