---
title: "La NSA chiede crittografia quantistica sicura immediata dopo le scoperte allarmanti di Anthropic"
description: "La NSA e la CISA hanno emesso una dichiarazione congiunta che esorta ad aggiornamenti rapidi della crittografia dopo che il modello Claude di Anthropic ha trovato debolezze nei candidati per la crittografia post-quantistica. Ecco cosa significa per ogni organizzazione che utilizza la crittografia."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-03"
readTime: "9 min read"
---

<h2>Le agenzie di sicurezza USA avvertono: aggiornate la crittografia adesso</h2>
<p>La <strong>NSA</strong> e la <strong>CISA</strong> hanno emesso una dichiarazione congiunta che richiede aggiornamenti rapidi ai sistemi di crittografia dopo che aziende di intelligenza artificiale — in particolare <strong>Anthropic</strong> — hanno condiviso scoperte che potrebbero indebolire i protocolli crittografici. La dichiarazione, rilasciata il 3 dicembre 2026, segna la prima volta in cui le agenzie di sicurezza statunitensi riconoscono formalmente che la <strong>crittoanalisi guidata dall'IA</strong> rappresenta una minaccia a breve termine per gli standard di crittografia attualmente in uso.</p>
<p>Anthropic ha rivelato che il suo modello <strong>Claude Mythos Preview</strong> ha scoperto una simmetria reticolare precedentemente sconosciuta in <strong>HAWK</strong>, un candidato per la firma digitale post-quantistica in fase di revisione dal NIST, e un attacco più rapido su sette round di <strong>AES-128</strong>. Sebbene l'azienda abbia sottolineato che non esiste una minaccia immediata per i sistemi in produzione, la scoperta ha sollevato interrogativi fondamentali su quanto a lungo la crittografia attuale possa resistere a un'IA sempre più capace.</p>

<h2>Cosa ha effettivamente scoperto l'IA di Anthropic</h2>
<table>
  <thead>
    <tr><th>Scoperta</th><th>Obiettivo</th><th>Impatto concreto</th></tr>
  </thead>
  <tbody>
    <tr><td>Nuova simmetria reticolare ("Möbius Bridge")</td><td>HAWK, candidato firma post-quantistica</td><td>Teorico — richiede quantità impossibili di dati (oltre 400 ottilioni di messaggi)</td></tr>
    <tr><td>Attacco accelerato su AES a round ridotti</td><td>AES-128 (7 round su 10)</td><td>Teorico — AES a 10 round resta sicuro</td></tr>
    <tr><td>Rilascio di CryptanalysisBench</td><td>Misurazione della capacità di crittoanalisi dell'IA</td><td>Pratico — consente un monitoraggio continuo della capacità dell'IA di violare la crittografia</td></tr>
  </tbody>
</table>

<h2>Perché la NSA prende la cosa sul serio</h2>
<p>Le scoperte sono teoriche, ma la risposta della NSA non lo è. Tre fattori spiegano l'urgenza:</p>

<h3>1. La minaccia "Raccogli ora, decripta dopo"</h3>
<p>Attori statali stanno già intercettando e archiviando comunicazioni crittografate oggi, in attesa del momento in cui i computer quantistici o i progressi dell'IA renderanno possibile la decrittazione. La NSA mette in guardia da anni contro questa strategia <strong>"Harvest Now, Decrypt Later" (HNDL)</strong>, e le scoperte sulla crittoanalisi tramite IA accorciano i tempi.</p>

<h3>2. La scadenza del 2029 non è più sicura</h3>
<p>Gli esperti di sicurezza avevano precedentemente fissato il 2029 come termine per la migrazione alla crittografia post-quantistica. L'analisi delle scoperte di Anthropic condotta da Palo Alto Networks conclude che <strong>"la scadenza del 2029 non è più un obiettivo praticabile"</strong> — la transizione tecnica verso l'agilità crittografica deve essere operativa prima.</p>

<h3>3. Le scadenze federali sono già fissate</h3>
<p>L'<strong>Ordine Esecutivo 14409</strong>, firmato il 22 giugno 2026, stabilisce scadenze vincolanti per le agenzie federali:</p>
<ul>
  <li><strong>31 dicembre 2030:</strong> L'accordo sulle chiavi deve utilizzare algoritmi post-quantistici per gli asset ad alto valore</li>
  <li><strong>31 dicembre 2031:</strong> Le firme digitali devono essere quantistiche sicure per gli asset ad alto valore</li>
