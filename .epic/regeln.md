# Gemeinsame Regeln des Epics Biologie (lernapps/apps#417)

> Gilt für jede Session eines Explainers aus diesem Epic. Die Quelle sind die Kommentare in lernapps/apps#417. Diese Datei
> ist eine Abschrift für Sessions ohne Zugriff auf die Issue-API. Nachträge stehen unten mit Datum. Der Orchestrator
> meldet jeden Nachtrag einmal an alle laufenden Sessions. Widerspricht eine Regel dem Text deines Issues, gilt diese
> Liste. Stand: 2026-12-07.

## 1. Zuschnitt

| Issue | Repo | Strang | Welle 1 (5-6) | Welle 2 (7-8) | Welle 3 (9-10) |
|---|---|---|---|---|---|
| #403 | `biologie-zelle` | `biologie/zellen` | ✓ | | ✓ |
| #404 | `biologie-zellkern` | `biologie/zellen` | | | ✓ |
| #405 | `biologie-stoffwechsel` | `biologie/zellen` | ✓ | ✓ | ✓ |
| #406 | `biologie-tiere` | `biologie/vielfalt` | ✓ | | ✓ |
| #407 | `biologie-pflanzen` | `biologie/vielfalt` | ✓ | | |
| #408 | `biologie-evolution` | `biologie/vielfalt` | | | ✓ |
| #409 | `biologie-vererbung` | `biologie/vielfalt` | | | ✓ |
| #410 | `biologie-koerper` | `biologie/mensch` | ✓ | | |
| #411 | `biologie-kreislauf` | `biologie/mensch` | ✓ | | |
| #412 | `biologie-nerven` | `biologie/mensch` | | ✓ | |
| #413 | `biologie-sexualitaet` | `biologie/mensch` | ✓ | ✓ | |
| #414 | `biologie-immunsystem` | `biologie/mensch` | | | ✓ |
| #415 | `biologie-oekosysteme` | `biologie/umwelt` | ✓ | ✓ | ✓ |
| #416 | `biologie-verhalten` | `biologie/umwelt` | ✓ | ✓ | |

- **Ein Issue, ein Repo, eine Session.** Eine Welle baut nur die Kapitel ihrer Stufe. Höhere Stufen kommen später als
  Inkrement im selben Repo.
