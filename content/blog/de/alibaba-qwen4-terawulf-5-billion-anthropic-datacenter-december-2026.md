---
title: "Alibaba veröffentlicht Qwen4 als Open Source und TeraWulf plant 5-Milliarden-Dollar-Rechenzentrum für Anthropic — Das KI-Infrastruktur-Rennen verschärft sich"
description: "Alibaba hat Qwen4-35B-A3B veröffentlicht, ein kostenloses multimodales KI-Modell mit 1-Million-Token-Kontext unter Apache-2.0-Lizenz. Gleichzeitig plant TeraWulf eine 5-Milliarden-Dollar-Anleihe für ein Rechenzentrum in Kentucky, das für 20 Jahre an Anthropic vermietet wird, wobei Google die Miete garantiert."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>Zwei Geschichten, ein Thema: Das KI-Infrastruktur-Rennen beschleunigt sich</h2>
<p>Der 5. Dezember 2026 brachte zwei bedeutende Entwicklungen, die zusammen die aktuelle Phase der KI-Branche illustrieren — ein Rennen um den Aufbau sowohl der <strong>Modelle</strong> als auch der <strong>physischen Infrastruktur</strong> zu ihrem Betrieb. <strong>Alibaba</strong> veröffentlichte sein erstes Qwen4-Modell kostenlos und fordert damit die westliche KI-Dominanz mit einem multimodalen Open-Source-Modell heraus. Und <strong>TeraWulf</strong> kündigte eine <strong>5-Milliarden-Dollar-Anleihe</strong> zum Bau eines Rechenzentrums an, das für 20 Jahre an <strong>Anthropic</strong> vermietet wird, wobei <strong>Google</strong> die Miete garantiert.</p>
<p>Beide Geschichten signalisieren, dass die KI in ihre Infrastrukturphase eintritt — in der die Gewinner nicht nur die Unternehmen mit den besten Algorithmen sein werden, sondern diejenigen mit der besten Hardware, dem besten Energiezugang und der größten physischen Rechenkapazität.</p>

<h2>Alibaba Qwen4-35B-A3B: Kostenlos, multimodal, Million-Token-Kontext</h2>
<p><strong>Alibaba</strong> hat <strong>Qwen4-35B-A3B</strong> veröffentlicht, das erste Modell seiner vierten Qwen-Generation, kostenlos verfügbar unter der <strong>Apache-2.0-Lizenz</strong> — was bedeutet, dass jeder es herunterladen, modifizieren und kommerziell nutzen kann.</p>

<h3>Wichtige Spezifikationen</h3>
<table>
  <thead>
    <tr><th>Spezifikation</th><th>Detail</th></tr>
  </thead>
  <tbody>
    <tr><td>Architektur</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>Gesamtparameter</td><td>35 Milliarden</td></tr>
    <tr><td>Aktive Parameter</td><td>3 Milliarden (pro Token)</td></tr>
    <tr><td>Kontextfenster</td><td>~1 Million Token</td></tr>
    <tr><td>Modalitäten</td><td>Text-, Bild- und Videoeingabe</td></tr>
    <tr><td>Lizenz</td><td>Apache 2.0 (vollständig offen)</td></tr>
    <tr><td>Beanspruchte Leistung</td><td>Übertrifft das dichte Qwen3.8-27B-Modell</td></tr>
  </tbody>
</table>

<h3>Warum das wichtig ist</h3>
<p>Die MoE-Architektur bedeutet, dass zu jedem Zeitpunkt nur <strong>3 Milliarden Parameter aktiv</strong> sind, was das Modell deutlich schneller und günstiger im Betrieb macht, als die Gesamtzahl von 35 Milliarden Parametern vermuten lässt. Erste lokale Tests berichten von deutlich höheren Generierungsgeschwindigkeiten bei leicht erhöhtem Speicherverbrauch.</p>
<p>Qwen4-35B-A3B reiht sich in eine wachsende Welle leistungsstarker Open-Source-Modelle ein, die geschlossene Konkurrenten herausfordern. Mit einem <strong>Kontextfenster von einer Million Token</strong> kann es extrem lange Dokumente verarbeiten — ganze Bücher, Codebasen oder Forschungsdatensätze — in einem einzigen Prompt. Dies stellt es in dieselbe Kontextlängen-Liga wie <a href="/de/tools/gemini">Google Gemini</a> und deutlich vor die meisten Open-Source-Alternativen.</p>

