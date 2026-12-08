# Auftrag: lernapps/apps#408

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Evolution: Wie Vielfalt entsteht

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, dass sich Lebewesen über sehr lange Zeit verändert haben, weil Individuen sich unterscheiden und die besser Angepassten mehr Nachkommen haben, und dass so neue Arten entstehen; Fossilien und Stammbäume zeigen diese Geschichte, auch die des Menschen.

| | |
|---|---|
| Explainer | Strang-App `biologie/vielfalt` (Strang „Vielfalt und Veränderung von Lebewesen“) |
| Stufen | 9-10 |
| Kapitel · Bausteine | 4 · 11 |

## Didaktik
Zwei Werkzeuge, die zusammen wachsen: eine **Simulation einer Population** (Käfer verschiedener Farbe, Vögel als Fressfeinde, Generation für Generation; später mit Mutation, Isolation und Zufall) und eine **Zeitleiste der Erdgeschichte** (als ein Tag mit 24 Stunden), in die Fossilien, Erdzeitalter und Stammbaum-Verzweigungen eingetragen werden. Das Denken in Populationen und langen Zeiträumen ist das Lernziel; Fehlvorstellungen („die Giraffe streckt sich“, „der Mensch stammt vom Affen ab“) werden offen geprüft.

## Abgrenzung
Hier geht es um Ursachen und Spuren der Evolution. Nicht hier: Angepasstheit als Beschreibung und Züchtung (#406), DNA, Chromosomen und Meiose (#404), Gene, Allele und Erbgänge (#409). Mutation und Modifikation stehen hier, weil sie die Variation liefern, die die Selektion braucht.

## Kapitel

### 1 · Darwins Idee: Variation und Selektion (9-10)
Ich kann Darwins Evolutionstheorie mit Variation, Überproduktion und Selektion erklären und Mutation von Modifikation unterscheiden.

*Führt die Simulation ein: Erst züchtet der Mensch (Anknüpfen an die Züchtung aus 5-6), dann „züchtet“ die Umwelt. Die Kinder sehen, wie sich die Farbanteile der Käferpopulation über Generationen verschieben. Mutation (neue Farbe in der DNA) und Modifikation (Pflanze im Schatten und in der Sonne) werden im Vergleich geprüft: Was wird vererbt?*

Bausteine: [Darwins Evolutionstheorie](https://lernapps.net/apps/map/biologie/c/evolutionstheorie-darwin/) · [Angepasstheit durch Selektion](https://lernapps.net/apps/map/biologie/c/angepasstheit-selektion/) · [Mutation und Modifikation](https://lernapps.net/apps/map/biologie/c/mutation-und-modifikation/)

### 2 · Spuren der Zeit: Fossilien und Erdzeitalter (9-10)
Ich kann erklären, wie Fossilien entstehen und was sie über die Erdzeitalter erzählen.

*Führt die Zeitleiste ein: Die Erdgeschichte als ein Tag, der Mensch erscheint in den letzten Sekunden. Fossilien werden virtuell ausgegraben und nach Gesteinsschichten datiert; Brückentiere (Archaeopteryx) werden in die Zeitleiste gesetzt.*

Bausteine: [Fossilien](https://lernapps.net/apps/map/biologie/c/fossilien/) · [Erdzeitalter](https://lernapps.net/apps/map/biologie/c/erdzeitalter/)

### 3 · Stammbäume und die Evolution des Menschen (9-10)
Ich kann Stammbäume lesen, das natürliche System als Ausdruck der Verwandtschaft erklären und die Evolution des Menschen beschreiben.

*Greift die Zeitleiste auf: Aus ihr wächst ein Stammbaum, dessen Äste sich in der Zeit verzweigen. Ähnlichkeiten aus den Steckbriefen (#406) werden als Verwandtschaft gedeutet. Der Mensch wird auf seinem Ast eingeordnet (gemeinsame Vorfahren mit den Menschenaffen, nicht „vom Affen“).*

Bausteine: [Stammbäume der Evolution](https://lernapps.net/apps/map/biologie/c/stammbaum/) · [Natürliches System](https://lernapps.net/apps/map/biologie/c/natuerliches-system/) · [Evolution des Menschen](https://lernapps.net/apps/map/biologie/c/evolution-des-menschen/)

### 4 · Wie neue Arten entstehen (9-10)
Ich kann erklären, was eine Art ist, und mit den Evolutionsfaktoren beschreiben, wie aus einer Art zwei werden.

*Erweitert die Simulation: Die Population wird durch einen Fluss oder ein Gebirge getrennt, Mutation, Selektion und Zufall wirken auf beiden Seiten verschieden. Am Ende prüft der Artbegriff (fruchtbare Nachkommen?), ob zwei Arten entstanden sind. Ein Fall: die Darwinfinken.*

Bausteine: [Biologischer Artbegriff](https://lernapps.net/apps/map/biologie/c/artbegriff/) · [Evolutionsfaktoren](https://lernapps.net/apps/map/biologie/c/evolutionsfaktoren/) · [Artbildung](https://lernapps.net/apps/map/biologie/c/artbildung/)

Ausnahme: `artbegriff` (7-8) steht allein in seiner Stufe und seinem Strang. Er ist die Frage, mit der die Artbildung beginnt und endet; ein eigenes 7-8-Kapitel mit einem Baustein wäre zu klein. Die Seite zum Artbegriff braucht nur `fortpflanzung-wirbeltiere` und ist in 7-8 allein nutzbar.

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/vielfalt`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 11 Bausteine.
- `lernapps check` meldet keine Fehler.
