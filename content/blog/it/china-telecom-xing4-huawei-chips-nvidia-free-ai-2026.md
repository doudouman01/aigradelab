---
title: "Xing4.1 di China Telecom: il primo grande modello di IA addestrato interamente su chip Huawei"
description: "China Telecom ha rilasciato Xing4.1 Preview, un modello da 285 miliardi di parametri addestrato su 8.192 NPU Huawei Ascend 910C — dimostrando che la Cina puo costruire IA di frontiera senza Nvidia. Ecco cosa significa per la guerra globale dei chip."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-11-30"
readTime: "9 min read"
---

<h2>La Cina ha appena dimostrato di poter costruire IA di frontiera senza Nvidia</h2>
<p>L'unita Xing di China Telecom ha rilasciato <strong>Xing4.1 Preview</strong>, un modello con <strong>285 miliardi di parametri totali</strong> (17 miliardi attivi per token) e una finestra di contesto nativa di <strong>un milione di token</strong>. Cio che rende storico questo rilascio non e l'architettura — e l'hardware: l'intero modello e stato addestrato su <strong>8.192 NPU Huawei Ascend 910C</strong> utilizzando il framework MindSpore, senza alcun GPU Nvidia coinvolto.</p>
<p>E il primo modello a questa scala ad essere addestrato end-to-end su uno stack di chip interamente cinese, e rappresenta una pietra miliare nella spinta di Pechino verso l'<strong>autosufficienza nell'IA</strong> in un contesto di crescenti controlli sulle esportazioni statunitensi.</p>

<h2>Specifiche tecniche</h2>
<table>
  <thead>
    <tr><th>Specifica</th><th>Xing4.1 Preview (Flagship)</th><th>Xing4.0-29B-A4B (Open)</th></tr>
  </thead>
  <tbody>
    <tr><td>Parametri totali</td><td>285 miliardi</td><td>29 miliardi</td></tr>
    <tr><td>Parametri attivi per token</td><td>17 miliardi</td><td>4 miliardi</td></tr>
    <tr><td>Finestra di contesto</td><td>1 milione di token</td><td>256K–1M token</td></tr>
    <tr><td>Architettura</td><td>Mixture-of-Experts (MoE)</td><td>MoE</td></tr>
    <tr><td>Hardware di addestramento</td><td>NPU Huawei Ascend 910C</td><td>NPU Huawei Ascend 910C</td></tr>
    <tr><td>Framework</td><td>MindSpore/MindFormers</td><td>MindSpore/MindFormers</td></tr>
    <tr><td>Licenza</td><td>Non divulgata</td><td>Apache 2.0</td></tr>
  </tbody>
</table>

<h2>Perche e importante: spezzare la dipendenza da Nvidia</h2>
<p>Tra il 2024 e il 2025, il presupposto prevalente nell'industria dell'IA era che i chip Ascend di Huawei fossero adeguati per l'<strong>inferenza</strong> (esecuzione di modelli addestrati) ma non comprovati per l'<strong>addestramento su scala di frontiera</strong>. Xing4.1 demolisce questa convinzione.</p>

<h3>Il contesto strategico</h3>
<p>Gli Stati Uniti hanno imposto restrizioni sempre piu rigide sulle esportazioni di chip IA verso la Cina, prendendo di mira specificamente i GPU piu potenti di Nvidia come l'H100 e l'A100. L'obiettivo era rallentare i progressi della Cina nell'IA limitando l'accesso all'hardware necessario per addestrare grandi modelli.</p>
<p>Il risultato raggiunto da China Telecom suggerisce che questa strategia ha una data di scadenza. Implicazioni chiave:</p>
<ul>
  <li><strong>Proof of concept su scala:</strong> addestrare un modello da 285 miliardi di parametri su 8.192 chip non e un esperimento di laboratorio — e infrastruttura di livello produttivo</li>
  <li><strong>Rilascio open-weight:</strong> la variante 29B-A4B e disponibile su GitHub e Hugging Face con licenza Apache 2.0, il che significa che chiunque puo usarla commercialmente</li>
  <li><strong>Struttura dei costi:</strong> le NPU Ascend di Huawei sarebbero piu economiche dei GPU Nvidia, potenzialmente offrendo alle aziende cinesi di IA un vantaggio di costo man mano che l'ecosistema matura</li>
  <li><strong>Percorso di replica:</strong> altre aziende cinesi — tra cui Zhipu AI e l'Universita Tsinghua — hanno gia iniziato ad addestrare modelli su chip nazionali</li>