<h3>Die chinesische Open-Source-Strategie</h3>
<p>Alibabas Veröffentlichung kommt neben anderen chinesischen KI-Entwicklungen diese Woche:</p>
<ul>
  <li><strong>DeepSeek</strong> kündigte an, seine leistungsstärksten zukünftigen Modelle aus Sicherheitsgründen möglicherweise geschlossen zu halten — eine überraschende Kehrtwende für das Unternehmen, das für aggressives Open-Sourcing bekannt ist</li>
  <li><strong>MiniMax</strong> sagte, es werde bald die Gewichte seines <strong>M4-Modells mit 2,74 Billionen Parametern</strong> veröffentlichen</li>
  <li>Chinesische KI-Startups haben <strong>ihre Hongkonger IPO-Pläne pausiert</strong> nach politischen Veränderungen in Shanghai</li>
</ul>
<p>Für Entwickler, die Open-Source-KI-Optionen evaluieren, sehen Sie unsere Bewertungen für <a href="/de/tools/deepseek">DeepSeek</a> und andere Modelle in unserem <a href="/de/tools">KI-Tool-Verzeichnis</a>.</p>

<h2>TeraWulfs 5-Milliarden-Dollar-Anthropic-Rechenzentrum: Google garantiert die Miete</h2>
<p>In einer der größten KI-Infrastruktur-Finanzierungen 2026 plant <strong>TeraWulf</strong> eine <strong>5-Milliarden-Dollar-Hochzinsanleihe</strong> zur Finanzierung eines massiven Rechenzentrums in <strong>Hawesville, Kentucky</strong> — einer Anlage, die an <strong>Anthropic</strong>, den Hersteller von <a href="/de/tools/claude">Claude AI</a>, vermietet wird.</p>

<h3>Struktur der Transaktion</h3>
<table>
  <thead>
    <tr><th>Detail</th><th>Betrag</th></tr>
  </thead>
  <tbody>
    <tr><td>Anleihenvolumen</td><td>~5 Mrd. $</td></tr>
    <tr><td>Federführende Bank</td><td>Morgan Stanley</td></tr>
    <tr><td>Standort</td><td>Hawesville, Kentucky (ehemaliges Aluminiumschmelzwerk)</td></tr>
    <tr><td>Campus-Kapazität</td><td>401 MW</td></tr>
    <tr><td>Mieter</td><td>Anthropic</td></tr>
    <tr><td>Mietdauer</td><td>20 Jahre</td></tr>
    <tr><td>Erwartete Mieteinnahmen</td><td>~19 Mrd. $ über die Mietdauer</td></tr>
    <tr><td>Mietgarant</td><td>Google</td></tr>
  </tbody>
</table>

<h3>Warum Google Anthropics Miete garantiert</h3>
<p><strong>Google</strong> hat Milliarden in Anthropic investiert und zugestimmt, Teile der mit Anthropics Mietvertrag verbundenen Schulden zu garantieren. Dies ist eine bemerkenswerte Vereinbarung — eines der größten Unternehmen der Welt bürgt effektiv für den Mietvertrag eines seiner wichtigsten KI-Partner. Dies unterstreicht, wie eng die finanziellen Schicksale von KI-Laboren und Big Tech miteinander verflochten sind.</p>
<p>Die 401-MW-Kapazität würde den Hawesville-Campus zu einem der <strong>größten KI-dedizierten Rechenzentren der USA</strong> machen. Zum Vergleich: Ein typisches Hyperscale-Rechenzentrum betreibt 2026 100-200 MW. Der Standort auf dem Gelände eines ehemaligen Aluminiumschmelzwerks bietet bestehende Hochspannungsnetzanschlüsse — ein zentraler Engpass bei der Entwicklung von Rechenzentren.</p>

