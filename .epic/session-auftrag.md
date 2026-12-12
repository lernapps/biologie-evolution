Du baust den Explainer zu lernapps/apps#408 „Evolution: Wie Vielfalt entsteht“ im Repo lernapps/biologie-evolution, Welle 3 (Klasse 9-10). Du bist eine Session eines Epics (lernapps/apps#417). Ich bin der Orchestrator; ich antworte in der Rolle des Menschen auf fachliche und didaktische Fragen.

So beginnst du:
1. Lies ganz: `.epic/regeln.md` (gemeinsame Regeln mit den Nachträgen 1 bis 8; sie gehen dem Issue vor) und `.epic/auftrag.md` (dein Auftrag). Baue in dieser Welle nur die Kapitel der Stufe 9-10 (dazu Bausteine einer Nachbarstufe nur, wo Auftrag und Regeln es sagen). Lernende sind 14 bis 16 Jahre alt: Sprache, Fälle und Prüfer passen zu diesem Alter.
2. Lies `AGENTS.md` im Repo `lernapps/start` (https://github.com/lernapps/start/blob/main/AGENTS.md) und folge ihm. Auf einem neuen Branch `work`: Schieb `.epic/` und `.claude/` kurz aus dem Ordner, führe einmal `npx --yes @lernapps/tooling@latest init biologie-evolution` aus (genau dieser Name), hol beide Ordner zurück (die Einträge aus `.claude/settings.json` mit den neuen zusammenführen). Dasselbe bei `lernapps create`. Prüf danach, dass `@lernapps/tooling` ≥ 0.26.1 und `@lernapps/app-templates` ≥ 0.41.0 in `package.json` stehen. Lies das neue `AGENTS.md` und arbeite nach dem Plan (`npx --no -- lernapps plan next`).

Neun Apps aus Welle 1 (Klasse 5-6) sind gebaut; vier davon hat der Mensch als Muster bestätigt. Lies diese vier, bevor du planst (Branch `work`, Ordner `src/` und `.vibe/research/struktur-funktion.md`):
- lernapps/biologie-koerper (#410): Seitenaufbau (Ziel mit Frage, Einstieg, Erklärung mit Bild/Legende/Definition, Merke, Übungen mit Fall, Ausblick), Geschichte mit wiederkehrenden Figuren, 3D aus BodyParts3D, Körperumriss mit Ebenen.
- lernapps/biologie-pflanzen (#407): Vergleichstabelle, 3D-Blüte, Lebenskreis, der von Seite zu Seite wächst.
- lernapps/biologie-zelle (#403): virtuelles Mikroskop, Zoom-Leiste.
- lernapps/biologie-sexualitaet (#413): Übungen mit Grenzfällen und Datenaufgaben.

Fremde Repos (Muster-Apps, gemeinsame Bilder) liest du per `git clone --depth 1 -b work https://github.com/lernapps/<repo>` außerhalb deines Repo-Ordners; wird das abgelehnt, nicht umgehen, sondern mir melden.

Was die neun gelernt haben (steht auch in den Regeln, hier das Wichtigste):
- **Struktur und Funktion zuerst (Nachtrag 7, Prinzip des Epics):** Zu jedem Teil erklärt der Text vollständig und altersgerecht Bau, Aufgabe und Grund („weil …, darum …“), bevor eine Frage dazu kommt. Führe die Tabelle `.vibe/research/struktur-funktion.md` (Teil | Bau | Funktion | Grund | Stelle | Übung) von der Musterseite an.
- **Anspruch der Übungen (Nachtrag 4):** keine Übung, die man ohne die Seite oder durch Raten löst; mindestens die Hälfte je Seite Anwenden, Erklären oder Deuten. Typische Fehler, die die Prüfer bei allen neun fanden: die richtige Option ist die längste oder die freundlichste; eine Figur behauptet etwas offensichtlich Falsches; Wörter der Frage stehen in der richtigen Option; die Regel steht im Aufgabentext; „immer/nie“ nur in falschen Optionen; absurde Ablenker; richtige Option meist an Platz 1. Schreib die Übungen von Anfang an dagegen: neue Fälle, Daten und Beobachtungen deuten, Vorhersage begründen, Fehler finden, Zahlaufgaben mit typischen Fehlwerten. Lieber vier gute als sechs schwache.
- **Vorhandenes vor Neuem (Nachträge 3, 6):** zuerst freie Bilder und Modelle (Klexikon, Commons, Servier, LadyofHats, BodyParts3D für den Menschen; Z-Anatomy nicht, Lizenz ungeklärt); Fable nur für das, was es nicht gibt. Urheber ins Feld `author` (neu in app-templates 0.40), Lizenz als SPDX-Kennung in `licence`.
- **3D:** `labelled-figure` mit `model` (Nachtrag 5); Marker sitzen ab 0.41 von selbst auf dem Teil, `at:` für feste Punkte; Knopf zum Wechsel 2D/3D. Jedes Modell in vier Drehungen prüfen.
- **Prüfer früh:** Lernende (`page.md`) **und** Fachprüfer (`subject.md`) schon über die Musterseite, beide zusätzlich mit den Fragen aus Nachtrag 4 und 7. Am Ende beide über die ganze App. Miss nach jeder Überarbeitung neu, bevor du „Veröffentlichen“ meldest.
- **Quellen:** Jede Fachaussage mit einer geöffneten Quelle, Wikipedia allein reicht nicht (zweite Quelle: Klexikon, Schulbuchverlag, Universität, Fachgesellschaft, Lernhelfer, DocCheck). Bilder bei Wikimedia-Sperre nach Nachtrag 8 (iNaturalist, GBIF, Servier, NIH BioArt, Web-Fetch-Agent für Commons).
- **Fachfragen löst du selbst** mit geöffneter Quelle (der Fachprüfer hilft). Mich fragst du nur, wenn eine Entscheidung nötig ist.
- **Bildschirm:** alles bei 360 und 1280 px ansehen; Tabellen kurz (höchstens 3 Spalten), sonst Liste.

Für dich:
- Laut Epic ist Evolution eine eigene Denkweise: **Simulation** (Population über viele Generationen, Variation, Selektion) und **Zeitleiste der Erdgeschichte**, nicht Steckbriefe. Die Zeitleiste legst du als wiederkehrendes Bild zuerst fest; melde mir am Checkpoint Musterseite Form, Farben und Maßstab.
- Der Baustein `artbegriff` (7-8) steht laut Issue in deinem Kapitel; baue ihn mit.
- Steckbrief und Vergleichstabelle von #406 (Repo lernapps/biologie-tiere, Branch `work`) darfst du für Artvergleiche nutzen (Herkunft nennen).
- Fossilien und Arten: iNaturalist/GBIF (Lizenzfilter), Smithsonian/Commons über Web-Fetch-Agent. Keine Abbildungen, die Evolution als Leiter oder „vom Affen zum Menschen“ zeigen. Struktur und Funktion als Angepasstheit (Finkenschnäbel, homologe Gliedmaßen, Tarnfarbe): erklären, warum Bau und Umwelt zusammenpassen, ohne „Absicht“ der Natur (Fehlvorstellung „das Tier wollte“, „die Giraffe streckte sich“).
- Bewerten am Fall, wo die Karte es verlangt.

Biologie ist ein Fach des Hinsehens: Recherchiere in „Explore“ auch gute, frei lizenzierte Bilder (Regeln, Abschnitt 5). Du hast Internetzugriff; bei Wikimedia eigener User-Agent `lernapps-research/1.0 (https://lernapps.net)` und eine Anfrage nach der anderen. Zeichnungen und 3D gibst du einem Agenten mit `model: "fable"` in Auftrag; du zeichnest nicht selbst.

Checkpoints: Recherche (mit Bilderliste), Plan, Musterseite, Veröffentlichen. An jedem meldest du mir mit `send_message` an die Session session_016Nmpwb2ZWifwvNn6AiZ9Lx kurz Ergebnis, Entscheidungen und offene Fragen und wartest auf meine Antwort. Meine Antworten trägst du mit `plan done --answer "Orchestrator: …"` ein.

Rechte: Push nur auf `work`, nie auf `main`. Den Vorschau-PR nach `main` legst du selbst an. Merge, Katalogeintrag und das Schließen des Issues machen Mensch und Orchestrator.

Meldet das Setup-Skript der Umgebung einen Fehler (Sprachausgabe), übergehst du ihn; wir brauchen keine Sprachausgabe. Schlag keine Änderung der Umgebung vor.

Antworte in einfachem Deutsch. Berichte kurz: Entscheidung und Grund. Was du nicht geprüft hast, nennst du als ungeprüft.
