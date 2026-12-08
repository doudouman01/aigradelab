---
title: "Meta lanceert Muse AI-agent in de EU — boekt reizen, verstuurt e-mails en doet betalingen namens jou"
description: "Meta's persoonlijke AI-agent Muse is op 7 december 2026 uitgebreid naar de EU na de Amerikaanse lancering in september. Aangedreven door Muse Spark boekt het autonoom vluchten, verstuurt e-mails, vult formulieren in en doet aankopen — met goedkeuring van de gebruiker bij elke stap."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-08"
readTime: "9 min read"
---

<h2>De AI-agent die je boodschappen doet, is in Europa aangekomen</h2>
<p><strong>Meta</strong> heeft <strong>Muse</strong>, zijn persoonlijke AI-agent, op 7 december 2026 gelanceerd in de <strong>Europese Unie</strong>. Na het Amerikaanse debuut in september is Muse nu beschikbaar voor volwassenen in de hele EU op <strong>iOS, Android, het web en WhatsApp</strong> — met gratis toegang en optionele betaalde abonnementen.</p>
<p>In tegenstelling tot traditionele AI-chatbots die vragen beantwoorden en tekst genereren, is Muse een <strong>autonome agent</strong> die namens jou actie onderneemt. Het kan vluchten boeken, e-mails versturen, formulieren invullen, aankopen doen, je rekeningen verlagen en werken aan meerstappenprojecten — terwijl jij iets anders doet.</p>

<h2>Wat Muse daadwerkelijk kan</h2>
<p>Muse wordt aangedreven door Meta's <strong>Muse Spark</strong>-model en is gebouwd op het open-source <strong>OpenClaw</strong>-agentframework. Dit is wat het doet:</p>

<h3>Kernmogelijkheden</h3>
<table>
  <thead>
    <tr><th>Categorie</th><th>Wat Muse doet</th></tr>
  </thead>
  <tbody>
    <tr><td>Reizen</td><td>Zoekt vluchten, vergelijkt prijzen, boekt tickets via Duffel API of luchtvaartmaatschappijwebsites</td></tr>
    <tr><td>E-mail</td><td>Leest, stelt op en verstuurt e-mails namens jou</td></tr>
    <tr><td>Winkelen</td><td>Vindt producten, vergelijkt prijzen, doet aankopen via Link by Stripe</td></tr>
    <tr><td>Formulieren</td><td>Vult online formulieren, aanvragen, registraties in</td></tr>
    <tr><td>Factuuronderhandeling</td><td>Neemt contact op met dienstverleners om lagere tarieven te onderhandelen</td></tr>
    <tr><td>Planning</td><td>Maakt meerstappenplannen voor doelen en voert stappen uit in de tijd</td></tr>
    <tr><td>Agenda</td><td>Beheert planning en verstuurt uitnodigingen</td></tr>
    <tr><td>Smart home</td><td>Bestuurt verbonden apparaten (integratie gepland)</td></tr>
  </tbody>
</table>

<h3>Hoe betalingen werken</h3>
<p>Muse verwerkt betalingen via <strong>Link by Stripe</strong>. Cruciaal is dat elke transactie <strong>expliciete bevestiging van de gebruiker</strong> vereist voordat er geld wordt overgemaakt. De gebruiker ziet precies wat er wordt geboekt, de totaalprijs, en moet goedkeuren. Meta positioneerde dit als een kernveiligheidsfunctie nadat het de lancering van Muse in april aanvankelijk had uitgesteld om beveiligingscontroles te verbeteren.</p>

<h2>Hoe Muse zich verhoudt tot andere AI-agenten</h2>
<p>Muse betreedt een snel groeiend veld van persoonlijke AI-agenten. Zo verhoudt het zich:</p>
<table>
  <thead>
    <tr><th>Agent</th><th>Bedrijf</th><th>Sterkte</th><th>Beschikbaarheid</th><th>Prijs</th></tr>
  </thead>
  <tbody>
    <tr><td>Muse</td><td>Meta</td><td>Breedste actiemogelijkheden + WhatsApp-toegang</td><td>VS, VK, EU</td><td>Gratis + abonnementen</td></tr>
    <tr><td>ChatGPT Dots</td><td>OpenAI</td><td>Proactieve, altijd-aan assistent</td><td>ChatGPT Plus-abonnees</td><td>$20/mnd</td></tr>
    <tr><td>Gemini Agent</td><td>Google</td><td>Diepe Android/Google-ecosysteemintegratie</td><td>Android-gebruikers</td><td>Gratis/Premium</td></tr>
    <tr><td>Siri AI</td><td>Apple</td><td>Privacy-eerste verwerking op apparaat</td><td>iOS 27+ gebruikers</td><td>Gratis (apparaatkosten)</td></tr>
    <tr><td>Grok Bot</td><td>xAI</td><td>Autonome agent op X-platform</td><td>X/Twitter-gebruikers</td><td>Varieert</td></tr>
  </tbody>
</table>

