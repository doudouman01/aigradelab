---
title: "Beslissingsmodellen zijn er: Google en Nvidia lanceren een nieuwe AI-categorie"
description: "Gemini Decision 2 en Nemotron 3.5 Decision introduceren AI-modellen voor snelle beslissingen in agent-workflows."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-16"
lastTested: "2026-12-16"
readTime: "5 min leestijd"
---

<h2>Een nieuw soort AI-model is verschenen — twee keer</h2>

<p>Op 16 december 2026 brachten zowel Google als Nvidia wat misschien de belangrijkste nieuwe categorie AI-modellen van dit jaar is: beslissingsmodellen. Anders dan de grote taalmodellen die we kennen — ChatGPT, Claude, Gemini — zijn deze modellen niet ontworpen om teksten te schrijven, afbeeldingen te genereren of gesprekken te voeren. Ze zijn ontworpen om snel gestructureerde beslissingen te nemen.</p>

<p>Google lanceerde Gemini Decision 2. Nvidia lanceerde Nemotron 3.5 Decision. Samen geven ze aan dat de AI-industrie een nieuwe infrastructuurlaag bouwt die specifiek bedoeld is voor autonome agents.</p>

<h2>Google Gemini Decision 2: snelheid en schaal</h2>

<p>Gemini Decision 2 is een multimodaal model dat tekst, afbeeldingen, audio, video en PDF's accepteert. Maar in plaats van een conventioneel antwoord te genereren, geeft het kansen voor gestructureerde vragen — ja/nee, meerkeuzevragen of rubrieksgebaseerde beoordelingen.</p>

<p>De kerncijfers zijn indrukwekkend. Het kan tot 1.000 vragen over gedeelde input in één keer beantwoorden. De latentie ligt tussen 120 en 170 milliseconden. Het ondersteunt een contextvenster van 256.000 tokens. En het kost slechts $0,10 per miljoen invoertokens, zonder kosten voor uitvoertokens.</p>

<p>Die prijs is transformatief. Tegen een tiende cent per miljoen tokens worden beslissingsmodellen goedkoop genoeg om bij elke stap van een agent-workflow te draaien. Moet je controleren of een gebruikersverzoek veilig is? Het naar het juiste specialistenmodel routeren? Een afbeelding classificeren voordat je deze verwerkt? Een beslissingsmodel doet dat allemaal voor vrijwel niets.</p>

<p>Gemini Decision 2 is beschikbaar via Google AI Studio en in openbare preview via de Decisions API.</p>

<h2>Nvidia Nemotron 3.5 Decision: het open-weight alternatief</h2>

<p>Nvidia koos een andere aanpak met Nemotron 3.5 Decision. Dit is een open-weight model met 8 miljard parameters, ontworpen om te worden gedownload, aangepast en on-premises of in elke grote cloud te worden ingezet.</p>

<p>Het model is gebouwd voor dezelfde toepassingen — controleren of een actie veilig is, het juiste gereedschap selecteren of onzekere gevallen escaleren naar een groter model of een mens. Maar omdat het open-weight is, kunnen organisaties het finetunen op hun eigen gegevens en lokaal draaien zonder gevoelige informatie naar een externe API te sturen.</p>

<p>Vroege gebruikers zijn naar verluidt CrowdStrike, DocuSign, SAP, ServiceNow en Writer — een mix van cybersecurity, bedrijfssoftware en contentbedrijven. Het model is geoptimaliseerd voor Nvidia-hardware maar draait ook op andere platformen.</p>

<h2>Waarom beslissingsmodellen ertoe doen</h2>

<p>De opkomst van beslissingsmodellen weerspiegelt een fundamentele verschuiving in de architectuur van AI-systemen. De huidige generatie AI-agents vertrouwt doorgaans voor elke stap op grote taalmodellen — routing, classificatie, veiligheidscontroles en contentgeneratie gaan allemaal via hetzelfde dure model.</p>

<p>Beslissingsmodellen scheiden het "denken" van het "oordelen". Een goedkoop, snel beslissingsmodel verzorgt de routing, classificatie en veiligheidscontroles. Het dure generatieve model wordt alleen aangeroepen wanneer het echt nodig is — om te schrijven, analyseren of creëren.</p>

<p>Deze architectuur maakt agents dramatisch sneller en goedkoper om te draaien. Wanneer een beslissing $0,10 per miljoen tokens kost en 150 milliseconden duurt, kun je je veroorloven om beslissingscheckpoints toe te voegen bij elke fase van een complexe workflow zonder je budget te overschrijden of het tempo te vertragen.</p>

<h2>Waar op te letten</h2>

<p>De gelijktijdige lancering door twee grote spelers suggereert dat beslissingsmodellen geen experiment zijn — ze worden standaard infrastructuur. Hier is waar je op moet letten:</p>

<p><strong>Agent-kosten zullen dalen.</strong> Beslissingsmodellen elimineren de grootste kostenfactor in agentsystemen: onnodige aanroepen naar frontier-modellen. Verwacht dat de prijzen voor agent-as-a-service de komende maanden aanzienlijk dalen.</p>

<p><strong>Open-weight concurrentie wordt heviger.</strong> Nvidia's besluit om Nemotron 3.5 als open-weight uit te brengen zet druk op Google en andere aanbieders om vergelijkbare alternatieven te bieden. Dit komt ten goede aan ontwikkelaars en bedrijven die meer controle over hun AI-stack willen.</p>

<p><strong>Veiligheid wordt goedkoper.</strong> Een van de grootste belemmeringen voor het inzetten van AI-agents in bedrijfsomgevingen was de kosten en latentie van veiligheidscontroles. Beslissingsmodellen maken het economisch haalbaar om meerdere veiligheidsbeoordelingen uit te voeren op elke agentactie.</p>

<h2>En in Nederland?</h2>

<p>Het kabinet-Jetten heeft een omvangrijke en strategische AI-visie gepresenteerd, gericht op versterking van economie, zorg en digitale weerbaarheid. Met de komst van goedkope beslissingsmodellen wordt het voor Nederlandse organisaties — van grote bedrijven tot zorginstellingen — haalbaarder om AI-agents in te zetten met ingebouwde veiligheidscontroles.</p>

<p>Het aantal meldingen in het landelijke Algoritmeregister verdubbelde tussen oktober 2025 en mei 2026, van 704 naar 1.424. Dit toont de groeiende transparantie rond AI-gebruik in Nederland. Beslissingsmodellen, die gegevens verwerken om verzoeken te classificeren en routeren, zullen onder dit toezichtskader vallen. Volgens het onderzoeksrapport 'Snapshot AI-markt Nederland 2026' maken inmiddels ongeveer 850.000 Nederlandse organisaties gebruik van kunstmatige intelligentie.</p>

<p>Staatssecretaris Aerdts bereidt daarnaast besluitvorming voor over een Nederlands AI-veiligheidinstituut, waarover in december 2026 een adviesrapport aan de Tweede Kamer wordt aangeboden. Dit instituut zou een cruciale rol kunnen spelen bij het beoordelen van beslissingsmodellen en hun impact op de Nederlandse samenleving.</p>

<p>Als je AI-agentplatformen bouwt of evalueert, is het begrijpen van beslissingsmodellen nu essentieel. Voor meer informatie over hoe toonaangevende AI-tools zich verhouden, bekijk onze <a href="/nl/blog/chatgpt-vs-claude-vs-gemini-2026">vergelijking ChatGPT vs Claude vs Gemini</a> en onze gids over de <a href="/nl/blog/best-ai-tools-for-developers-2026">beste AI-tools voor ontwikkelaars</a>.</p>
