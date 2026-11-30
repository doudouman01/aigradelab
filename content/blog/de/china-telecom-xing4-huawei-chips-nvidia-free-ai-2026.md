---
title: "China Telecoms Xing4.1: Das erste grosse KI-Modell, das ausschliesslich auf Huawei-Chips trainiert wurde"
description: "China Telecom hat Xing4.1 Preview veroeffentlicht — ein 285-Milliarden-Parameter-Modell, trainiert auf 8.192 Huawei Ascend 910C NPUs — und beweist damit, dass China Spitzen-KI ohne Nvidia bauen kann. Was das fuer den globalen Chip-Krieg bedeutet."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-11-30"
readTime: "9 min read"
---

<h2>China hat gerade bewiesen, dass es Spitzen-KI ohne Nvidia bauen kann</h2>
<p>Die Xing-Einheit von China Telecom hat <strong>Xing4.1 Preview</strong> veroeffentlicht, ein Modell mit <strong>285 Milliarden Gesamtparametern</strong> (17 Milliarden aktiv pro Token) und einem nativen Kontextfenster von <strong>einer Million Token</strong>. Was diese Veroeffentlichung historisch macht, ist nicht die Architektur — sondern die Hardware: Das gesamte Modell wurde auf <strong>8.192 Huawei Ascend 910C NPUs</strong> mit dem MindSpore-Framework trainiert, ganz ohne Nvidia-GPUs.</p>
<p>Dies ist das erste Modell dieser Groessenordnung, das durchgaengig auf einem vollstaendig chinesischen Chip-Stack trainiert wurde, und es stellt einen bedeutenden Meilenstein in Pekings Streben nach <strong>KI-Autarkie</strong> inmitten verschaerfter US-Exportkontrollen dar.</p>

<h2>Technische Details</h2>
<table>
  <thead>
    <tr><th>Spezifikation</th><th>Xing4.1 Preview (Flagship)</th><th>Xing4.0-29B-A4B (Open)</th></tr>
  </thead>
  <tbody>
    <tr><td>Gesamtparameter</td><td>285 Milliarden</td><td>29 Milliarden</td></tr>
    <tr><td>Aktive Parameter pro Token</td><td>17 Milliarden</td><td>4 Milliarden</td></tr>
    <tr><td>Kontextfenster</td><td>1 Million Token</td><td>256K–1M Token</td></tr>
    <tr><td>Architektur</td><td>Mixture-of-Experts (MoE)</td><td>MoE</td></tr>
    <tr><td>Trainings-Hardware</td><td>Huawei Ascend 910C NPUs</td><td>Huawei Ascend 910C NPUs</td></tr>
    <tr><td>Framework</td><td>MindSpore/MindFormers</td><td>MindSpore/MindFormers</td></tr>
    <tr><td>Lizenz</td><td>Nicht offengelegt</td><td>Apache 2.0</td></tr>
  </tbody>
</table>

<h2>Warum das wichtig ist: Die Nvidia-Abhaengigkeit durchbrechen</h2>
<p>Zwischen 2024 und 2025 ging man in der KI-Branche allgemein davon aus, dass Huaweis Ascend-Chips fuer die <strong>Inferenz</strong> (Ausfuehrung trainierter Modelle) ausreichend, aber fuer das <strong>Training auf Frontier-Niveau</strong> nicht erprobt seien. Xing4.1 widerlegt diese Annahme.</p>

<h3>Der strategische Kontext</h3>
<p>Die USA haben zunehmend strenge Beschraenkungen fuer KI-Chip-Exporte nach China verhaengt und dabei gezielt Nvidias leistungsfaehigste GPUs wie den H100 und A100 ins Visier genommen. Ziel war es, Chinas KI-Fortschritt zu bremsen, indem der Zugang zur fuer das Training grosser Modelle notwendigen Hardware eingeschraenkt wird.</p>
<p>Der Erfolg von China Telecom deutet darauf hin, dass diese Strategie ein Verfallsdatum hat. Wichtige Implikationen:</p>
<ul>
  <li><strong>Proof of Concept im grossen Massstab:</strong> Ein 285-Milliarden-Parameter-Modell auf 8.192 Chips zu trainieren ist kein Laborexperiment — das ist Produktionsinfrastruktur</li>
  <li><strong>Open-Weight-Veroeffentlichung:</strong> Die 29B-A4B-Variante ist auf GitHub und Hugging Face unter Apache 2.0 verfuegbar, was bedeutet, dass jeder sie kommerziell nutzen kann</li>
  <li><strong>Kostenstruktur:</strong> Huaweis Ascend NPUs sollen guenstiger als Nvidia-GPUs sein und koennten chinesischen KI-Unternehmen mit zunehmender Reife des Oekosystems einen Kostenvorteil verschaffen</li>
  <li><strong>Replikationspfad:</strong> Andere chinesische Unternehmen — darunter Zhipu AI und die Tsinghua-Universitaet — haben bereits begonnen, Modelle auf heimischen Chips zu trainieren</li>
