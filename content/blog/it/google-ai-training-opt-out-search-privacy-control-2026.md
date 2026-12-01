---
title: "Google ora permette di conservare la cronologia di ricerca senza addestrare la sua IA — ma c'è un tranello"
description: "Il nuovo controllo sulla privacy di Google permette agli utenti di rifiutare l'addestramento dell'IA mantenendo la cronologia di ricerca. Ma l'impostazione predefinita è l'adesione, i dati anonimizzati persistono per 4 anni e le impostazioni sono disperse. Ecco cosa dovete sapere."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Google separa finalmente la cronologia di ricerca dall'addestramento dell'IA</h2>
<p><strong>Google</strong> sta implementando un nuovo controllo sulla privacy che permette agli utenti di conservare la propria cronologia di ricerca <strong>senza che quei dati vengano usati per addestrare modelli di IA</strong>. L'impostazione, chiamata <strong>Search Services History</strong>, divide quello che prima era un unico interruttore in controlli separati — uno per salvare l'attività di ricerca e uno per autorizzare Google a usarla per l'addestramento dell'IA generativa.</p>
<p>Il cambiamento viene distribuito globalmente nei prossimi mesi e rappresenta la prima volta che Google offre agli utenti un modo chiaro per dire "salva la mia cronologia per il mio utilizzo, ma non addestrare la tua IA con essa".</p>

<h2>Cosa è cambiato e perché</h2>
<p>In precedenza, l'impostazione Attività web e app di Google controllava tutto — la cronologia di ricerca, le raccomandazioni personalizzate e l'addestramento dell'IA in un unico interruttore. La nuova configurazione divide tutto in controlli distinti:</p>
<table>
  <thead>
    <tr><th>Impostazione</th><th>Cosa controlla</th><th>Predefinito</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Se Google salva la vostra attività di ricerca</td><td>ATTIVO</td></tr>
    <tr><td>Salva media</td><td>Se Google salva immagini, audio e video caricati</td><td>ATTIVO</td></tr>
    <tr><td>Addestramento IA</td><td>Se i dati salvati addestrano i modelli di IA generativa</td><td>ATTIVO (disattivazione richiesta)</td></tr>
    <tr><td>Raccomandazioni personalizzate</td><td>Se i vostri dati personalizzano i suggerimenti</td><td>ATTIVO</td></tr>
  </tbody>
</table>

<h2>I tranelli da conoscere</h2>
<p>Sebbene i nuovi controlli siano benvenuti, presentano avvertenze significative:</p>

<h3>1. L'addestramento dell'IA è attivo per impostazione predefinita</h3>
<p>Google non ha spostato gli utenti su un'impostazione predefinita che protegge la privacy. A meno che non modifichiate attivamente le impostazioni, i vostri dati di ricerca — incluse le immagini caricate tramite Google Lens, le ricerche vocali e i file — <strong>vengono usati per addestrare modelli di IA</strong>. Questo vale per Search, Lens, Maps, Translate, Shopping, Flights, Hotels e Gemini Live.</p>

<h3>2. I dati anonimizzati persistono fino a 4 anni</h3>
<p>Anche dopo aver cancellato la vostra cronologia, una <strong>versione anonimizzata può rimanere nei sistemi di addestramento IA di Google fino a quattro anni</strong>. La cancellazione disconnette immediatamente i dati dal vostro account, ma la copia anonima è già stata utilizzata. Questo è un dettaglio cruciale che la maggior parte degli utenti non scoprirà senza scavare nella documentazione di Google.</p>

<h3>3. Le impostazioni sono disperse</h3>
<p>I controlli sulla privacy di Google sono distribuiti su più posizioni. Se in precedenza avevate disattivato l'Attività web e app pensando che coprisse tutto, <strong>la nuova impostazione Search Services History significa che non è più così</strong>. Dovete controllare e regolare entrambe le impostazioni separatamente — un design che i sostenitori della privacy hanno criticato come inutilmente confuso.</p>

<h3>4. L'ambito va ben oltre la ricerca</h3>
<p>Search Services History copre molto più delle ricerche testuali:</p>
<ul>
  <li><strong>Foto Google Lens</strong> — Ogni immagine scattata per la ricerca visiva può essere salvata</li>
  <li><strong>Ricerche vocali</strong> — Registrazioni audio tramite Google Assistant</li>
  <li><strong>Input di Google Translate</strong> — Testo e voce inviati per la traduzione</li>
  <li><strong>Ricerche su Maps</strong> — Ricerche di luoghi e richieste di indicazioni</li>
  <li><strong>Interazioni con Gemini Live</strong> — Conversazioni con l'assistente IA di Google</li>