- Einzelne Bausteine stehen in einem Kapitel der Nachbarstufe, wie es das Issue sagt (`reiz-reaktion` in #412,
  `artbegriff` in #408, `zellatmung-energie` in #405). Sie kommen in der Welle, in der ihr Kapitel gebaut wird.
- „Fertig, wenn … alle Bausteine“ gilt erst nach der letzten Welle des Explainers. Für eine Welle gilt: alle Bausteine
  **dieser Stufe**.
- **Was ein Kapitel von einem anderen Explainer braucht**, wiederholst du kompakt auf einer Sammel-Wiederholung
  (`recap` mit einer Liste von Bausteinen) am Anfang des Kapitels. Du baust es nicht nach.
- **Ändere die Lernlandkarte nicht.** Funde meldest du dem Orchestrator; er sammelt sie in lernapps/apps#679
  (Label `map-review`).

## 2. Sprache, Begriffe, Lizenz

- **Nur Deutsch.** Ein Seitenbaum, keine englische Übersetzung. Deutsch in einfacher Sprache (ISO 24495),
  Lernende mit „du“ anreden.
- **Keine Sprachausgabe.** Keine Audiodateien, kein Skill `lernapps-audio`.
- **Fachwörter** beim ersten Vorkommen **auf jeder Seite** kurz erklären und ins Glossar aufnehmen. Seiten werden
  auch einzeln geöffnet.
- **Fachbegriffe wie die KMK-Bildungsstandards Biologie (2024)** und die Lernlandkarte, zum Beispiel: Zelle, Gewebe,
  Organ, Organsystem, Organismus; Zellmembran, Zellplasma, Zellkern, Zellwand, Vakuole, Chloroplast; Fotosynthese,
  Zellatmung (mit f, nicht ph); Angepasstheit (nicht „Anpassung“, wenn ein Merkmal gemeint ist); Erzeuger,
  Verbraucher, Zersetzer.
- **Wortgleichungen** ohne Formeln in 5-6, mit Pfeil: „Kohlenstoffdioxid + Wasser → Traubenzucker + Sauerstoff“,
  Bedingungen (Licht, Chlorophyll) über dem Pfeil.
- **Einheiten** mit Leerzeichen und SI-Zeichen: 0,1 mm, 10 µm, 37 °C. Dezimalkomma.
- **Lizenz:** Rechteinhaber ist **Oliver Jägle**. Code unter MIT: „Copyright (c) 2026 Oliver Jägle“ in `LICENSE`.
  Inhalte (Texte, Aufgaben, Bilder, Daten in `src/`) unter **CC BY-SA 4.0**: Datei `LICENSE-CONTENT.md` mit
  „Inhalte: © 2026 Oliver Jägle, CC BY-SA 4.0“, Link auf https://creativecommons.org/licenses/by-sa/4.0/deed.de, und
  ein Satz in der `README.md`, welche Lizenz wofür gilt. `lernapps create` schreibt „Claude“ als Urheber: ändere das
  überall. Lizenzhinweise fremder Werke bleiben, wie sie sind. Bekommt die Plattform ein Feld für die Inhaltslizenz,
  meldet der Orchestrator das.

## 3. Prinzipien des Fachs (aus #417)

- **Erst beobachten, dann erklären.** Jedes Kapitel beginnt, wo es geht, mit etwas, das man sehen, messen oder
  ausprobieren kann (virtuelles Mikroskop, Nährstoffnachweis, Puls messen, Keimungsversuch).
- **Experimente planen die Lernenden mit:** Vermutung, Variable, Kontrolle, Ergebnis. Diese vier Wörter in allen
  Explainern gleich.
- **Bewerten am Fall.** Wo die Karte bewerten oder abwägen verlangt, endet das Kapitel mit einem Fall und einem
  eigenen Urteil. Die Fakten kommen aus dem Modell des Explainers. Eine Antwort ist nicht „richtig“; geprüft werden
  die Gründe (Fakt oder Wertung, dafür oder dagegen).
- **Sexualität und Körper behutsam.** Sachliche Sprache und schematische Abbildungen, keine Fotos von Menschen.
  Wiederkehrende Figuren statt der Lernenden selbst; keine Übung fragt nach dem eigenen Körper, eigenen Erfahrungen
  oder Gefühlen. Selbstbestimmung und Vielfalt sind Inhalt, nicht Anhang. Hilfsangebote (z. B. Nummer gegen Kummer
  116 111) dürfen genannt werden.
- **Wiederkehrende Bilder:** Jeder Explainer hat ein Bild, das von Kapitel zu Kapitel wächst (Zoom mit Größenleiste,
  Körperumriss, Netz oder Kreislauf, Steckbrief mit Vergleichstabelle, Zeitleiste). Wer ein Bild zuerst baut, das
  andere Explainer auch zeigen, legt Name, Farben und Aussehen fest und meldet es dem Orchestrator. Gemeinsam sind:
  - **Körperumriss** (zuerst #410; dann #411, #412, #413, #414): derselbe neutrale Umriss, Organsysteme werden
    eingezeichnet.
  - **Zoom mit Größenleiste** (zuerst #403; dann #404, #405).
  - **Steckbrief mit Vergleichstabelle** (zuerst #406; dann #407, #415, #416).
  - **Kreislauf- und Netzpfeile** (zuerst #405 Stoffbilanz und #415 Nahrungsnetz; abstimmen über den Orchestrator).
- **Figuren** sind frei. Wo du welche brauchst (Fälle, #413), nimm wiederkehrende Figuren innerhalb deines Explainers.
  Wer will, nimmt die Klasse 6b aus `lernapps-exercise-patterns` (Jona, Selin, Mia, Frau Berg).

## 4. Aufgaben und Rückmeldungen

- Jede Seite außer einer Wiederholung hat eine Pflichtübung, wie die Runtime es verlangt.
- **Rückmeldung sagt, warum.** Jede falsche Antwort mit typischem Fehler bekommt einen eigenen Hinweis. Typische
  Fehlvorstellungen der Biologie gehören hinein (z. B. „Pflanzen holen ihre Nahrung aus dem Boden“, „Pflanzen atmen
  nicht“, „Wale sind Fische“).
- **Versuche zum Mitmachen** (Keimung, Puls, Stärkenachweis mit Iod-Kaliumiodid-Lösung nur mit Lehrkraft) stehen als
  Anleitung für Klasse oder Zuhause auf der Seite, mit Sicherheitshinweis, wo nötig. Die Prüfung macht trotzdem eine
  Übung der Seite. Kein Versuch mit Tieren oder Tierteilen zu Hause.
- **Interaktive Umgebungen** (virtuelles Mikroskop, Simulationen, Züchtungsspiel) sind Vue-Komponenten im Explainer,
  im Budget der Runtime. Eine Komponente aus einem anderen Explainer darfst du kopieren; nenne die Herkunft im
  Dateikopf.
- **Übungen allein verständlich:** Dieselbe Übung steht auch in der Selbsteinschätzung und auf der Tutor-Seite. Kein
  „oben“, kein „drück Prüfen“, keine Antwort vor der ersten Eingabe. Ein Bild, das zur Übung gehört, kommt als
  `material` in die Frage. Beispiele im Lesetext verraten keine Lösung.
- **Nichts außerhalb der App nötig:** keine Konten, keine fremden Websites, keine Installation. Personen in
  Beispielen sind erfunden.

## 5. Quellen und Bilder

- **Fachlich:** die Lernlandkarte (`map/biologie.yaml` in lernapps/apps), die KMK-Bildungsstandards Biologie 2024
  und die Lehrpläne aus der Recherche (`.vibe/research-biologie.md` in lernapps/apps). Weitere Fakten nur aus
  zuverlässigen Quellen (Behörden wie BZgA/BIÖG, RKI, BfN, UBA; Lehrbücher; Fachgesellschaften), mit Link. Fakten
  übernehmen, keine Sätze (Wikipedia ist CC BY-SA).
- **Bilder:** selbst gezeichnet (SVG), schematisch. Fremde Bilder nur mit freier Lizenz und Nachweis. Keine Fotos von
  Menschen.
- **Kein übersetzbarer Text im SVG.** Beschriftung über `labelled-figure` mit Legende oder eine Anzeige-Komponente
  mit Texten als Props. SVG-Beschriftungen messen; unten rechts etwa 35 Einheiten frei für das Lizenz-Abzeichen.

## 6. Ablauf, Rechte, Meldungen

- **Werkzeug:** aktuelles `@lernapps/tooling` (Stand 0.23.4) und `@lernapps/app-templates` (Stand 0.38.0).
  `lernapps update` zu Beginn jedes Inkrements; prüf danach die Version von app-templates.
- **Gerüst:** `npx --yes @lernapps/tooling init <repo-name>` mit **genau dem Repo-Namen** (er wird die id der App und
  das Präfix ihres Speichers). Wird `init` gesperrt, lege keine Vorlagendateien von Hand an, sondern melde es.
- **Branches:** Welle 1 auf `work`, Inkremente auf `increment/<stufe>` (z. B. `increment/7-8`). Nie auf `main`
  pushen.
- **Vorschau-PR:** Push und Vorschau-PR nach `main` darfst du selbst anlegen. Merge und Katalogeintrag machen Mensch
  und Orchestrator. Den Schritt 4 „Eintragen“ des Issues machst du nicht, und du schließt das Issue nicht.
- **Checkpoints:** Melde dem Orchestrator an diesen vier Punkten mit `send_message` und warte auf seine Antwort:
  - **Recherche:** was du gelesen hast, offene Fragen.
  - **Plan:** Kapitel, Seiten, Bausteine, Komponenten, wiederkehrende Bilder. Frag den fachlichen Prüfer schon hier
    nach den Kernbegriffen.
  - **Musterseite:** eine Seite fertig und als Lernender geprüft, mit Link zur Vorschau.
  - **Veröffentlichen:** Vorschau-PR grün.
  Der Orchestrator antwortet in der Rolle des Menschen auf fachliche und didaktische Fragen. Trag seine Antwort mit
  `plan done --answer "Orchestrator: …"` ein, damit die Retrospektive sie von menschlichen Antworten trennt.
- **Prüfen durch Dritte:** Zwei Prüfer startest du selbst, bevor du „Veröffentlichen“ meldest: einer in der Rolle der
  Lernenden (Alter der Welle), einer fachlich (Biologie). Beide über die Musterseite **und** über die ganze App; die
  meisten Funde liegen zwischen den Seiten. Ihre Funde und deine Änderungen stehen im PR.
- **Prüfen über Eigenschaften:** Probier per Skript alle möglichen Antworten jeder Übung durch. Leite falsche Antworten
  aus der richtigen ab; jede muss scheitern. Typische Fehler müssen paarweise unterscheidbar sein.
- **Geteilte Komponenten:** Nach jeder Änderung alle Kapitel bei 360 und 1280 px ansehen (kleine Playwright-Skripte).
- **YAML und Markdown:** `\$` und `\*` in Übungstexten; ein `#` ohne Anführungszeichen schneidet den Rest ab.
- **Funde an Vorlage, Werkzeug und Karte** behebst du nicht selbst. Melde sie dem Orchestrator. Eine Umgehung eines
  Plattformfehlers bekommt `TODO(app-templates …)`.
- **Kurz berichten:** Entscheidung und Grund. Was du nicht geprüft hast, nennst du als ungeprüft.

## Nachträge

(noch keine)