</ul>

<h2>Prestazioni: un design pensato per gli agenti</h2>
<p>Il modello open-weight Xing4.0-29B-A4B e specificamente progettato per <strong>carichi di lavoro agentici</strong> — attivita IA autonome come programmazione, gestione file e workflow multi-step. Supporta:</p>
<ul>
  <li><strong>Contesto nativo da 256K</strong> (estensibile a 512K) con Multi-head Latent Attention</li>
  <li><strong>DeepSeek Sparse Attention</strong> per l'elaborazione efficiente di input molto lunghi</li>
  <li><strong>Decodifica speculativa DSpark</strong> per un'inferenza piu rapida</li>
  <li><strong>Funzionamento su singolo GPU</strong> con soli 4 miliardi di parametri attivi per token</li>
</ul>
<p>China Telecom lo ha gia messo in produzione per l'assistenza clienti attraverso la sua rete nazionale di telecomunicazioni — validandolo oltre i benchmark con un utilizzo reale su scala massiva.</p>

<h2>La guerra globale dei chip si intensifica</h2>
<p>Questo rilascio arriva nella stessa settimana in cui <strong>Jensen Huang</strong> si prepara a testimoniare davanti al Congresso su presunti legami con una spia cinese — una testimonianza che dovrebbe alimentare lo slancio per controlli sulle esportazioni statunitensi ancora piu rigidi. L'ironia e evidente: controlli piu severi potrebbero aver accelerato piuttosto che impedito lo sviluppo da parte della Cina di uno stack di chip IA indipendente.</p>
<p>Il rilascio di Xing4.1 arriva anche settimane dopo che la <strong>Bank of England</strong> ha avvertito che le spese in conto capitale finanziate a debito legate all'IA potrebbero raggiungere i 4.100 miliardi di dollari entro il 2030, con le valutazioni degli hyperscaler che appaiono "tirate". Se le alternative cinesi ridurranno la dipendenza globale dall'hardware Nvidia, le ripercussioni economiche potrebbero essere significative.</p>

<h2>Cosa significa per gli utenti di strumenti IA</h2>
<p>Per chiunque utilizzi o sviluppi strumenti IA, l'emergere di un'infrastruttura IA competitiva non dipendente da Nvidia e rilevante:</p>
<ul>
  <li><strong>Piu concorrenza = costi piu bassi:</strong> man mano che gli ecosistemi alternativi di chip maturano, il costo dell'inferenza e dell'addestramento IA dovrebbe diminuire, a vantaggio dei fornitori di strumenti e degli utenti finali</li>
  <li><strong>Diversificazione dell'hardware:</strong> le piattaforme IA che supportano piu architetture di chip diventano piu attraenti — cercate strumenti che funzionino sia su Nvidia che su hardware alternativo</li>
  <li><strong>I modelli open-weight si espandono:</strong> la strategia open-source della Cina (Apache 2.0) significa piu modelli gratuiti e utilizzabili commercialmente per sviluppatori in tutto il mondo</li>
</ul>
<p>Su <a href="https://aigradelab.com">AIGradeLab</a> monitoriamo come questi cambiamenti hardware influenzano gli strumenti IA che utilizzate realmente. Consultate la nostra <a href="/it/blog/best-ai-productivity-tools-2026">guida agli strumenti IA di produttivita</a> per le piattaforme ottimizzate per l'efficienza dei costi indipendentemente dall'hardware sottostante.</p>
<p>Per gli sviluppatori che esplorano modelli open-weight per i loro progetti, <a href="https://toolcraftkit.com">ToolCraftKit</a> offre strumenti utili — dai processori di testo ai formattatori di codice — che funzionano con qualsiasi backend di modello. E se state costruendo un business basato sull'IA, l'<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> propone workflow per lanciare prodotti digitali con un budget ridotto.</p>