</ul>
<p>Come afferma la documentazione di Google: "i vostri media salvati vengono utilizzati anche per sviluppare e migliorare i servizi e le tecnologie Google, inclusi i modelli di IA e le misure di sicurezza".</p>

<h2>Come rifiutare subito</h2>
<ol>
  <li>Andate su <strong>La mia attività Google</strong> (myactivity.google.com) con l'accesso effettuato</li>
  <li>Cercate <strong>Search Services History</strong> (se non lo vedete ancora, la distribuzione non ha raggiunto il vostro account — controllate invece l'Attività web e app)</li>
  <li>Deselezionate <strong>Salva media</strong> per impedire che immagini, audio e video vengano salvati per l'addestramento dell'IA</li>
  <li>Facoltativamente, disattivate completamente <strong>Search Services History</strong> per impedire che qualsiasi attività di ricerca addestri l'IA</li>
  <li>Controllate la vostra cronologia esistente e cancellate tutto ciò che non volete conservare</li>
</ol>
<p>Nota: Disattivare Salva media blocca i futuri media dall'addestramento dell'IA mantenendo intatta la cronologia delle ricerche testuali. Per la massima privacy, disattivate completamente Search Services History.</p>

<h2>Come si confronta Google con i concorrenti</h2>
<ul>
  <li><strong>Google:</strong> L'addestramento IA è opt-out (attivo per impostazione predefinita). Nuovi controlli separano cronologia e addestramento</li>
  <li><strong>OpenAI (ChatGPT):</strong> La condivisione dei dati è attiva per impostazione predefinita per gli account consumer, con possibilità di disattivazione</li>
  <li><strong>Anthropic (Claude):</strong> Usa un modello opt-in — Claude non usa i dati delle chat per l'addestramento dell'IA a meno che gli utenti lo permettano esplicitamente</li>
  <li><strong>Apple:</strong> Elaborazione sul dispositivo per molte funzionalità IA; gli accordi con gli editori per Siri AI usano licenze pay-per-use anziché scraping</li>
</ul>
<p>L'approccio di Google è migliore che non avere controlli, ma la sua impostazione predefinita opt-out e la conservazione anonimizzata di 4 anni lo posizionano dietro il modello opt-in di Anthropic e l'approccio sul dispositivo di Apple.</p>

<h2>Il quadro più ampio della privacy</h2>
<p>Le nuove impostazioni di Google arrivano in un contesto di crescente attenzione globale verso le pratiche dei dati di addestramento dell'IA:</p>
<ul>
  <li><strong>L'Australia</strong> ha appena annunciato standard obbligatori sull'IA in parte innescati da accessi non autorizzati dell'IA a sistemi governativi</li>
  <li><strong>L'AI Act dell'UE</strong> prosegue la sua attuazione graduale, con requisiti di governance dei dati in espansione</li>
  <li><strong>Apple</strong> sta firmando accordi pay-per-use con gli editori anziché addestrare la sua IA sui loro contenuti senza compenso</li>
</ul>
<p>Per gli utenti, la tendenza è chiara: controllate le vostre impostazioni di addestramento IA su ogni piattaforma che utilizzate, perché le impostazioni predefinite raramente favoriscono la vostra privacy.</p>

<h2>Proteggere i vostri dati nell'era dell'IA</h2>
<p>Su <a href="https://aigradelab.com">AIGradeLab</a>, valutiamo gli strumenti IA sulle pratiche di privacy oltre che sulle prestazioni. La nostra <a href="/it/blog/best-ai-productivity-tools-2026">classifica degli strumenti IA</a> evidenzia quali piattaforme gestiscono i dati degli utenti nel modo più responsabile.</p>
<p>Per gli utenti che vogliono strumenti potenti senza preoccupazioni sulla privacy, <a href="https://toolcraftkit.com">ToolCraftKit</a> offre utilità basate su browser che elaborano tutto lato client — i vostri dati non lasciano mai il vostro dispositivo e nulla viene inviato a server di addestramento IA.</p>
<p>E per i creatori di contenuti che vogliono controllare come il loro lavoro si interseca con l'IA, l'<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> include guide sulla gestione dei diritti digitali e strategie di protezione dei contenuti.</p>
