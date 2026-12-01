---
title: "Google ermöglicht jetzt das Behalten des Suchverlaufs ohne KI-Training — aber es gibt einen Haken"
description: "Googles neue Datenschutzkontrolle erlaubt es Nutzern, das KI-Training abzulehnen und gleichzeitig den Suchverlauf zu behalten. Aber die Standardeinstellung ist Opt-in, anonymisierte Daten bleiben bis zu 4 Jahre bestehen, und die Einstellungen sind verstreut. Hier erfahren Sie, was Sie wissen müssen."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Google trennt endlich Suchverlauf und KI-Training</h2>
<p><strong>Google</strong> führt eine neue Datenschutzkontrolle ein, mit der Nutzer ihren Suchverlauf behalten können, <strong>ohne dass diese Daten zum Training von KI-Modellen verwendet werden</strong>. Die Einstellung namens <strong>Search Services History</strong> teilt das, was zuvor ein einzelner Schalter war, in separate Kontrollen auf — eine zum Speichern der Suchaktivität und eine zum Erlauben der Nutzung durch Google für das Training generativer KI.</p>
<p>Die Änderung wird in den kommenden Monaten weltweit ausgerollt und stellt das erste Mal dar, dass Google Nutzern eine saubere Möglichkeit gibt zu sagen: „Speichere meinen Verlauf für mich, aber trainiere deine KI nicht damit."</p>

<h2>Was sich geändert hat und warum</h2>
<p>Zuvor kontrollierte Googles Einstellung „Web- & App-Aktivitäten" alles — Suchverlauf, personalisierte Empfehlungen und KI-Training in einem einzigen Schalter. Die neue Konfiguration teilt dies in einzelne Kontrollen auf:</p>
<table>
  <thead>
    <tr><th>Einstellung</th><th>Was sie kontrolliert</th><th>Standard</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Ob Google Ihre Suchaktivität speichert</td><td>AN</td></tr>
    <tr><td>Medien speichern</td><td>Ob Google hochgeladene Bilder, Audio und Video speichert</td><td>AN</td></tr>
    <tr><td>KI-Training</td><td>Ob gespeicherte Daten generative KI-Modelle trainieren</td><td>AN (Opt-out erforderlich)</td></tr>
    <tr><td>Personalisierte Empfehlungen</td><td>Ob Ihre Daten Vorschläge personalisieren</td><td>AN</td></tr>
  </tbody>
</table>

<h2>Die Haken, die Sie kennen müssen</h2>
<p>Obwohl die neuen Kontrollen willkommen sind, kommen sie mit erheblichen Einschränkungen:</p>

<h3>1. Die Standardeinstellung ist Opt-in für KI-Training</h3>
<p>Google hat Nutzer nicht auf eine datenschutzfreundliche Standardeinstellung umgestellt. Sofern Sie die Einstellungen nicht aktiv ändern, werden Ihre Suchdaten — einschließlich über Google Lens hochgeladener Bilder, Sprachabfragen und Dateien — <strong>zum Training von KI-Modellen verwendet</strong>. Dies gilt für Search, Lens, Maps, Translate, Shopping, Flights, Hotels und Gemini Live.</p>

<h3>2. Anonymisierte Daten bleiben bis zu 4 Jahre bestehen</h3>
<p>Selbst nach dem Löschen Ihres Verlaufs kann eine <strong>anonymisierte Version bis zu vier Jahre in Googles KI-Trainingssystemen verbleiben</strong>. Das Löschen trennt die Daten sofort von Ihrem Konto, aber die anonyme Kopie wurde bereits verwendet. Dies ist ein kritisches Detail, das die meisten Nutzer nur entdecken, wenn sie tief in Googles Dokumentation graben.</p>

<h3>3. Die Einstellungen sind verstreut</h3>
<p>Googles Datenschutzkontrollen sind auf mehrere Orte verteilt. Wenn Sie zuvor die Web- & App-Aktivitäten deaktiviert haben und dachten, damit sei alles abgedeckt, <strong>bedeutet die neue Einstellung Search Services History, dass dies nicht mehr der Fall ist</strong>. Sie müssen beide Einstellungen separat überprüfen und anpassen — ein Design, das Datenschutzexperten als unnötig verwirrend kritisiert haben.</p>

<h3>4. Der Umfang geht weit über die Suche hinaus</h3>
<p>Search Services History umfasst weit mehr als Textsuchen:</p>
<ul>
  <li><strong>Google-Lens-Fotos</strong> — Jedes Bild, das Sie für die visuelle Suche aufnehmen, kann gespeichert werden</li>
  <li><strong>Sprachsuchen</strong> — Audioaufnahmen über Google Assistant</li>
  <li><strong>Google-Translate-Eingaben</strong> — Text und Sprache, die Sie zur Übersetzung einreichen</li>
  <li><strong>Maps-Anfragen</strong> — Standortsuchen und Routenanfragen</li>
  <li><strong>Gemini-Live-Interaktionen</strong> — Gespräche mit Googles KI-Assistent</li>