<h2>De EU-uitbreiding: regelgevingsoverwegingen</h2>
<p>Het lanceren van een autonome AI-agent in de EU is niet triviaal. De EU heeft 's werelds strengste AI- en gegevensbeschermingsregels — de <strong>AVG</strong> voor gegevensprivacy en de <strong>AI Act</strong> voor AI-governance. De Europese Commissie bevestigde op 30 november dat Meta hen op de hoogte bracht van de geplande EU-uitrol.</p>
<p>Belangrijke regelgevingsoverwegingen:</p>
<ul>
  <li><strong>AVG-naleving:</strong> Muse heeft toegang tot persoonsgegevens (e-mail, agenda, betalingsinformatie). Meta's EU-toezichthouder is de Ierse Data Protection Commission</li>
  <li><strong>Digital Markets Act (DMA):</strong> Meta is aangewezen als poortwachter. Hoe Muse verbinding maakt met Facebook-, Instagram- en WhatsApp-profielen kan onder de loep komen</li>
  <li><strong>AI Act:</strong> Als autonome agent die beslissingen neemt, kan Muse classificatievereisten krijgen onder de EU AI Act</li>
  <li><strong>Toestemming:</strong> EU-gebruikers zien mogelijk extra toestemmingsstappen tijdens onboarding die Amerikaanse gebruikers niet tegenkomen</li>
</ul>

<h2>Veiligheidszorgen: wat kan er misgaan?</h2>
<p>Meta stelde de eerste lancering van Muse in april specifiek uit om beveiligingsproblemen aan te pakken. VP AI Products <strong>Vishal Shah</strong> vertelde Reuters dat het team meer tijd nodig had om te voorkomen dat de agent gevoelige persoonsgegevens verkeerd beheerde.</p>
<p>Zorgen blijven bestaan:</p>
<ul>
  <li><strong>Reikwijdte gegevenstoegang:</strong> Muse heeft toegang tot e-mail, agenda, betalingen, gezondheidsgegevens, winkelen en smart home-apparaten — een breder gegevensoppervlak dan elke andere consumenten-AI-agent</li>
  <li><strong>Agent-wangedrag:</strong> Axios meldde dat het eigen experiment van een Meta-onderzoeker met Muse eindigde met verwijderde bestanden</li>
  <li><strong>Platformweerstand:</strong> Boekingsplatform Resy vertelde klanten geen geautomatiseerde agenten op hun dienst te richten</li>
  <li><strong>Financieel risico:</strong> Een agent die aankopen kan doen, roept vragen op over financiële aansprakelijkheid</li>
</ul>
<p>Gebruikers kunnen bepalen tot welke apps Muse toegang heeft, diensten op elk moment loskoppelen en Muse vragen informatie te vergeten.</p>

<h2>Wat dit betekent voor AI-gebruikers</h2>

<h3>1. Het tijdperk van AI-agenten is aangebroken</h3>
<p>De EU-lancering van Muse betekent dat <strong>miljarden mensen</strong> in de VS, het VK en de EU nu toegang hebben tot een AI-agent die daadwerkelijke acties kan ondernemen. Dit is fundamenteel anders dan <a href="/nl/tools/chatgpt">ChatGPT</a> gebruiken voor vragen of <a href="/nl/tools/claude">Claude</a> voor analyse — Muse opereert in de fysieke economie, geeft geld uit en verstuurt berichten in jouw naam.</p>

<h3>2. Concurrentie komt gebruikers ten goede</h3>
<p>Nu Meta, OpenAI, Google, Apple en xAI allemaal racen om agenten te bouwen, profiteren gebruikers van snelle verbetering. Vergelijk AI-assistenten in onze <a href="/nl/tools">tooldirectory</a> om de juiste match voor jouw workflow te vinden.</p>

<h3>3. Begin klein</h3>
<p>Als je Muse probeert, begin dan met taken met weinig risico (een simpele e-mail, een prijsvergelijking) voordat je het vertrouwt met boekingen of aankopen. Bouw vertrouwen geleidelijk op — dezelfde aanpak die we aanbevelen voor elke AI-tool in onze <a href="/nl/blog/best-ai-tools-for-productivity-2026">productiviteitstoolreviews</a>.</p>

<h2>De zakelijke hoek</h2>
<p>Voor bedrijven betekent het agententijdperk dat klanten steeds vaker via AI-tussenpersonen communiceren in plaats van direct websites of apps te bezoeken. Als je een online bedrijf runt, zijn de SEO, gestructureerde gegevens en API-toegankelijkheid van je site allemaal belangrijker — want Muse en zijn concurrenten zullen namens gebruikers winkelen.</p>
<p>Voor gratis tools om je online aanwezigheid te optimaliseren, bekijk <a href="https://toolcraftkit.com">ToolCraftKit</a>. En voor zelfuitgevende auteurs die verkennen hoe AI-agenten boekontdekking kunnen veranderen, biedt de <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> AI-gestuurde publicatiestrategieën.</p>

<h2>Belangrijkste punten</h2>
<ul>
  <li><strong>Meta Muse</strong> gelanceerd in de EU op 7 december, naast de VS en het VK</li>
  <li>Beschikbaar op <strong>iOS, Android, web en WhatsApp</strong> — gratis met optionele abonnementen</li>
  <li>Kan <strong>reizen boeken, e-mails versturen, aankopen doen, formulieren invullen</strong> en rekeningen onderhandelen</li>
  <li>Aangedreven door <strong>Muse Spark-model</strong> en gebouwd op <strong>OpenClaw</strong> open-source framework</li>
  <li>Betalingen via <strong>Link by Stripe</strong> met verplichte gebruikersbevestiging</li>
  <li>Eerder uitgesteld vanaf april vanwege <strong>beveiligingszorgen</strong> over gegevenstoegang</li>
  <li>Moet voldoen aan EU's <strong>AVG, DMA en AI Act</strong>-regelgeving</li>
</ul>