</ul>

<h2>Cosa dovrebbero fare le organizzazioni</h2>
<p>Le linee guida congiunte NSA-CISA raccomandano azioni specifiche per ogni organizzazione che utilizza la crittografia:</p>
<ol>
  <li><strong>Inventariate i vostri asset crittografici:</strong> Sapere quali algoritmi di crittografia utilizzate, dove sono implementati e quali sistemi ne dipendono</li>
  <li><strong>Date priorità alla pianificazione della migrazione:</strong> Iniziate dai dati e sistemi più sensibili — documenti finanziari, dati sanitari, comunicazioni di sicurezza nazionale</li>
  <li><strong>Adottate l'agilità crittografica:</strong> Progettate sistemi in grado di sostituire gli algoritmi di crittografia senza ricostruire tutto da zero. Questa è la lezione chiave — la crittografia statica è sempre più vulnerabile</li>
  <li><strong>Monitorate gli sviluppi della crittoanalisi tramite IA:</strong> Il CryptanalysisBench di Anthropic fornisce un framework per monitorare l'evoluzione delle capacità dell'IA in questo ambito</li>
  <li><strong>Implementate progetti ibridi:</strong> Usate algoritmi post-quantistici insieme a quelli classici durante la transizione, in modo che un guasto in uno dei due non esponga i dati</li>
</ol>

<h2>Il legame con la sicurezza dell'IA in senso più ampio</h2>
<p>Questo annuncio si collega direttamente agli altri importanti sviluppi della settimana in materia di sicurezza dell'IA:</p>
<ul>
  <li><strong>Il ritardo di 6 settimane del modello di Anthropic:</strong> L'azienda ha <a href="/it/blog/anthropic-delays-next-model-safety-pause-december-2026">sospeso l'addestramento del suo prossimo modello</a> in parte a causa di preoccupazioni sul fatto che le capacità dell'IA superino le misure di sicurezza — inclusa la crittoanalisi</li>
  <li><strong>La proposta di limiti alla superintelligenza di OpenAI:</strong> <a href="/it/blog/openai-superintelligence-limits-altman-brockman-proposal-2026">L'appello di Altman e Brockman per tetti alle capacità</a> diventa più urgente quando i modelli di IA possono trovare debolezze nella crittografia che protegge il sistema finanziario globale</li>
  <li><strong>Il paradosso della divulgazione:</strong> Anthropic ha scelto di pubblicare le sue scoperte e rendere CryptanalysisBench disponibile pubblicamente. Alcuni esperti di sicurezza sostengono che questo aiuti i difensori a prepararsi; altri temono che fornisca una mappa agli attaccanti</li>
</ul>

<h2>Cosa significa per gli utenti di strumenti IA</h2>
<p>Per chiunque utilizzi strumenti IA che gestiscono dati sensibili, il panorama della crittografia sta cambiando:</p>
<ul>
  <li><strong>Chiedete ai vostri fornitori della preparazione post-quantistica:</strong> Le piattaforme IA che trasmettono e archiviano i vostri dati dovrebbero migrare alla crittografia quantistica sicura</li>
  <li><strong>La crittografia end-to-end non è per sempre:</strong> I dati crittografati oggi potrebbero essere leggibili da attaccanti assistiti dall'IA in futuro — considerate cosa state archiviando e per quanto tempo</li>
  <li><strong>L'IA è sia il problema che la soluzione:</strong> Le stesse capacità che trovano debolezze nella crittografia possono anche aiutare a progettare sistemi crittografici migliori</li>
</ul>

<h2>Restare sicuri nell'era dell'IA</h2>
<p>Su <a href="https://aigradelab.com">AIGradeLab</a>, la sicurezza è un fattore centrale nel nostro <a href="/it/blog/best-ai-productivity-tools-2026">sistema di valutazione degli strumenti IA</a>. Valutiamo come le piattaforme gestiscono crittografia, protezione dei dati e la loro preparazione per la transizione post-quantistica.</p>
<p>Per gli utenti che necessitano di strumenti con solide garanzie di privacy, <a href="https://toolcraftkit.com">ToolCraftKit</a> offre utilità basate su browser che elaborano i dati lato client — le vostre informazioni non transitano mai attraverso server dove potrebbero essere intercettate o archiviate.</p>
<p>E per le aziende preoccupate per la sicurezza dei dati a lungo termine, l'<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> include guide sulle migliori pratiche di sicurezza digitale per creatori ed editori indipendenti.</p>
