---
title: "Nvidia en SpaceX onthullen orbitale AI-servers: Starmind brengt datacenters naar de ruimte"
description: "Nvidia en SpaceX presenteerden het hardwareontwerp voor Starmind orbitale AI-datacenters met Vera Rubin NVL72-chips. Met tot 1 miljoen geplande satellieten en eerste lanceringen in 2027 verlaat AI-infrastructuur de aarde."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-02"
readTime: "9 min leestijd"
---

<h2>AI-datacenters verlaten de aarde — letterlijk</h2>
<p>De AI-infrastructuurboom heeft de aarde officieel uitgeput. <strong>Nvidia</strong> en <strong>SpaceX</strong> hebben het hardwareontwerp onthuld voor <strong>Starmind</strong>, een constellatie van orbitale AI-datacenters die Nvidia's nieuwste <strong>Vera Rubin NVL72</strong>-chips in satellieten plaatsen die op 500 tot 2.000 kilometer boven de aarde draaien. Met FCC-goedkeuring voor tot <strong>1 miljoen AI-satellieten</strong> en eerste lanceringen gepland voor <strong>Q4 2027</strong>, is dit geen sciencefiction — het is de volgende grens van AI-rekenkracht.</p>
<p>Elon Musk zei dat het bedrijf exclusief voor Nvidia GPU's koos omdat "ze de beste zijn," en beschreef een visie waarbij orbitale datacenters "eenvoudiger, compacter, goedkoper en lichter" zijn dan conventionele computerrekken.</p>

<h2>Waarom AI-datacenters in de ruimte plaatsen?</h2>
<p>Het argument voor orbitale AI-computing rust op drie technische voordelen die terrestrische datacenters niet kunnen evenaren:</p>

<h3>1. Onbeperkte zonne-energie</h3>
<p>Een van de grootste kosten en beperkingen voor AI-datacenters is elektriciteit. SpaceX's orbitale aanpak maakt gebruik van <strong>vrijwel onbeperkte zonne-energie</strong> in de ruimte, waar geen wolken zijn, geen nachtcycli (op bepaalde hoogtes) en geen energierekeningen. Een orbitaal datacenter van een gigawatt zou naar schatting $170 miljard kosten volgens Wood Mackenzie — meer dan drie keer een terrestrische faciliteit — maar de lopende energiekosten naderen nul.</p>

<h3>2. Gratis koeling</h3>
<p>Terrestrische datacenters besteden <strong>30% tot 40% van hun vermogen</strong> aan koelsystemen die voorkomen dat servers oververhit raken. In het vacuüm van de ruimte kunnen de omgevingstemperaturen extreem laag zijn, en warmte kan direct worden afgestraald — in theorie is er <strong>helemaal geen elektriciteit voor koeling nodig</strong>. Dit alleen al zou de rekenkracht-per-watt-efficiëntie van AI-workloads drastisch kunnen verbeteren.</p>

<h3>3. Nabijheid tot databronnen</h3>
<p>Orbitale AI-systemen kunnen data verwerken dichter bij waar het wordt gegenereerd — van aardobservatiesatellieten, weersystemen, geospatiale inlichtingen en wereldwijde communicatienetwerken — zonder de latentie van het eerst naar grondstations downlinken van alles.</p>

<h2>De hardware: Vera Rubin NVL72 voor de ruimte</h2>
<p>Het <strong>AI1-satelliet</strong>ontwerp gebruikt Nvidia's nieuwste architectuur, aangepast voor orbitale omstandigheden:</p>
<table>
  <thead>
    <tr><th>Component</th><th>Detail</th></tr>
  </thead>
  <tbody>
    <tr><td>GPU-platform</td><td>Nvidia Vera Rubin NVL72 rackscale-systeem</td></tr>
    <tr><td>CPU</td><td>Nvidia Vera CPU</td></tr>
    <tr><td>Orbitaal bereik</td><td>500–2.000 km (lage aardbaan)</td></tr>
    <tr><td>Maximale constellatie</td><td>Tot 1 miljoen satellieten (FCC-goedgekeurd)</td></tr>
    <tr><td>Eerste lancering</td><td>Q4 2027 (doelstelling)</td></tr>
    <tr><td>Significante schaal</td><td>2028 (doelstelling)</td></tr>
    <tr><td>Energiebron</td><td>Zonnepanelen</td></tr>
    <tr><td>Lanceervaartuig</td><td>SpaceX Starship (herbruikbare zware draagraket)</td></tr>
  </tbody>