</ul>
<p>Wie Googles eigene Dokumentation feststellt: „Ihre gespeicherten Medien werden auch verwendet, um Google-Dienste und -Technologien zu entwickeln und zu verbessern, einschließlich KI-Modelle und Sicherheitsmaßnahmen."</p>

<h2>So lehnen Sie jetzt ab</h2>
<ol>
  <li>Gehen Sie zu <strong>Meine Google-Aktivitäten</strong> (myactivity.google.com) während Sie eingeloggt sind</li>
  <li>Suchen Sie nach <strong>Search Services History</strong> (wenn Sie es noch nicht sehen, hat der Rollout Ihr Konto noch nicht erreicht — prüfen Sie stattdessen die Web- & App-Aktivitäten)</li>
  <li>Deaktivieren Sie <strong>Medien speichern</strong>, um zu verhindern, dass Bilder, Audio und Video für KI-Training gespeichert werden</li>
  <li>Optional können Sie <strong>Search Services History</strong> vollständig deaktivieren, um zu verhindern, dass jegliche Suchaktivität die KI trainiert</li>
  <li>Überprüfen Sie Ihren bestehenden Verlauf und löschen Sie alles, was Sie nicht behalten möchten</li>
</ol>
<p>Hinweis: Das Deaktivieren von „Medien speichern" blockiert zukünftige Medien vom KI-Training, während Ihr Textsuchverlauf erhalten bleibt. Für maximalen Datenschutz deaktivieren Sie Search Services History vollständig.</p>

<h2>Wie Google im Vergleich zu Wettbewerbern abschneidet</h2>
<ul>
  <li><strong>Google:</strong> KI-Training ist Opt-out (standardmäßig aktiviert). Neue Kontrollen trennen Verlauf und Training</li>
  <li><strong>OpenAI (ChatGPT):</strong> Datenweitergabe ist für Verbraucherkonten standardmäßig aktiviert, mit Opt-out-Möglichkeit</li>
  <li><strong>Anthropic (Claude):</strong> Verwendet ein Opt-in-Modell — Claude nutzt Chat-Daten nicht für KI-Training, es sei denn, Nutzer erlauben es ausdrücklich</li>
  <li><strong>Apple:</strong> On-Device-Verarbeitung für viele KI-Funktionen; Verlagsverträge für Siri-KI nutzen Pay-per-Use-Lizenzierung statt Scraping</li>
</ul>
<p>Googles Ansatz ist besser als gar keine Kontrollen, aber die Opt-out-Standardeinstellung und die 4-jährige anonymisierte Aufbewahrung stellen es hinter Anthropics Opt-in-Modell und Apples On-Device-Ansatz.</p>

<h2>Das größere Datenschutzbild</h2>
<p>Googles neue Einstellungen kommen inmitten wachsender globaler Aufmerksamkeit für KI-Trainingsdatenpraktiken:</p>
<ul>
  <li><strong>Australien</strong> hat gerade verpflichtende KI-Standards angekündigt, teilweise ausgelöst durch unbefugten KI-Zugriff auf Regierungssysteme</li>
  <li><strong>Der EU AI Act</strong> setzt seine phasenweise Umsetzung fort, wobei die Anforderungen an die Datengovernance erweitert werden</li>
  <li><strong>Apple</strong> schließt Pay-per-Use-Verträge mit Verlagen, statt ihre Inhalte ohne Vergütung für das Training zu nutzen</li>
</ul>
<p>Für Nutzer ist der Trend klar: Überprüfen Sie Ihre KI-Training-Einstellungen auf jeder Plattform, die Sie nutzen, denn die Standardeinstellungen begünstigen selten Ihre Privatsphäre.</p>

<h2>Ihre Daten im KI-Zeitalter schützen</h2>
<p>Bei <a href="https://aigradelab.com">AIGradeLab</a> bewerten wir KI-Tools nach Datenschutzpraktiken neben der Leistung. Unser <a href="/de/blog/best-ai-productivity-tools-2026">KI-Tool-Ranking</a> hebt hervor, welche Plattformen Nutzerdaten am verantwortungsvollsten behandeln.</p>
<p>Für Nutzer, die leistungsstarke Tools ohne Datenschutzbedenken wollen, bietet <a href="https://toolcraftkit.com">ToolCraftKit</a> browserbasierte Hilfsprogramme, die alles clientseitig verarbeiten — Ihre Daten verlassen nie Ihr Gerät, und nichts wird an KI-Trainingsserver gesendet.</p>
<p>Und für Content-Ersteller, die kontrollieren möchten, wie ihre Arbeit mit KI interagiert, enthält das <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> Leitfäden zu digitalem Rechtemanagement und Strategien zum Schutz von Inhalten.</p>