</ul>

<h2>Leistung: Agent-First-Design</h2>
<p>Das Open-Weight-Modell Xing4.0-29B-A4B ist speziell fuer <strong>agentische Arbeitslasten</strong> konzipiert — autonome KI-Aufgaben wie Programmierung, Dateiverwaltung und mehrstufige Workflows. Es unterstuetzt:</p>
<ul>
  <li><strong>Natives 256K-Kontextfenster</strong> (erweiterbar auf 512K) mit Multi-head Latent Attention</li>
  <li><strong>DeepSeek Sparse Attention</strong> fuer effiziente Verarbeitung sehr langer Eingaben</li>
  <li><strong>DSpark Speculative Decoding</strong> fuer schnellere Inferenz</li>
  <li><strong>Betrieb auf einem einzigen GPU</strong> mit nur 4 Milliarden aktiven Parametern pro Token</li>
</ul>
<p>China Telecom hat das Modell bereits im Produktivbetrieb fuer den Kundenservice ueber sein nationales Telekommunikationsnetz eingesetzt — und es damit ueber Benchmarks hinaus mit realem Einsatz im grossen Massstab validiert.</p>

<h2>Der globale Chip-Krieg spitzt sich zu</h2>
<p>Diese Veroeffentlichung faellt in dieselbe Woche, in der sich <strong>Jensen Huang</strong> darauf vorbereitet, vor dem Kongress ueber mutmassliche Verbindungen zu einer chinesischen Spionin auszusagen — eine Aussage, die den Schwung fuer noch strengere US-Exportkontrollen verstaerken duerfte. Die Ironie ist frappierend: Strengere Kontrollen koennten die Entwicklung eines unabhaengigen chinesischen KI-Chip-Stacks eher beschleunigt als verhindert haben.</p>
<p>Die Veroeffentlichung von Xing4.1 erfolgt auch Wochen, nachdem die <strong>Bank of England</strong> gewarnt hat, dass schuldenfinanzierte KI-Investitionsausgaben bis 2030 auf 4,1 Billionen Dollar ansteigen koennten, wobei die Bewertungen der Hyperscaler als „ueberspannt" erscheinen. Wenn chinesische Alternativen die globale Abhaengigkeit von Nvidia-Hardware reduzieren, koennten die wirtschaftlichen Welleneffekte erheblich sein.</p>

<h2>Was das fuer KI-Tool-Nutzer bedeutet</h2>
<p>Fuer alle, die KI-Tools nutzen oder entwickeln, ist das Aufkommen wettbewerbsfaehiger Nicht-Nvidia-KI-Infrastruktur bedeutsam:</p>
<ul>
  <li><strong>Mehr Wettbewerb = niedrigere Kosten:</strong> Mit der Reifung alternativer Chip-Oekosysteme sollten die Kosten fuer KI-Inferenz und -Training sinken — zum Vorteil von Tool-Anbietern und Endnutzern</li>
  <li><strong>Hardware-Diversifizierung:</strong> KI-Plattformen, die mehrere Chip-Architekturen unterstuetzen, werden attraktiver — achten Sie auf Tools, die sowohl auf Nvidia als auch auf alternativer Hardware laufen</li>
  <li><strong>Open-Weight-Modelle nehmen zu:</strong> Chinas Open-Source-Strategie (Apache 2.0) bedeutet mehr kostenlose, kommerziell nutzbare Modelle fuer Entwickler weltweit</li>
</ul>
<p>Bei <a href="https://aigradelab.com">AIGradeLab</a> verfolgen wir, wie sich diese Hardware-Verschiebungen auf die KI-Tools auswirken, die Sie tatsaechlich nutzen. Lesen Sie unseren <a href="/de/blog/best-ai-productivity-tools-2026">Leitfaden fuer KI-Produktivitaetstools</a> fuer Plattformen, die unabhaengig von der zugrundeliegenden Hardware auf Kosteneffizienz optimiert sind.</p>
<p>Fuer Entwickler, die Open-Weight-Modelle fuer ihre Projekte erkunden, bietet <a href="https://toolcraftkit.com">ToolCraftKit</a> Hilfswerkzeuge — von Textverarbeitern bis zu Code-Formatierern — die mit jedem Modell-Backend funktionieren. Und wenn Sie ein KI-gestuetztes Unternehmen aufbauen, bietet das <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> Workflows fuer den Start digitaler Produkte mit schmalem Budget.</p>
