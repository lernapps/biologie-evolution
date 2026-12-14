---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 2
failedChecks: { app-content-guide: 2, checks-pass: 9, explainer-readable-without-js: 1 }
---

# Plan: biologie-evolution, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 9-10 erklären, wie aus Variation und Selektion über lange Zeit neue Arten entstehen. Sie lassen eine
Käfer-Population über Generationen laufen, tragen Fossilien in eine Zeitleiste der Erdgeschichte ein, lesen Stammbäume
und ordnen den Menschen auf seinem Ast ein (Issue lernapps/apps#408, Welle 3, Repo lernapps/biologie-evolution).

## Key decisions

- Archetyp: `explainer` mit Vue-Komponenten (Simulation, Zeitleiste, Stammbaum). Grund: Lernende brauchen erst
  Erklärungen und Abbildungen, dazwischen Übungen; die Simulation ist eine Komponente innerhalb einer Seite, kein
  eigenes Spiel (`interactive` passt nicht: 11 Bausteine auf Seiten mit Text).

- `scope` in app.yaml: nein. Grund: keine `open-task`, kein Material des Menschen, dem der Tutor folgen müsste.

## Notes

**Fach/Strang:** Biologie, Strang `biologie/vielfalt` (Karte: lernapps.net/apps/map/biologie.json, geöffnet). Stufe 9-10, dazu `artbegriff` (7-8).

**Kompetenzen je Kapitel (Ids aus der Karte):**
1. Darwins Idee: `evolutionstheorie-darwin` (Schritt 1), `angepasstheit-selektion`, `mutation-und-modifikation`
2. Spuren der Zeit: `fossilien`, `erdzeitalter`
3. Stammbäume und der Mensch: `stammbaum`, `natuerliches-system`, `evolution-des-menschen`
4. Neue Arten: `artbegriff` (7-8, steht am Anfang und Ende), `evolutionsfaktoren`, `artbildung`
Voraussetzungen von außen (Sammel-Wiederholung am Kapitelanfang): `zuechtung`, `angepasstheit-fortbewegung`, `dna-modell`, `meiose`, `fortpflanzung-wirbeltiere`.

**Wiederkehrende Bilder:** (1) Käfer-Simulation, wächst von Kapitel 1 (Selektion) bis 4 (Isolation, Zufall). (2) Zeitleiste der Erdgeschichte als Uhr mit 24 Stunden (Erde 0:00, heute 24:00), wächst zum Stammbaum. Form, Farben, Maßstab: Vorschlag im Checkpoint.

**Übung je Kompetenz:** Simulation vorhersagen und deuten, Daten deuten (Birkenspanner, Darwinfinken), Fehler in Aussagen finden (Lamarck, Leiter), Zeitleiste ordnen und Uhrzeit rechnen, Stammbaum aus Merkmalsmatrix ableiten, Fälle zum Artbegriff bewerten.
Fehlvorstellungen: „die Giraffe streckt sich“, „das Tier wollte“, Einzelne passen sich an, Evolution hat ein Ziel, „vom Affen“, Leiter, Gegenwartsarten sind Vorfahren, Mutation ist immer schlecht/gezielt.

**Quellen (geöffnet):** .vibe/research/fakten-1-2.md, fakten-3-4.md (je Aussage zwei Quellen, Lücken am Ende der Dateien), bilderliste.md.
Wichtige Funde: Birkenspanner nach Stand der Forschung darstellen (Mutation im Gen cortex um 1819, Majerus/Cook 2012); Silbermöwe ist keine Ringspezies (Liebers 2004), Grand-Canyon-Hörnchen-Paar nicht belegt; 98,8 % gilt nur für Einzelbasen (ca. 95 % insgesamt); Neandertaleranteil 1-4 %; Homo sapiens ca. 300 000 Jahre (Jebel Irhoud 315 000 ± 34 000); Klexikon-Zahlen teils veraltet; ICS-Tafel 2024/12 für Grenzen. Ungeprüft: Schnabeltiefe-Mittelwerte Darwinfinken (Quelle 403), Cook 2012 im Original, Weismann-Versuch nur eingeschränkt.

**Scope:** Drin: alle 11 Bausteine, Simulation, Zeitleiste, Stammbaum, Menschwerdung als Busch. Draußen: DNA-Bau, Meiose, Gene und Erbgänge (andere Explainer), Züchtung und Steckbriefe (#406). Nur Deutsch. Keine Bilder, die Evolution als Leiter zeigen; Haeckel-Stammbaum weggelassen.

**Ganze-App-Check (Lernende und Fachprüfer, 2026-12-13):** Gefunden und behoben: Stammbaum-Stelle 6 fehlte in der Logik (falsche Rückmeldung bei Federn und Haaren), Dinosaurier auf 230 Mio. Jahre (22:47 Uhr) gesetzt, Mutationsrate „60 bis 70“, Apfelfliege (ab 1864 belegt, Weibchen und Männchen), Vereinfachung der Wirbeltiertabelle benannt (Fische, Vögel als Reptilien, Lungenfische), Bau und Aufgabe der Merkmale (Lungen, Fruchtblase, Hornschuppen, Haare, Federn) vor der Aufgabe ergänzt, Zeitleiste mit drei Markerzeilen und größerer Schrift, Ausblicke korrigiert (Stammbaum, Primaten, Vorfahren), Personen beim ersten Auftritt eingeführt, Rekombination und Population definiert, „500 Käfer“ durch 100 ersetzt. Antwortmuster (richtige Option längste und meist Platz 1 oder 2, absurde Ablenker, Lamarck siebenmal) und triviale Übungen: einem Überarbeitungs-Agenten übergeben.
Ungeprüft: Tiktaalik- und NHM-Seiten (429 und 504, Wikimedia gedrosselt), Fachurteile der Prüfer teilweise aus Fachwissen, Hirnvolumen-Spannen (Quellen widersprechen sich), Schnabeltiefe-Mittelwerte der Darwinfinken (keine Zahlen verwendet), Anatomie der Schädelzeichnung (Fable, nach Augenmaß), Lizenzseiten der Commons-Bilder (nur Darwin-Foto über Metadaten geprüft), echtes Gerät (Schul-Tablet) für die Simulationen.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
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
      Creator: Orchestrator: Ja, sehr gründlich. Zeitleiste: waagerechter Streifen mit Lupe auf die letzte Stunde und die letzten Sekunden, 24-h-Uhrzeit als Beschriftung; Erdzeitalter in ICS-Farben, Kontrast prüfen, Zeitalter zusätzlich beschriftet. Am Checkpoint Musterseite Datei, Maße, Farben melden. Funde 1-4 richtig: Birkenspanner nach heutigem Stand, Silbermöwe und Hörnchenpaar weglassen, Zahlen mit Spannen und etwa. Bilder: GBIF (FOSSIL_SPECIMEN), iNaturalist (Birkenspanner hell/dunkel getrennt, dann nebeneinander), NIH/Servier für Schemata; Hominiden-Schädel und Dinosaurier GBIF/Museen CC0/CC BY, sonst Fable als Schema (Schädelumrisse), kein Marsch vom Affen zum Menschen. Darwinfinken-Werte ohne geöffnete Quelle keine Zahlen, als Modell im Text kennzeichnen.

### Answers

<!-- Antworten stammen aus dem Session-Auftrag des Orchestrators (.epic/session-auftrag.md, .epic/auftrag.md, .epic/regeln.md), der hier die Rolle des Menschen hat. -->

- Goal: Leitidee des Issues #408: Ich verstehe, dass sich Lebewesen über sehr lange Zeit verändert haben, weil Individuen sich unterscheiden und die besser Angepassten mehr Nachkommen haben, und dass so neue Arten entstehen; Fossilien und Stammbäume zeigen diese Geschichte, auch die des Menschen.
- Learners: Biologie, Klassen 9-10 (14 bis 16 Jahre); Vorwissen aus 5-6: Züchtung, Angepasstheit; Zelle, DNA und Meiose kommen aus anderen Explainern (Sammel-Wiederholung).
- Model and focus: Muster sind biologie-koerper, -pflanzen, -zelle, -sexualitaet (Seitenaufbau, Figuren, 3D, Grenzfälle). Schwerpunkt laut Epic: Simulation einer Population und Zeitleiste der Erdgeschichte, nicht Steckbriefe.
- Hurdles: „die Giraffe streckt sich“, „das Tier wollte“, „der Mensch stammt vom Affen ab“, Evolution als Leiter, Evolution ist zielgerichtet, Einzelne passen sich an.
- Content: Claude aus geöffneten Quellen; Bilder frei lizenziert (Regeln Abschnitt 5, Nachtrag 8).
- Amount: Welle 3: 4 Kapitel, 11 Bausteine (10 in 9-10, `artbegriff` aus 7-8 mit).
- Languages: nur Deutsch (Regeln Abschnitt 2).
- Look and feel: fixed by the archetype (Look der Runtime, Muster der vier Apps; Dark Mode der Runtime).
- Terms: Angepasstheit (nicht „Anpassung“), Variation, Selektion, Mutation, Modifikation, Vermutung/Variable/Kontrolle/Ergebnis.
- Finding the app: Evolution, Darwin, Selektion, Fossilien, Stammbaum, Artbildung, Klasse 9 10 Biologie.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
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
      Creator: Orchestrator: Ja. Gemeinsame Gruppe Klasse 9b, Herr Okafor, Lernende aus Pool Lena, Tarik, Mia, Ida, Karim; Figuren beim ersten Auftritt kurz einführen. Schädelumrisse und Fossilisationsschema von Fable, wenn GBIF nichts Brauchbares liefert; geprüfte Vorlagen im Plan nennen. Musterseite darwin mit KaeferSimulation, davor ErdZeitleiste. Beim Bauen prüfen, ob zwei kurze Seiten zusammengehören.

### Content method

**Kapitel und Seiten** (eine Kompetenz, eine Seite; Sammel-Wiederholung am Kapitelanfang, wo Voraussetzungen von außen kommen):
1. `darwin-idee` · Darwins Idee: `recap` (zuechtung, angepasstheit-fortbewegung, dna-modell) → `darwin` → `selektion` → `mutation-modifikation`
2. `spuren-der-zeit` · Fossilien und Erdzeitalter: `fossilien` → `erdzeitalter`
3. `stammbaum-mensch` · Stammbäume und Mensch: `stammbaum` → `natuerliches-system` → `evolution-des-menschen`
4. `neue-arten` · Wie neue Arten entstehen: `recap` (meiose, fortpflanzung-wirbeltiere) → `artbegriff` → `evolutionsfaktoren` → `artbildung`

**Wiederkehrende Bilder und Komponenten** (warum Komponente: kein Block kann sie zeigen oder prüfen; jede hat eine statische Form, `describe` und höchstens 20 kB gzip):
- `KaeferSimulation`: Käfer in zwei Farben auf Boden, Vögel fressen auffällige Käfer, Generation für Generation Balken der Farbanteile. Lernende sagen zuerst voraus (Vermutung), lassen laufen, vergleichen. Wächst per Props: K1 Selektion (darwin, selektion), Mutation tritt auf (mutation-modifikation), K4 Zufall in kleiner Population (evolutionsfaktoren), Fluss/Gebirge trennt zwei Teilpopulationen (artbildung). Zeichnung der Käfer im Code, kein Text im SVG.
- `ErdZeitleiste`: waagerechter Streifen der Erdgeschichte als 24-h-Tag (Erde 0:00, heute 24:00), ICS-Farben der Zeitalter, Zeitalter zusätzlich beschriftet, Lupe auf die letzte Stunde und die letzten Sekunden, Uhrzeit als Beschriftung, Mio. Jahre darunter. Wächst: K2 Zeitalter und Fossilien, K3 Menschenfunde, K4 Artbildungsfälle. Daten in `src/data/erdzeitalter.yaml`, `ereignisse.yaml`.
- `StammbaumBauen`: Merkmalsmatrix (Tabelle); Lernende setzen, wo ein Merkmal entstand, der Baum entsteht; Äste ohne „höher/niedriger“. Prüft Gruppierung, nicht Zeichnung.

**Seitenaufbau** wie die Muster: Ziel mit Frage, Einstieg (beobachten/vorhersagen), Erklärung mit Bild/Legende/Definition, Merke, Aufgaben (mindestens Hälfte Anwenden/Deuten; mindestens ein Fall, der nicht auf der Seite steht), Ausblick. **Figuren:** Klasse 9b im Naturkundemuseum (Ida, Karim, Lena, Herr Okafor), Fälle als Nachrichten oder Beobachtungen; Namen und Alter einmal im Content-Guide.
**Struktur und Funktion (Nachtrag 7):** je Teil Bau → Grund → Aufgabe: Tarnfarbe, Finkenschnäbel (Form passt zur Nahrung, keine Absicht), homologe Gliedmaßen, Schädelmerkmale (Hinterhauptsloch, Becken). Tabelle `.vibe/research/struktur-funktion.md` je Seite.
**Übungsmuster:** Vorhersage begründen (Simulation), Daten deuten (Tabellen/Balken), Fehler in einer Aussage finden, Zuordnen, Ordnen auf der Zeitleiste, Zahlaufgabe Uhrzeit mit typischen Fehlwerten (`number`), Merkmalsmatrix → Stammbaum, Fälle bewerten (Maultier, Liger, Hunderassen), am Kapitelende ein Fall mit Urteil (Antibiotikaresistenz: Fakt oder Wertung). Daten in `src/data/`.
**Bilder:** nach `.vibe/research/bilderliste.md` und Antwort des Orchestrators: GBIF FOSSIL_SPECIMEN, iNaturalist, Servier/NIH, Fable nur für Schädelumrisse und Fossilisationsschema. Kein Leiter-Bild, kein Haeckel-Stammbaum. Birkenspanner nach heutigem Stand, Zahlen mit Spannen und „etwa“; Darwinfinken-Werte nur mit geöffneter Quelle, sonst als Modell gekennzeichnet.
**Engagement je Seite** (Einstieg / Wechsel / Gewinn / Geschichte):
- darwin: Käfer vorhersagen, dann laufen lassen / Simulation, Text, Aufgaben / „Ich erkläre, warum die Farbe sich verschiebt“ / Klasse 9b am Museumsmodell.
- selektion: Birkenspanner-Daten deuten / Bild, Text, Datenaufgabe / Angepasstheit ohne Absicht erklären / Ida bekommt ein Foto.
- mutation-modifikation: zwei Fälle vergleichen (Löwenzahn, Albino) / Tabelle, Fälle / Vererbt oder nicht entscheiden / Karim fragt.
- fossilien: Fossil in Schicht datieren / Schema, Aufgaben / Entstehung erklären / Museumsfund.
- erdzeitalter: Uhrzeit des Landgangs schätzen / Zeitleiste mit Lupe / Zeitleiste füllen / Tagesuhr.
- stammbaum: Matrix → Baum / Bauen, Lesen / Verwandtschaft begründen / Fotovergleich.
- natuerliches-system: Fuchs, Wolf, Katze einordnen / Hierarchie-Tabelle / Einordnen / Museumsschild.
- evolution-des-menschen: Schädelmerkmale vergleichen / Zeitleiste Menschenfunde, Daten / Busch statt Leiter erklären / Lena stellt falsche Frage „vom Affen“.
- artbegriff: Maultier / Fallbeispiele / Fälle entscheiden / Herr Okafor.
- evolutionsfaktoren: kleine Population laufen lassen / Simulation Zufall / Faktoren zuordnen / Käfer weiter.
- artbildung: Fluss trennt Käfer / Simulation mit Isolation, Finken / Entstehung erklären, Artbegriff anwenden / Rückblick.
**Wie ein späterer Agent ein Kapitel ergänzt:** der Content-Guide `.agents/skills/app-content/SKILL.md` nennt Figuren, Komponenten-Props, Datendateien, Übungsmuster.

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite darwin-idee/darwin: Seite Darwins Idee mit Komponente KaeferSimulation (Vorhersage, Lauf, Farbanteile), Erklärung Variation/Überproduktion/Selektion/Fortpflanzungserfolg, Fehlvorstellung Lamarck, Aufgaben; Bild von Darwin; Struktur-Funktion-Tabelle
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. Textmenge nicht kürzen, sondern gliedern (Modell mit eigener Überschrift, Darwins vier Grundgedanken als Liste unter Zwischenüberschrift; über 600 Wörter: Seite teilen). Reiher-Fall als erfundenes Modell ok. Zeitleiste bestätigt (720x150, vier Zoomstufen, zwei Zeilen, ICS-Farben, Beschriftung, Kontrast, Kreide-Satz); letzte Minute bei 360 px lesbar (nummerierte Marker, Liste). Klexikon und UC Berkeley einmal öffnen und gegen die Seite prüfen; Darwin-Foto Lizenz auf der Dateiseite prüfen. Nach der Zeitleiste misst der Fachprüfer die Übungen der ersten zwei Seiten.
- [x] Komponente ErdZeitleiste mit Daten (erdzeitalter.yaml, ereignisse.yaml): Streifen, ICS-Farben, Lupe, Uhrzeit; Test und nojs; Skizze mit Maßen und Farben für den Checkpoint Musterseite
- [x] Kapitel 1 Rest: recap-Seite, selektion (Birkenspanner nach heutigem Stand, Datenaufgaben), mutation-modifikation (Fälle vergleichen), chapter.yaml, Übungen mit Fall
- [x] Kapitel 2: fossilien (Entstehung, Datierung, Brückentier Archaeopteryx/Tiktaalik) und erdzeitalter (ErdZeitleiste, Uhrzeitrechnung), Bilder aus GBIF/iNaturalist mit Nachweis
- [x] Kapitel 3: stammbaum (Komponente StammbaumBauen, Homologie/Analogie), natuerliches-system, evolution-des-menschen (Fossildaten, Stammbusch, Schädelumrisse per Fable-Agent)
- [x] Kapitel 4: recap, artbegriff (Fälle), evolutionsfaktoren (Simulation mit Zufall), artbildung (Simulation mit Trennung, Darwinfinken als Fall); Bewerten am Fall
- [x] Glossar, Medienübersicht, Lizenzdateien (LICENSE, LICENSE-CONTENT.md, README), Selbsteinschätzung je Kapitel, Quellen in app.yaml; Struktur-Funktion-Tabelle für alle Seiten
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Orchestrator (meldet das Ja des Menschen vom 2026-12-14): Ja, veröffentlichen. Ich merge nicht, Merge und Katalogeintrag macht der Orchestrator.
- [x] (skipped: Merge auf main und Veröffentlichen macht der Orchestrator nach dem Ja des Menschen (Auftrag: nie auf main pushen)) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Plan auf main committen: macht der Orchestrator nach dem Merge) Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Evolution: Wie Vielfalt entsteht"
subject: biologie
strand: biologie/vielfalt
grades: [9, 10]
summary: >-
  Lasse eine Käferpopulation über viele Generationen laufen und sieh, wie Auswahl und Zufall sie verändern. Lies die
  Erdgeschichte als Tag mit 24 Stunden, baue Stammbäume, ordne den Menschen auf seinem Ast ein und finde heraus, wie aus
  einer Art zwei werden. Mit Übungen und sofortiger Rückmeldung.
url: https://lernapps.net/biologie-evolution/
keywords: [Evolution, Darwin, Selektion, Mutation, Fossilien, Erdzeitalter, Stammbaum, Artbildung, Darwinfinken, Birkenspanner]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-evolution
commit: 0000000000000000000000000000000000000000  # Platzhalter: der Orchestrator setzt die volle Id nach dem Merge
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  thirdPartyNote: ""
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit-Phase bis zur Vorschau; Checkpoints Recherche, Plan, Musterseite, Veröffentlichen bestanden. Merge und Katalogeintrag liegen beim Orchestrator.

### Creator turns after the plan

Drei Antworten nach der Plan-Bestätigung: (1) Musterseite „darwin“ und Zeitleiste bestätigt (Gliederung statt Kürzen, Quellen prüfen), (2) „Veröffentlichen: fast“ mit vier gezielten Punkten (Absolutwörter, Lamarck, vier Aufgaben, Quellen), (3) das Ja des Menschen zum Veröffentlichen.

### Where I had to guess

(guess) Figurengruppe der Klasse 9b als gemeinsame Gruppe für 9-10 (vom Orchestrator bestätigt). (guess) Zeitleiste mit drei statt zwei Markerzeilen, viewBox 245 statt 150, wegen verdeckter Marker. (guess) Stammbaum der Wirbeltiere stark vereinfacht (Fische als Gruppe, Vögel als Schwestergruppe der Kriechtiere), im Text benannt. (guess) Reiher-Fall als erfundenes Modell. (guess) Käfer-Modell: eine Elternfarbe, keine Rekombination. (guess) Hirnvolumen als „etwa“-Spannen, Schnabelwerte der Finken ohne Zahlen. (guess) Dinosaurier auf etwa 230 Mio. Jahre. Die Pages-Einstellung konnte ich nicht prüfen (API gesperrt).
