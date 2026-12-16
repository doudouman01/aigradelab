---
title: "I modelli decisionali sono arrivati: Google e Nvidia lanciano una nuova categoria di IA"
description: "Gemini Decision 2 e Nemotron 3.5 Decision inaugurano modelli IA per decisioni rapide nei flussi di lavoro degli agenti."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-16"
lastTested: "2026-12-16"
readTime: "5 min di lettura"
---

<h2>Un nuovo tipo di modello IA è appena uscito — due volte</h2>

<p>Il 16 dicembre 2026, sia Google che Nvidia hanno rilasciato quella che potrebbe essere la nuova categoria di modello IA più importante dell'anno: i modelli decisionali. A differenza dei grandi modelli linguistici che conosciamo — ChatGPT, Claude, Gemini — questi modelli non sono progettati per scrivere testi, generare immagini o sostenere conversazioni. Sono progettati per prendere decisioni strutturate in modo rapido.</p>

<p>Google ha rilasciato Gemini Decision 2. Nvidia ha rilasciato Nemotron 3.5 Decision. Insieme, segnalano che l'industria dell'IA sta costruendo un nuovo livello di infrastruttura specificamente per gli agenti autonomi.</p>

<h2>Google Gemini Decision 2: velocità e scala</h2>

<p>Gemini Decision 2 è un modello multimodale che accetta testo, immagini, audio, video e PDF. Ma invece di generare una risposta convenzionale, produce probabilità per domande strutturate — sì/no, scelta multipla o valutazioni basate su rubriche.</p>

<p>I numeri chiave sono impressionanti. Può rispondere fino a 1.000 domande su un input condiviso in un singolo passaggio. La latenza si aggira tra 120 e 170 millisecondi. Supporta una finestra di contesto di 256.000 token. E costa solo $0,10 per milione di token in ingresso, senza costi per i token in uscita.</p>

<p>Quel prezzo è trasformativo. A un decimo di centesimo per milione di token, i modelli decisionali diventano abbastanza economici per essere eseguiti a ogni passo di un flusso di lavoro degli agenti. Serve verificare se una richiesta dell'utente è sicura? Instraderla verso il modello specialista giusto? Classificare un'immagine prima di elaborarla? Un modello decisionale gestisce tutto questo per praticamente nulla.</p>

<p>Gemini Decision 2 è disponibile tramite Google AI Studio e in anteprima pubblica attraverso la Decisions API.</p>

<h2>Nvidia Nemotron 3.5 Decision: l'alternativa open-weight</h2>

<p>Nvidia ha adottato un approccio diverso con Nemotron 3.5 Decision. Si tratta di un modello open-weight con 8 miliardi di parametri, progettato per essere scaricato, personalizzato e distribuito on-premise o su qualsiasi cloud principale.</p>

<p>Il modello è costruito per gli stessi casi d'uso — verificare se un'azione è sicura, selezionare lo strumento giusto o escalare i casi incerti a un modello più grande o a un umano. Ma essendo open-weight, le organizzazioni possono perfezionarlo sui propri dati ed eseguirlo localmente senza inviare informazioni sensibili a un'API esterna.</p>

<p>I primi utilizzatori includono CrowdStrike, DocuSign, SAP, ServiceNow e Writer — un mix di cybersicurezza, software aziendale e aziende di contenuti. Il modello è ottimizzato per l'hardware Nvidia ma funziona anche su altre piattaforme.</p>

<h2>Perché i modelli decisionali contano</h2>

<p>L'ascesa dei modelli decisionali riflette un cambiamento fondamentale nell'architettura dei sistemi di IA. L'attuale generazione di agenti IA si affida tipicamente ai grandi modelli linguistici per ogni passaggio — routing, classificazione, verifiche di sicurezza e generazione di contenuti passano tutti attraverso lo stesso modello costoso.</p>

<p>I modelli decisionali separano il "pensare" dal "giudicare". Un modello decisionale rapido ed economico gestisce il routing, la classificazione e i controlli di sicurezza. Il costoso modello generativo viene invocato solo quando è realmente necessario — per scrivere, analizzare o creare.</p>

<p>Questa architettura rende gli agenti drasticamente più veloci ed economici da gestire. Quando una decisione costa $0,10 per milione di token e richiede 150 millisecondi, ci si può permettere di aggiungere checkpoint decisionali a ogni fase di un flusso di lavoro complesso senza sforare il budget né rallentare le operazioni.</p>

<h2>Cosa tenere d'occhio</h2>

<p>Il lancio simultaneo da parte di due attori principali suggerisce che i modelli decisionali non sono un esperimento — stanno diventando infrastruttura standard. Ecco cosa monitorare:</p>

<p><strong>I costi degli agenti caleranno.</strong> I modelli decisionali eliminano il principale fattore di costo nei sistemi ad agenti: le chiamate inutili ai modelli di frontiera. I prezzi degli agent-as-a-service dovrebbero diminuire significativamente nei prossimi mesi.</p>

<p><strong>La competizione open-weight si intensifica.</strong> La decisione di Nvidia di rilasciare Nemotron 3.5 come open-weight mette pressione su Google e altri fornitori per offrire alternative comparabili. Questo avvantaggia sviluppatori e aziende che vogliono più controllo sul proprio stack IA.</p>

<p><strong>La sicurezza diventa più economica.</strong> Uno dei maggiori ostacoli al deployment di agenti IA in ambienti aziendali è stato il costo e la latenza dei controlli di sicurezza. I modelli decisionali rendono economicamente fattibile eseguire molteplici valutazioni di sicurezza su ogni azione dell'agente.</p>

<h2>E in Italia?</h2>

<p>L'Italia conta oltre 1.010 aziende che offrono soluzioni di intelligenza artificiale e 135 startup finanziate negli ultimi cinque anni, secondo l'Osservatorio AI del Politecnico di Milano. I modelli decisionali a basso costo potrebbero rappresentare un'opportunità significativa per le PMI italiane che finora hanno esitato ad adottare l'IA a causa dei costi elevati.</p>

<p>Il decreto di trasposizione dell'AI Act europeo è in fase di implementazione in Italia, con l'Agenzia per l'Italia Digitale (AgID) e l'Agenzia per la cybersicurezza nazionale designate come autorità nazionali per l'intelligenza artificiale. La regolamentazione dei modelli decisionali, che trattano dati per classificare e instradare richieste, dovrà rispettare questo nuovo quadro normativo.</p>

<p>Secondo un rapporto della Banca d'Italia, l'adozione dell'IA nelle imprese italiane è in crescita ma rimane significativamente inferiore alla media europea. L'arrivo di modelli come Gemini Decision 2, con costi minimi e latenza ridotta, potrebbe colmare questo divario rendendo l'automazione intelligente accessibile anche alle piccole imprese italiane.</p>

<p>Se state costruendo o valutando piattaforme di agenti IA, comprendere i modelli decisionali è ora essenziale. Per saperne di più su come si confrontano i principali strumenti IA, consultate il nostro <a href="/it/blog/chatgpt-vs-claude-vs-gemini-2026">confronto ChatGPT vs Claude vs Gemini</a> e la nostra guida ai <a href="/it/blog/best-ai-tools-for-developers-2026">migliori strumenti IA per sviluppatori</a>.</p>
