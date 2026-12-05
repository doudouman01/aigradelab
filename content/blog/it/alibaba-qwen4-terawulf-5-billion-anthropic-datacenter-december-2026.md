---
title: "Alibaba rilascia Qwen4 open source e TeraWulf pianifica un data center da 5 miliardi per Anthropic — La corsa alle infrastrutture IA si intensifica"
description: "Alibaba ha lanciato Qwen4-35B-A3B, un modello IA multimodale gratuito con contesto di 1 milione di token sotto licenza Apache 2.0. Intanto, TeraWulf pianifica un'emissione obbligazionaria da 5 miliardi di dollari per un data center in Kentucky affittato ad Anthropic per 20 anni, con Google garante dell'affitto."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>Due storie, un tema: la corsa alle infrastrutture IA accelera</h2>
<p>Il 5 dicembre 2026 ha portato due sviluppi importanti che insieme illustrano la fase attuale dell'industria IA — una corsa per costruire sia i <strong>modelli</strong> sia l'<strong>infrastruttura fisica</strong> per farli funzionare. <strong>Alibaba</strong> ha rilasciato gratuitamente il suo primo modello Qwen4, sfidando il dominio occidentale nell'IA con un modello multimodale open source. E <strong>TeraWulf</strong> ha annunciato un'<strong>emissione obbligazionaria da 5 miliardi di dollari</strong> per costruire un data center affittato ad <strong>Anthropic</strong> per 20 anni, con <strong>Google</strong> garante dell'affitto.</p>
<p>Entrambe le storie segnalano che l'IA sta entrando nella sua fase infrastrutturale — dove i vincitori non saranno solo le aziende con i migliori algoritmi, ma quelle con il miglior hardware, accesso energetico e capacità di calcolo fisica.</p>

<h2>Alibaba Qwen4-35B-A3B: gratuito, multimodale, contesto da un milione di token</h2>
<p><strong>Alibaba</strong> ha rilasciato <strong>Qwen4-35B-A3B</strong>, il primo modello della sua quarta generazione Qwen, disponibile gratuitamente sotto licenza <strong>Apache 2.0</strong> — il che significa che chiunque può scaricarlo, modificarlo e utilizzarlo commercialmente.</p>

<h3>Specifiche chiave</h3>
<table>
  <thead>
    <tr><th>Specifica</th><th>Dettaglio</th></tr>
  </thead>
  <tbody>
    <tr><td>Architettura</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>Parametri totali</td><td>35 miliardi</td></tr>
    <tr><td>Parametri attivi</td><td>3 miliardi (per token)</td></tr>
    <tr><td>Finestra di contesto</td><td>~1 milione di token</td></tr>
    <tr><td>Modalità</td><td>Input testo, immagine e video</td></tr>
    <tr><td>Licenza</td><td>Apache 2.0 (completamente aperta)</td></tr>
    <tr><td>Prestazioni dichiarate</td><td>Supera il modello denso Qwen3.8-27B</td></tr>
  </tbody>
</table>

<h3>Perché è importante</h3>
<p>L'architettura MoE significa che solo <strong>3 miliardi di parametri sono attivi</strong> in qualsiasi momento, rendendo il modello significativamente più veloce e conveniente da eseguire rispetto a quanto suggerisca il totale di 35 miliardi di parametri. I primi test locali riportano velocità di generazione molto più elevate a fronte di un utilizzo di memoria leggermente superiore.</p>
<p>Qwen4-35B-A3B si unisce a un'ondata crescente di potenti modelli open source che sfidano i concorrenti proprietari. Con una <strong>finestra di contesto di un milione di token</strong>, può elaborare documenti estremamente lunghi — libri interi, basi di codice o dataset di ricerca — in un singolo prompt. Questo lo colloca nella stessa lega di <a href="/it/tools/gemini">Google Gemini</a> e nettamente davanti alla maggior parte delle alternative open source.</p>

<h3>La strategia open source cinese</h3>
<p>Il rilascio di Alibaba arriva insieme ad altri sviluppi IA cinesi questa settimana:</p>
<ul>
  <li><strong>DeepSeek</strong> ha annunciato che potrebbe mantenere chiusi i suoi modelli più potenti per motivi di sicurezza — una svolta sorprendente per l'azienda nota per l'open-sourcing aggressivo</li>
  <li><strong>MiniMax</strong> ha detto che rilascerà presto i pesi del suo modello <strong>M4 da 2,74 trilioni di parametri</strong></li>
  <li>Le startup IA cinesi hanno <strong>sospeso i piani di IPO a Hong Kong</strong> a seguito di cambiamenti politici a Shanghai</li>
</ul>
<p>Per gli sviluppatori che valutano opzioni IA open source, consultate le nostre valutazioni per <a href="/it/tools/deepseek">DeepSeek</a> e altri modelli nel nostro <a href="/it/tools">catalogo strumenti IA</a>.</p>

<h2>Il data center da 5 miliardi di TeraWulf per Anthropic: Google garantisce l'affitto</h2>
<p>In una delle più grandi operazioni di finanziamento infrastrutturale IA del 2026, <strong>TeraWulf</strong> pianifica un'<strong>emissione di obbligazioni high-yield da 5 miliardi di dollari</strong> per finanziare un vasto campus di data center a <strong>Hawesville, Kentucky</strong> — una struttura che sarà affittata ad <strong>Anthropic</strong>, il creatore di <a href="/it/tools/claude">Claude AI</a>.</p>

