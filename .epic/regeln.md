# Gemeinsame Regeln des Epics Biologie (lernapps/apps#417)

> Gilt für jede Session eines Explainers aus diesem Epic. Die Quelle sind die Kommentare in lernapps/apps#417. Diese Datei
> ist eine Abschrift für Sessions ohne Zugriff auf die Issue-API. Nachträge stehen unten mit Datum. Der Orchestrator
> meldet jeden Nachtrag einmal an alle laufenden Sessions. Widerspricht eine Regel dem Text deines Issues, gilt diese
> Liste. Stand: 2026-12-08.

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

- **Struktur und Funktion zuerst (Mensch, Nachtrag 7).** Zu jedem Teil erklärt die Seite vollständig und kindgerecht,
  wie es gebaut ist, wozu es dient und warum es so gebaut ist, bevor eine Frage dazu kommt.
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
    eingezeichnet. Die Organsysteme selbst kommen, wo möglich, aus vorhandenen freien Zeichnungen (Nachtrag 3).
  - **Zoom mit Größenleiste** (zuerst #403; dann #404, #405).
  - **Steckbrief mit Vergleichstabelle** (zuerst #406; dann #407, #415, #416).
  - **Kreislauf- und Netzpfeile** (zuerst #405 Stoffbilanz und #415 Nahrungsnetz; abstimmen über den Orchestrator).
- **Figuren** sind frei. Wo du welche brauchst (Fälle, #413), nimm wiederkehrende Figuren innerhalb deines Explainers.
  Wer will, nimmt die Klasse 6b aus `lernapps-exercise-patterns` (Jona, Selin, Mia, Frau Berg).

## 4. Aufgaben und Rückmeldungen

- Jede Seite außer einer Wiederholung hat eine Pflichtübung, wie die Runtime es verlangt.
- **Keine trivialen Übungen (Mensch, 2026-12-08):** Eine Übung, deren Antwort jedes Kind ohne die Seite weiß, macht
  die Seite lächerlich (Beispiel: „Was passiert, wenn ich einer Pflanze die Wurzel abschneide?“). Jede Übung verlangt
  etwas, das die Seite lehrt. Mindestens die Hälfte der Übungen einer Seite verlangt Anwenden, Erklären oder Deuten
  (Anforderungsbereich II/III): ein neuer Fall, eine Beobachtung oder Messung deuten, eine Vorhersage begründen, einen
  Fehler in einer Aussage finden, zwei Fälle vergleichen. Falsche Antworten sind Fehlvorstellungen, die Kinder
  wirklich haben, keine absurden Optionen.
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

### Bilder: Biologie ist ein Fach des Hinsehens (Mensch, 2026-12-08)

Erkunden heißt hier meist: genau hinsehen. Gute Bilder sind darum Inhalt, nicht Schmuck. Jede Session plant sie in der
Recherche mit.

- **Recherche der Bilder ist Teil des Checkpoints „Recherche“.** Suche für jede Seite, die ein echtes Objekt zeigt
  (Präparat unter dem Mikroskop, Tier, Pflanze, Blüte, Organ, Lebensraum), zuerst nach **echtem, gut lizenziertem
  Material**: Foto, Mikrofoto, historische Tafel. Melde im Checkpoint eine Liste: Seite, Bild, Quelle (Link auf die
  Seite der Datei), Lizenz, Urheber, warum es didaktisch passt. Was du nicht findest, steht als Lücke darin.
- **Erlaubte Lizenzen** (verträglich mit CC BY-SA 4.0 der Inhalte): gemeinfrei / Public Domain, CC0, CC BY, CC BY-SA
  (jede Version). **Nicht erlaubt:** NC (nicht kommerziell), ND (keine Bearbeitung), „frei für Bildung“, „nur mit
  Genehmigung“, unklare Lizenz, Bilder aus Suchmaschinen ohne Lizenzseite. Prüf die Lizenz auf der Seite der
  einzelnen Datei, nicht auf der Startseite der Sammlung.
- **Gute Quellen** (Lizenz je Datei prüfen):
  - Klexikon (https://klexikon.zum.de): Texte CC BY-SA 4.0, Bilder mit Lizenz je Dateiseite (Nachtrag 2);
  - Wikimedia Commons, besonders „Featured“/„Quality images“ und die Kategorien zu Mikroskopie und Arten;
  - Biodiversity Heritage Library und historische Lehrtafeln (meist gemeinfrei);
  - Servier Medical Art (CC BY 4.0, Zellen, Organe, Anatomie als Zeichnung);
  - NIH BioArt und NIAID Visual & Medical Arts (meist gemeinfrei), CDC Public Health Image Library (viele gemeinfrei),
    Wellcome Collection (viele CC BY);
  - PhyloPic (Silhouetten von Arten, CC0/CC BY), Bioicons (Lizenz je Icon);
  - iNaturalist und Pl@ntNet nur Fotos mit CC0, CC BY oder CC BY-SA (viele sind NC: nicht erlaubt);
  - Fachartikel mit Open Access unter CC BY (z. B. PLOS, eLife) für Mikroskopie und Daten.
- **Nachweis:** Jedes fremde Bild liegt in `src/images/` mit Quelle, Urheber, Lizenz und Link, wie die Runtime es für
  die Seite „Medienübersicht“ verlangt. Bearbeitungen (Zuschnitt, Pfeile, Beschriftung) nennst du im Nachweis.
  Gib dem Bild einen Alternativtext, der sagt, was man darauf sehen soll.
- **Qualität:** scharf, ausreichend groß (mindestens 1200 px Breite für Fotos), ein klares Motiv, Maßstab bei
  Mikrofotos (Vergrößerung oder Maßstabsbalken). Als WebP oder JPEG unter etwa 300 kB je Bild.
- **Keine Fotos von Menschen** (auch nicht von Körperteilen) in #410–#414; dort schematische Zeichnungen.
  Keine Bilder, die verletzen, ekeln oder ängstigen sollen (Krankheiten, Schlachtung, tote Tiere): sachlich, so viel
  wie nötig.
- **Videos** nur als YouTube-Einbindung hinter zwei Klicks, wie die Runtime es anbietet, und nur, wo Bewegung der
  Inhalt ist (Zellteilung, Wimpern, Verhalten). Dann `fitness.thirdParty: on-click` im Katalog; melde es dem
  Orchestrator.

### Selbst zeichnen und 3D: mit einem Fable-Agenten

- **Vorhandenes vor Neuem (Mensch, 2026-12-08):** Auch für Schemata, Anatomie und Körperbilder suchst du zuerst
  eine gute, frei lizenzierte Zeichnung (Klexikon, Commons, Servier, NIH BioArt, die gemeinfreien Schemata von
  LadyofHats/Mariana Ruiz Villarreal). Gibt es eine, nimmst du sie, auch wenn sie nicht genau im Stil deiner anderen
  Bilder ist. Beschriftung setzt du auf Deutsch über Marker und Legende (`labelled-figure`), nicht im Bild.
- **Was du selbst zeichnen lässt:** nur, was es in brauchbarer Qualität und Lizenz nicht gibt: eigene Modelle und
  Simulationen, Prozesse und Kreisläufe deiner Geschichte, Zoom-Stufen, Vergleichsbilder. Bearbeite lieber eine
  vorhandene Vorlage (Farben, Ausschnitt, Ebenen), als neu zu zeichnen. Schreib im Plan unter „Key decisions“ zu jeder
  neuen Zeichnung, welche Vorlagen du geprüft hast und warum keine passte.
- **Zeichnen, Illustrieren und 3D gibst du einem Agenten mit dem Modell Fable** (Werkzeug `Agent` mit
  `model: "fable"`). Du zeichnest nicht selbst. Gib ihm einen vollständigen Auftrag: Zweck und Aussage des Bildes,
  Zielgruppe (Alter), Format (SVG, Größe, viewBox), festgelegte Farben und Formen aus diesen Regeln, Beschriftung über
  Legende oder Props, kein Text im SVG, freie Fläche für das Lizenz-Abzeichen, Barrierefreiheit (Kontrast mindestens
  4,5:1, nicht nur Farbe als Unterschied). Prüf das Ergebnis selbst bei 360 und 1280 px und lass nachbessern.
- **Lizenz der Zeichnungen:** eigene Werke, CC BY-SA 4.0, Urheber Oliver Jägle. Vorlage aus einem fremden Bild nur,
  wenn dessen Lizenz die Bearbeitung erlaubt; dann wie oben nachweisen.
- **3D** nur, wo der Raum der Inhalt ist (Bau der Zelle, Herz, Auge, Blüte, DNA-Doppelhelix). Die Größe einer
  3D-Ansicht darf dafür bewusst über dem üblichen Budget liegen (Mensch, 2026-12-08). Die Runtime kann aber noch keine
  3D-Bibliothek laden: Eine Komponente hat im Build hart höchstens 20 kB gzip und importiert nur `vue` und die
  Runtime. Ein 3D-Betrachter (glTF, lädt erst auf Klick, wie die SQL-Engine) kommt als Baustein in app-templates; der
  Orchestrator meldet, wenn er da ist. Bis dahin:
  1. Der Fable-Agent baut das Modell als **glTF/GLB** (CC BY-SA 4.0) und legt es mit Quelle nach `assets/3d/`, damit
     es später in den Betrachter kommt.
  2. Er rendert daraus **vorgerenderte Ansichten** nach `src/images/`: mehrere Ansichten oder eine Bildfolge, durch die
     ein Regler dreht (Bilder zählen nicht zum Budget der Komponente).
  3. Melde dem Orchestrator jede Seite, die mit echtem 3D deutlich besser würde, mit Modell und Grund.
  Fremde 3D-Modelle (z. B. NIH 3D, Smithsonian 3D, Sketchfab) nur mit CC0 oder CC BY / CC BY-SA, nachgewiesen wie
  Bilder.

### Allgemein

- **Kein übersetzbarer Text im SVG.** Beschriftung über `labelled-figure` mit Legende oder eine Anzeige-Komponente
  mit Texten als Props. SVG-Beschriftungen messen; unten rechts etwa 35 Einheiten frei für das Lizenz-Abzeichen.
- Ein Bild, das zur Übung gehört, kommt als `material` in die Frage. Ein Bild verrät keine Lösung.

## 6. Ablauf, Rechte, Meldungen

- **Session:** Sonnet, Umgebung „lernapps Explainer“ mit Internetzugriff (für Recherche und Bildquellen). Das
  Setup-Skript dieser Umgebung (Sprachausgabe) schlägt fehl; das brauchst du nicht. Schlag keine Änderung der Umgebung
  vor, sondern mach weiter.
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
  meisten Funde liegen zwischen den Seiten. Ihre Funde und deine Änderungen stehen im PR. Beide bekommen zusätzlich
  den Prüfauftrag **„Anspruch der Übungen“** aus Nachtrag 4, wörtlich.
- **Prüfen über Eigenschaften:** Probier per Skript alle möglichen Antworten jeder Übung durch. Leite falsche Antworten
  aus der richtigen ab; jede muss scheitern. Typische Fehler müssen paarweise unterscheidbar sein.
- **Geteilte Komponenten:** Nach jeder Änderung alle Kapitel bei 360 und 1280 px ansehen (kleine Playwright-Skripte).
- **YAML und Markdown:** `\$` und `\*` in Übungstexten; ein `#` ohne Anführungszeichen schneidet den Rest ab.
- **Funde an Vorlage, Werkzeug und Karte** behebst du nicht selbst. Melde sie dem Orchestrator. Eine Umgehung eines
  Plattformfehlers bekommt `TODO(app-templates …)`.
- **Kurz berichten:** Entscheidung und Grund. Was du nicht geprüft hast, nennst du als ungeprüft.

## Nachträge

**1 · 2026-12-08 · Neue Bausteine in app-templates (Orchestrator)**
- Es entstehen der Block `model-3d` (3D-Betrachter für GLB, lädt auf Klick, eigenes Budget) und ein Ausbau von
  `ordering` (Ziehen und Tastatur, Einträge mit Bild, `layout: list | timeline | cycle`, Gruppen `{ group: [ … ] }`,
  `mistakes` mit falschen Folgen). Bis zur Veröffentlichung: heutiges `ordering`, im Plan „ordering+“ vermerken;
  3D wie in Abschnitt 5. Der Orchestrator meldet die Version.

**2 · 2026-12-08 · Klexikon als Quelle (Mensch)**
- Das **Klexikon** (https://klexikon.zum.de) und das MiniKlexikon sind eine gute Quelle für Kinder von 5 bis 15
  Jahren: Fakten, Sprachniveau und Bilder.
- **Texte** stehen unter CC BY-SA 4.0, wie unsere Inhalte. Schreib trotzdem eigene Sätze für deine Seite. Übernimmst
  oder bearbeitest du einen Satz oder Absatz, nenne Artikel, Link und Lizenz in der Medienübersicht bzw. im Nachweis
  der Seite.
- **Bilder** haben jedes eine eigene Lizenz: Öffne die Dateiseite (`/wiki/Datei:…`) und prüf sie dort, wie in
  Abschnitt 5. Die meisten kommen von Wikimedia Commons; nenne dann die Commons-Seite und den Urheber als Quelle.

**3 · 2026-12-08 · Vorhandene Bilder vor neuen Zeichnungen (Mensch)**
- „Wir sollten nichts neu erfinden, wo es schon gute Quellen gibt.“ Abschnitt 5 ist angepasst: Erst eine gute, frei
  lizenzierte Zeichnung suchen und nehmen (Klexikon, Commons, Servier, NIH BioArt, LadyofHats). Nur was es nicht
  gibt, lässt du von Fable zeichnen, und dann am besten als Bearbeitung einer Vorlage.
- Beispiel: Für das Skelett gibt es `Human bones.svg` (Klexikon „Skelett“, CC BY-SA 3.0, Kazukiokumura) und
  `Human skeleton front en.svg` (gemeinfrei, LadyofHats). Beide sind besser als eine neue Zeichnung.
- CC BY-SA 3.0 und 2.x darfst du übernehmen und bearbeiten. Die Bearbeitung steht dann unter CC BY-SA 4.0, wie
  unsere Inhalte. Nenne Urheber, ursprüngliche Lizenz und Bearbeitung im Nachweis.
- Prüf deine schon gebauten Seiten: Jede selbst gezeichnete Abbildung, für die es eine gute Vorlage gibt, ersetzt du.

**4 · 2026-12-08 · Anspruch der Übungen (Mensch)**
- Neue Regel in Abschnitt 4: keine trivialen Übungen, mindestens die Hälfte im Anforderungsbereich II/III, falsche
  Antworten aus echten Fehlvorstellungen.
- Beide Prüfer (Lernende und Fachprüfer) bekommen diesen Auftrag zusätzlich, wörtlich:

  > Prüf jede Übung der App auf ihren Anspruch. Beantworte für jede: (1) Könnte ein Kind der Klasse <Stufe> sie
  > richtig lösen, ohne die Seite gelesen zu haben, nur mit Alltagswissen, aus dem Titel oder durch Ausschluss
  > absurder Optionen? Dann ist sie trivial. (2) Was muss man dafür können: wiedergeben, anwenden, erklären oder deuten?
  > (3) Sind die falschen Antworten Fehlvorstellungen, die Kinder wirklich haben? Melde jede triviale Übung mit Zitat
  > und einem Vorschlag, was sie stattdessen fragen könnte: einen neuen Fall, eine Beobachtung deuten, eine Vorhersage
  > begründen. Melde je Seite den Anteil der Übungen, die mehr als Wiedergabe verlangen.

- Prüf die Übungen deiner schon gebauten Seiten selbst nach dieser Regel, bevor du weiterbaust, und ersetz triviale.

**5 · 2026-12-08 · 3D-Modelle und neue Tooling-Version (Orchestrator)**
- **Version:** `@lernapps/tooling` 0.24.1 bringt `@lernapps/app-templates` 0.39.0 und die neuen Prüftexte (Lernende
  fragen nach trivialen Übungen; neuer Prüftext `subject.md` für den Fachprüfer, ein Sub-Agent in der Rolle einer
  Fachlehrkraft). Heb deine App mit `npx --no -- lernapps update` darauf (vorher `.epic/` kurz wegschieben, falls es
  abbricht) und lies danach `AGENTS.md` und die geänderten Skills. Nachtrag 4 bleibt zusätzlich gültig.
- **3D ist eine Option von `labelled-figure`**, kein eigener Block. Nachtrag 1 und der Abschnitt „3D“ in Abschnitt 5
  sind damit überholt, soweit sie `model-3d` nennen:
  ```yaml
  - type: labelled-figure
    image: images/zelle.svg        # Poster: Modell von vorn, Marker an den Teilen
    alt: …
    caption: …
    source: …
    licence: …
    model: models/zelle.glb
    labels:
      - { x: 44, y: 46, node: Zellkern, text: Zellkern }   # node = Name des Teils im Modell
  ```
  - Datei `src/models/<name>.glb` (glTF 2.0 binär) und daneben `src/models/<name>.yaml` mit `title`, `source`,
    `author`, `licence` (alle Pflicht).
  - In der App: `npm install --save-dev --save-exact three@0.187.0`.
  - Der Build bricht ab: Marker ohne `node`, `node` fehlt im Modell oder doppelt, Modell unbenutzt oder ohne Nachweis,
    Nachladen von außen oder Dekoder (Draco, meshopt, KTX2), über 3 MB (Warnung ab 1,5 MB), 150 000 Dreiecke, Texturen
    über 2048 px.
  - Ohne JavaScript und vor dem Klick zeigt die Seite das Poster mit Markern und Legende. Der Klick lädt three.js und
    das Modell. Drehen, Zoomen, Teile ein- und ausblenden.
  - Übung „Benenne die Teile“: `matching` mit der Abbildung als `material`, `legend: false`, `pairsFrom: material`.
    Das Modell zeigt nur.
  - Beispiel: lernapps/app-templates `test/fixtures/explainer-biology`.
  - Nachtrag 3 gilt auch hier: Prüf zuerst freie Modelle (NIH 3D, Sketchfab nur CC BY/CC BY-SA/CC0,
    Smithsonian 3D CC0). Fable baut nur, was es nicht gibt. Die Teile brauchen eindeutige Namen (`node`).
  - 3D nur, wo der Raum der Inhalt ist. Prüf es auf einem schwachen Gerät (Playwright mit CPU-Drosselung); ungeprüft
    ist der Lauf auf echten Schul-Tablets.
- **Reihenfolge-Übung** (`ordering+`): kommt nicht in diesem Release. Bleib beim heutigen `ordering` und deinen
  Markierungen `# ordering+`.


**6 · 2026-12-08 · BodyParts3D für 3D-Anatomie (Mensch)**
- Für 3D-Modelle des menschlichen Körpers ist **BodyParts3D** (DBCLS, CC BY-SA 2.1 JP) die erste Quelle, alternativ
  **Z-Anatomy** (CC BY-SA 4.0, darauf aufgebaut). Jedes Teil hat einen anatomischen Namen; du nimmst nur die Teile,
  die du brauchst, vereinfachst sie und gibst jedem Marker einen eindeutigen `node`. Bearbeitung unter CC BY-SA 4.0,
  Nachweis in `src/models/<name>.yaml` mit Quelle, Urheber, ursprünglicher Lizenz und Bearbeitung.
- Nur Skelett, Gelenke und einzelne Organe (z. B. Herz und Lunge in #411, Auge in #412). Keine Geschlechtsorgane,
  kein ganzer Körper mit Weichteilen.
- Grenzen wie in Nachtrag 5; unter 1,5 MB je Modell anstreben. Prüf jedes Modell in vier Drehungen: Jeder Marker sitzt
  in mindestens einer Ansicht sichtbar am richtigen Teil, auch nach dem Drehen ist das Innere erkennbar.
- #410 wird erst mit 3D veröffentlicht (Skelett, Schulter- und Ellbogengelenk).
- Ergänzung (aus #407): **Poster und Modell zeigen dieselbe Ansicht.** Der Betrachter setzt jeden Marker im Modell auf
  den Punkt des Teils, der den Poster-Koordinaten am nächsten liegt. Ein anderes Poster (z. B. ein Längsschnitt)
  lässt Marker im Modell übereinanderrutschen. Darum: Poster = Rendering der ersten Modell-Ansicht; eine Zeichnung
  (Schnitt, Schema) steht als eigene Abbildung daneben. Legendentexte kurz (nur der Name des Teils), die Erklärung
  steht im Text. Bei 360 px prüfen, dass der Knopf „3D-Modell laden“ keine Marker verdeckt.

**7 · 2026-12-08 · Struktur und Funktion (Mensch)**
- „Im gesamten Fach Biologie ist es immer wichtig, dass der Zusammenhang zwischen Struktur und Funktion klar wird.
  Das heißt auch, dass dieser logisch von Anfang bis zum jeweiligen Ende kindgerecht erklärt wird, bevor Fragen dazu
  kommen.“ Das gilt für jede Seite jedes Explainers und geht allen anderen Regeln zu Aufbau und Übungen vor.
- **Auf jeder Seite:** Zu jedem Teil, das die Seite zeigt oder benennt (Organ, Zellteil, Blütenteil, Knochen, Gelenk,
  Organell …), steht im Text, wie es gebaut ist und wozu es dient, und **warum** es gerade so gebaut ist („weil …,
  darum …“). Die Kette ist vollständig: vom Bau über den Grund bis zur Aufgabe, ohne Sprung. Ein Name ohne Funktion
  oder eine Funktion ohne Bau reicht nicht.
- **Reihenfolge:** Erst die ganze Erklärung, dann die Übungen. Keine Übung fragt einen Zusammenhang ab, den die Seite
  vorher nicht vollständig erklärt hat. Auch der Einstieg verrät keinen Zusammenhang, den die Seite erst später
  erklärt, und fragt ihn nicht ab.
- **Kindgerecht:** in der Sprache der Stufe, mit einem Bild oder Vergleich aus dem Alltag, wo es hilft (z. B.
  Darmzotten: viel Fläche wie ein Handtuch; Gelenkknorpel: glatt wie Eis), und mit dem Hinweis, wo der Vergleich
  nicht passt.
- **Übungen:** Mindestens eine Übung je Seite verlangt, von einem Bau auf eine Funktion zu schließen oder umgekehrt,
  an einem Fall, der nicht auf der Seite steht.
- **Prüfen:** Geh jede Seite deiner App durch und schreib für dich eine Tabelle Teil | Bau | Funktion | Grund | Stelle
  im Text | Übung dazu. Jede leere Zelle ist ein Fund. Beide Prüfer bekommen diese Frage zusätzlich zu ihrem
  Prüftext: „Ist für jedes Teil erklärt, wie Bau und Aufgabe zusammenhängen, vollständig und vor jeder Frage dazu?“


**8 · 2026-12-12 · Bilder, wenn Wikimedia drosselt (Orchestrator)**
- Commons, die Wikipedia-API und Openverse antworten aus der Umgebung oft mit 429 (gemeinsame Proxy-Adresse). Dann:
  1. **Fotos von Arten: iNaturalist** (erreichbar): `https://api.inaturalist.org/v1/observations?taxon_name=<Art>&photo_license=cc0,cc-by,cc-by-sa&quality_grade=research&per_page=20`; Datei über `photos[].url` mit `large` (1024 px) oder `original` statt `square` auf `inaturalist-open-data.s3.amazonaws.com`. `license_code` → `licence` (SPDX), `attribution` → `author`, Quelle = Beobachtungs-URL. Jedes Foto selbst ansehen.
  2. **GBIF** (`api.gbif.org/v1/occurrence/search?mediaType=StillImage&…`) als Ausweichquelle, Lizenz je Bild prüfen.
  3. **Commons** über den Web-Fetch-Agenten (Agent-Werkzeug, Typ `web-fetch`), eine Datei nach der anderen, mit Pausen.
  4. Erst dann Fable.

**9 · 2026-12-13 · Z-Anatomy erlaubt (Mensch)**
- Z-Anatomy darf neben BodyParts3D als Quelle für 3D-Anatomie dienen, wo es mehr zeigt (z. B. Lungenlappen, Ohr). Nimm
  die Fassung, die heute unter CC BY-SA 4.0 steht, und schreib Version bzw. Abrufdatum und Lizenz in den Nachweis
  (`src/models/<name>.yaml`). Bearbeitung unter CC BY-SA 4.0. Grenzen und Prüfung wie Nachtrag 5 und 6.