<h3>Anthropics Compute-Strategie</h3>
<p>Dieser Deal steht im Einklang mit Anthropics breiterer Infrastruktur-Offensive. Das Unternehmen wurde kürzlich auf etwa <strong>350 Milliarden Dollar bewertet</strong> und baut Rechenkapazität aus verschiedenen Richtungen auf:</p>
<ul>
  <li><strong>AWS-Partnerschaft:</strong> <a href="/de/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Claude On-Premises-Implementierungen</a> über AWS-KI-Fabriken</li>
  <li><strong>TeraWulf-Campus:</strong> Dedizierte Rechenleistung in Kentucky mit Google-Unterstützung</li>
  <li><strong>Safety-First-Ansatz:</strong> Anthropic pausierte das Pre-Training seines nächsten Modells für 6 Wochen, selbst während die Rechenkapazität expandiert</li>
</ul>

<h2>Das große Infrastrukturbild</h2>
<p>Diese beiden Geschichten — Alibaba macht leistungsstarke Modelle kostenlos, und TeraWulf baut Milliarden-Dollar-Anlagen zum Betrieb von Anthropics Modellen — illustrieren eine kritische Spannung in der aktuellen KI-Phase:</p>

<h3>Modelle werden günstiger</h3>
<p>Open-Source-Modelle wie Qwen4, <a href="/de/tools/stable-diffusion">Stable Diffusion</a> und <a href="/de/tools/flux">Flux</a> machen modernste KI-Fähigkeiten für jeden mit einer GPU zugänglich. <strong>Nvidias Rubin-Plattform</strong> verspricht eine 10-fache Senkung der Inferenz-Token-Kosten. Die Ära der teuren, ausschließlich proprietären KI geht zu Ende.</p>

<h3>Aber die Infrastruktur wird teurer</h3>
<p>Der Betrieb von Frontier-Modellen im großen Maßstab erfordert enorme Rechenleistung. Die Summen sind atemberaubend: TeraWulfs 5 Mrd. $ für Anthropic, <strong>Oracles 300-Mrd.-$-Cloud-Partnerschaft</strong> mit OpenAI, <strong>CoreWeaves 22 Mrd. $</strong> kumulierte OpenAI-Verträge, <strong>SoftBanks 60-Mrd.-$-Investition</strong>. Big Tech hat 2026 allein rund <strong>645 Milliarden Dollar</strong> für KI-Infrastruktur zugesagt.</p>

<h2>Was das für Sie bedeutet</h2>
<p>Wenn Sie KI-Tools nutzen — für Schreiben, Programmieren, Design oder Geschäft — profitieren Sie direkt vom Infrastruktur-Wettlauf:</p>
<ul>
  <li><strong>Mehr kostenlose Optionen:</strong> Qwen4 steht unter Apache-2.0-Lizenz und schließt sich DeepSeek und anderen an, die leistungsstarke KI kostenlos verfügbar machen</li>
  <li><strong>Schnellere, günstigere Cloud-KI:</strong> Mehr Rechenzentren = mehr Rechenleistung = niedrigere API-Preise im Laufe der Zeit</li>
  <li><strong>Besserer Tool-Wettbewerb:</strong> Während <a href="/de/tools/chatgpt">ChatGPT</a>, <a href="/de/tools/claude">Claude</a> und <a href="/de/tools/gemini">Gemini</a> um Infrastrukturvorteile konkurrieren, bekommen Nutzer bessere Produkte</li>
</ul>
<p>Entdecken Sie unser <a href="/de/tools">vollständiges KI-Tool-Verzeichnis</a> für unabhängig bewertete Reviews jedes wichtigen KI-Tools. Für kostenlose Produktivitätstools besuchen Sie <a href="https://toolcraftkit.com">ToolCraftKit</a>.</p>

<h2>Wichtigste Erkenntnisse</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong> unter Apache 2.0 veröffentlicht — 35 Mrd. Parameter, 3 Mrd. aktiv, 1-Million-Token-Kontext, multimodal</li>
  <li><strong>TeraWulf</strong> plant 5-Mrd.-$-Hochzinsanleihe für 401-MW-Anthropic-Rechenzentrum in Kentucky</li>
  <li><strong>Google</strong> garantiert Anthropics 20-Jahres-Mietvertrag, der voraussichtlich 19 Mrd. $ Miete generiert</li>
  <li><strong>DeepSeek</strong> könnte zukünftige Modelle aus Sicherheitsgründen geschlossen halten — Kehrtwende seiner Open-Source-Position</li>
  <li>Die KI-Infrastrukturausgaben erreichten 2026 <strong>645 Milliarden Dollar</strong> allein von Big Tech</li>
</ul>