</table>
<p>Nvidia kondigde ruimteklare AI-platforms voor het eerst aan op <strong>GTC 2026</strong> in maart. De onthulling in december voegt specifieke hardwareconfiguraties, de Vera Rubin-integratie en een concrete partnerschapsstructuur met SpaceXAI toe.</p>

<h2>De technische uitdagingen die niemand verbergt</h2>
<p>Beide bedrijven erkennen significante obstakels:</p>
<ul>
  <li><strong>Straling:</strong> Ruimtestraling kan bits in computergeheugen omklappen en elektronica degraderen. Stralingsbestendige chips bestaan maar verhogen de kosten en verminderen de prestaties</li>
  <li><strong>Warmtebeheer:</strong> Hoewel de ruimte koud is, genereren servers nog steeds enorme hoeveelheden warmte. Zonder lucht om het weg te geleiden, moet alle warmte worden afgevoerd via <strong>infraroodstraling</strong> — een fundamenteel ander technisch probleem</li>
  <li><strong>Onderhoud:</strong> Je kunt geen technicus sturen om een defecte GPU in een baan om de aarde te vervangen. Redundantie en autonome fouttolerantie worden cruciaal</li>
  <li><strong>Starship-afhankelijkheid:</strong> Het plan om snel duizenden satellieten in te zetten is afhankelijk van SpaceX's herbruikbare Starship-raket, die Vlucht 14 met succes voltooide maar nog vroeg in zijn operationele volwassenheid is</li>
  <li><strong>Kosten:</strong> Met een geschatte $170 miljard per gigawatt orbitale rekenkracht moeten de economische cijfers aanzienlijk verbeteren om te kunnen concurreren met terrestrische faciliteiten</li>
</ul>

<h2>De concurrentie neemt toe</h2>
<p>SpaceX en Nvidia zijn niet de enigen in de orbitale AI-race:</p>
<ul>
  <li><strong>Google</strong> heeft ook orbitale datacenterconcepten verkend</li>
  <li><strong>StarCloud</strong> ontwikkelt zijn eigen platform voor datacenters in een baan om de aarde</li>
  <li><strong>SpaceX's Terafab</strong>, een geplande gezamenlijke chipfabrikagefaciliteit van $119 miljard met Tesla, zou uiteindelijk op maat gemaakte chips kunnen leveren die specifiek voor de ruimte zijn ontworpen</li>
</ul>

<h2>Wat dit betekent voor AI-gebruikers</h2>
<p>Orbitale AI-datacenters vervangen morgen niet je cloudprovider, maar ze geven aan waar AI-infrastructuur naartoe gaat:</p>
<ul>
  <li><strong>Energiebeperkingen zijn reëel:</strong> Het feit dat bedrijven letterlijk naar de ruimte gaan om energie te vinden, toont hoe serieus het energieknelpunt is voor AI-schaling. Zoals opgemerkt in de <a href="/nl/blog/bank-of-england-ai-bubble-4-trillion-debt-warning-2026">waarschuwing van de Bank of England over $4,1 biljoen AI-schuld</a>, bereiken infrastructuuruitgaven ongekende niveaus</li>
  <li><strong>Rekenkosten zouden uiteindelijk moeten dalen:</strong> Meer aanbod — of het nu orbitaal of terrestrisch is — betekent meer concurrentie en lagere prijzen voor AI-toolgebruikers</li>
  <li><strong>Geopolitieke implicaties:</strong> Ruimtegebaseerde AI-infrastructuur opereert buiten nationale grenzen, wat mogelijk nieuwe regelgevings- en soevereiniteitsuitdagingen creëert</li>
</ul>

<h2>De evolutie van AI-infrastructuur volgen</h2>
<p>Bij <a href="https://aigradelab.com">AIGradeLab</a> volgen we hoe infrastructuurontwikkelingen de AI-tools beïnvloeden die je dagelijks gebruikt. Bekijk onze <a href="/nl/blog/best-ai-productivity-tools-2026">AI-toolranglijsten</a> voor platforms die geoptimaliseerd zijn voor efficiëntie, ongeacht waar de rekenkracht plaatsvindt.</p>
<p>Voor bouwers die vandaag met AI-tools werken, biedt <a href="https://toolcraftkit.com">ToolCraftKit</a> browsergebaseerde hulpmiddelen die waarde leveren zonder enorme rekenkracht nodig te hebben — het bewijs dat slimme tools geen orbitale datacenters nodig hebben om nuttig te zijn.</p>
<p>En voor creators die digitale bedrijven opbouwen, biedt de <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> workflows die je kosten op de grond houden terwijl de infrastructuurrace de baan om de aarde bereikt.</p>