<h3>Struttura dell'operazione</h3>
<table>
  <thead>
    <tr><th>Dettaglio</th><th>Importo</th></tr>
  </thead>
  <tbody>
    <tr><td>Dimensione dell'emissione obbligazionaria</td><td>~5 miliardi $</td></tr>
    <tr><td>Banca capofila</td><td>Morgan Stanley</td></tr>
    <tr><td>Ubicazione</td><td>Hawesville, Kentucky (ex fonderia di alluminio)</td></tr>
    <tr><td>Capacità del campus</td><td>401 MW</td></tr>
    <tr><td>Locatario</td><td>Anthropic</td></tr>
    <tr><td>Durata del contratto</td><td>20 anni</td></tr>
    <tr><td>Ricavi da affitto previsti</td><td>~19 miliardi $ nell'arco del contratto</td></tr>
    <tr><td>Garante dell'affitto</td><td>Google</td></tr>
  </tbody>
</table>

<h3>Perché Google garantisce l'affitto di Anthropic</h3>
<p><strong>Google</strong> ha investito miliardi in Anthropic e ha accettato di garantire porzioni del debito legato al contratto di affitto di Anthropic. È un accordo notevole — una delle più grandi aziende al mondo co-firma di fatto il contratto di locazione di uno dei suoi principali partner IA. Questo sottolinea quanto siano intrecciate le sorti finanziarie dei laboratori IA e delle Big Tech.</p>
<p>La capacità di 401 MW renderebbe il campus di Hawesville uno dei <strong>più grandi data center dedicati all'IA negli Stati Uniti</strong>. Per contesto, un tipico data center hyperscale nel 2026 opera a 100-200 MW. La posizione del sito su un'ex fonderia di alluminio fornisce connessioni alla rete ad alta tensione già esistenti — un collo di bottiglia chiave nello sviluppo dei data center.</p>

<h3>La strategia di calcolo di Anthropic</h3>
<p>Questo accordo si allinea con la più ampia spinta infrastrutturale di Anthropic. L'azienda è stata recentemente <strong>valutata circa 350 miliardi di dollari</strong> e sta costruendo capacità di calcolo da molteplici angolazioni:</p>
<ul>
  <li><strong>Partnership AWS:</strong> <a href="/it/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Implementazioni Claude on-premises</a> attraverso le AI factory di AWS</li>
  <li><strong>Campus TeraWulf:</strong> Calcolo dedicato in Kentucky con il supporto di Google</li>
  <li><strong>Approccio sicurezza prima di tutto:</strong> Anthropic ha sospeso il pre-addestramento del suo prossimo modello per 6 settimane, anche mentre la capacità di calcolo si espande</li>
</ul>

<h2>Il quadro infrastrutturale più ampio</h2>
<p>Queste due storie — Alibaba che rende gratuiti modelli potenti e TeraWulf che costruisce strutture da miliardi per far funzionare i modelli di Anthropic — illustrano una tensione critica nella fase attuale dell'IA:</p>

<h3>I modelli diventano più economici</h3>
<p>Modelli open source come Qwen4, <a href="/it/tools/stable-diffusion">Stable Diffusion</a> e <a href="/it/tools/flux">Flux</a> stanno rendendo le capacità IA all'avanguardia accessibili a chiunque abbia una GPU. La <strong>piattaforma Rubin di Nvidia</strong> promette una riduzione di 10 volte dei costi dei token di inferenza. L'era dell'IA costosa e esclusivamente proprietaria sta finendo.</p>

<h3>Ma l'infrastruttura diventa più costosa</h3>
<p>Eseguire modelli di frontiera su larga scala richiede un'enorme potenza di calcolo. Le cifre sono impressionanti: 5 miliardi $ di TeraWulf per Anthropic, la <strong>partnership cloud da 300 miliardi $</strong> di Oracle con OpenAI, i <strong>22 miliardi $</strong> di contratti cumulativi di CoreWeave, l'<strong>investimento da 60 miliardi $</strong> di SoftBank. Le Big Tech hanno impegnato circa <strong>645 miliardi di dollari</strong> nell'infrastruttura IA solo nel 2026.</p>

<h2>Cosa significa per te</h2>
<p>Se utilizzi strumenti IA — per scrivere, programmare, progettare o fare business — la guerra delle infrastrutture ti avvantaggia direttamente:</p>
<ul>
  <li><strong>Più opzioni gratuite:</strong> Qwen4 ha licenza Apache 2.0, unendosi a DeepSeek e altri nel rendere l'IA potente gratuita</li>
  <li><strong>IA cloud più veloce e conveniente:</strong> Più data center = più calcolo = prezzi API più bassi nel tempo</li>
  <li><strong>Migliore concorrenza tra strumenti:</strong> Mentre <a href="/it/tools/chatgpt">ChatGPT</a>, <a href="/it/tools/claude">Claude</a> e <a href="/it/tools/gemini">Gemini</a> competono per vantaggi infrastrutturali, gli utenti ottengono prodotti migliori</li>
</ul>
<p>Esplora il nostro <a href="/it/tools">catalogo completo di strumenti IA</a> per recensioni indipendenti e valutate di ogni importante strumento IA. Per utility di produttività gratuite, visita <a href="https://toolcraftkit.com">ToolCraftKit</a>.</p>

<h2>Punti chiave</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong> rilasciato sotto Apache 2.0 — 35 miliardi di parametri, 3 miliardi attivi, contesto di 1 milione di token, multimodale</li>
  <li><strong>TeraWulf</strong> pianifica emissione da 5 miliardi $ per data center Anthropic da 401 MW in Kentucky</li>
  <li><strong>Google</strong> garantisce il contratto ventennale di Anthropic, che dovrebbe generare 19 miliardi $ di affitto</li>
  <li><strong>DeepSeek</strong> potrebbe mantenere chiusi i modelli futuri per sicurezza — invertendo la sua posizione open source</li>
  <li>La spesa per infrastrutture IA ha raggiunto <strong>645 miliardi di dollari</strong> nel 2026 solo dalle Big Tech</li>
</ul>
