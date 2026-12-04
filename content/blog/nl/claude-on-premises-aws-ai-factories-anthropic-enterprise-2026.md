---
title: "Claude gaat on-premises: Anthropic draait AI in datacenters van klanten voor het eerst"
description: "Via AWS AI Factories draait Anthropic nu Claude in de eigen datacenters van klanten — een primeur voor elk frontier AI-lab. Met de gelijktijdige lancering van Claude Managed Agents op Bedrock begint een nieuw tijdperk voor enterprise AI-implementatie."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-03"
readTime: "8 min leestijd"
---

<h2>Frontier AI verlaat de cloud — en betreedt uw datacenter</h2>
<p>Voor het eerst draait <strong>Anthropic</strong> <strong>Claude in de eigen datacenters van klanten</strong> via <strong>AWS AI Factories</strong>. Dit is niet zomaar een API — bedrijven leveren de fysieke ruimte en stroom, terwijl AWS de hardware installeert en beheert waarop Claude on-site draait. Gecombineerd met de lancering van <strong>Claude Managed Agents</strong> op Amazon Bedrock, doet Anthropic zijn sterkste bod op enterprise-klanten die gevoelige data niet naar externe cloudservers kunnen sturen.</p>
<p>Dit markeert een fundamentele verschuiving in hoe frontier AI wordt ingezet. Tot nu toe betekende het gebruik van Claude (of elk ander frontier model) dat u uw data naar andermans servers moest sturen. Met on-premises implementatie verlaat de data nooit het gebouw van de klant.</p>

<h2>Hoe AWS AI Factories werken</h2>
<table>
  <thead>
    <tr><th>Component</th><th>Wie levert het</th></tr>
  </thead>
  <tbody>
    <tr><td>Fysieke ruimte en stroom</td><td>Klant</td></tr>
    <tr><td>AI-hardware (Trainium + Nvidia GPU's)</td><td>AWS (on-site geinstalleerd)</td></tr>
    <tr><td>Netwerkinfrastructuur</td><td>AWS (hoge snelheid, lage latentie)</td></tr>
    <tr><td>AI-diensten (Bedrock, SageMaker)</td><td>AWS (op afstand beheerd)</td></tr>
    <tr><td>Claude-modellen</td><td>Anthropic (via Bedrock)</td></tr>
    <tr><td>Operationeel beheer</td><td>AWS (dedicated omgeving)</td></tr>
  </tbody>
</table>
<p>AWS AI Factories werken als een <strong>prive AWS-regio</strong> binnen de faciliteit van de klant — dedicated, geisoleerd en exclusief voor hen beheerd. Dit adresseert het kernbezwaar dat veel gereguleerde ondernemingen ervan heeft weerhouden frontier AI te adopteren: datasoevereiniteit.</p>

<h2>Voor wie dit bedoeld is</h2>
<p>On-premises Claude richt zich op organisaties die geen frontier AI konden adopteren vanwege eisen rond dataresidentie of classificatie:</p>
<ul>
  <li><strong>Overheidsinstellingen:</strong> Defensie, inlichtingendiensten en nationale veiligheidsorganisaties die geclassificeerde informatie verwerken</li>
  <li><strong>Financiele dienstverlening:</strong> Banken en handelsfirma's onderworpen aan strikte datalokalisatieregels</li>
  <li><strong>Gezondheidszorg:</strong> Ziekenhuizen en onderzoeksinstituten die beschermde gezondheidsinformatie verwerken</li>
  <li><strong>Juridisch:</strong> Advocatenkantoren die geprivilegieerde communicatie en zaakdossiers behandelen</li>
  <li><strong>Soevereine AI-implementaties:</strong> Landen die AI-infrastructuur binnen de nationale grenzen vereisen</li>
</ul>
<p>AWS AI Factories zijn beschikbaar in vier Amerikaanse regio's — Commercial, Top Secret, Secret en GovCloud — waardoor Claude toegankelijk wordt voor zelfs de meest veiligheidsbewuste overheidsklanten.</p>

<h2>Claude Managed Agents op Bedrock</h2>
<p>Naast de on-premises implementatie lanceerde Anthropic <strong>Claude Managed Agents</strong> in preview op Amazon Bedrock. Dit zijn persistente AI-agenten die kunnen:</p>
<ul>
  <li>Meerstaps-workflows autonoom uitvoeren</li>
  <li>Opereren binnen de beveiligingsgrens van de AWS-omgeving van de klant</li>
  <li>Worden beheerd door <strong>Bedrock AgentCore</strong>-beleid met de open-source Cedar-taal</li>
  <li>Verbinding maken met enterprise-databronnen zonder informatie extern bloot te stellen</li>
</ul>
<p>Deze combinatie — on-premises hardware die Claude-modellen draait met beheerde agentmogelijkheden — vertegenwoordigt het meest complete enterprise AI-aanbod van enig frontier lab.</p>

<h2>Het concurrentielandschap</h2>
<p>Anthropic's on-premises stap positioneert het tegenover concurrenten die enterprise-AI op een andere manier hebben benaderd:</p>
<ul>
  <li><strong>OpenAI + Microsoft Azure:</strong> Azure OpenAI Service biedt API-toegang vergelijkbaar met Claude, maar draait doorgaans in de Azure-cloud, niet on-premises. Azure AI-diensten kunnen draaien in Azure Stack (on-prem), maar OpenAI's krachtigste modellen zijn daar nog niet beschikbaar</li>
  <li><strong>Google + Vertex AI:</strong> Claude is beschikbaar op Vertex, maar Googles on-premises verhaal draait om Google Distributed Cloud, voornamelijk voor Gemini-modellen</li>
  <li><strong>Amazon Ergo (open weights):</strong> <a href="/nl/blog/amazon-ergo-1-trillion-parameter-open-weight-model-2026">Amazons Ergo-model met 1,1T parameters</a> heeft open gewichten, zodat bedrijven het overal kunnen draaien — maar het ruilt Claudes merk- en veiligheidsreputatie in voor openheid en kosten</li>
  <li><strong>Open-source alternatieven:</strong> Meta's Llama, DeepSeek en Qwen kunnen zelf gehost worden, maar missen de beheerde enterprise-ondersteuning en veiligheidsgaranties van Anthropic's aanbod</li>
</ul>
<p>Claude blijft het <strong>enige frontier AI-model dat beschikbaar is op alle drie grote cloudplatforms</strong> — AWS (Bedrock), Google Cloud (Vertex AI) en Microsoft Azure (Foundry) — plus nu on-premises via AI Factories.</p>

<h2>De omvang van de vraag</h2>
<p>Anthropic maakte bekend dat <strong>meer dan 100.000 klanten</strong> nu Claude draaien op Amazon Bedrock, waarbij de enterprise- en ontwikkelaarsvraag in 2026 sterk versnelde. Het bedrijf heeft zich ook gecommitteerd aan het draaien van zijn modellen op <strong>AWS Trainium</strong>-chips, met bijna 1 GW aan Trainium2- en Trainium3-capaciteit die eind 2026 online komt.</p>
<p>Amazon-CEO <strong>Andy Jassy</strong> merkte op: "Onze op maat gemaakte AI-silicium biedt hoge prestaties tegen aanzienlijk lagere kosten voor klanten, en daarom is er zoveel vraag naar."</p>

<h2>Wat dit betekent voor enterprise AI-adoptie</h2>
<p>On-premises frontier AI neemt het laatste grote bezwaar voor gereguleerde ondernemingen weg:</p>
<ul>
  <li><strong>Datasoevereiniteit opgelost:</strong> Gevoelige data blijft in de faciliteit van de klant — geen cloudtransmissie vereist</li>
  <li><strong>Compliance vereenvoudigd:</strong> Voldoen aan AVG, HIPAA, ITAR en geclassificeerde data-eisen wordt eenvoudig wanneer de AI on-site draait</li>
  <li><strong>Prestaties gegarandeerd:</strong> Dedicated hardware betekent voorspelbare latentie en doorvoer zonder concurrentie met andere klanten</li>
  <li><strong>Kostenstructuur verandert:</strong> On-premises implementatie betreft kapitaaluitgaven in plaats van per-token API-prijzen — een significant verschil voor enterprise-gebruik op grote schaal</li>
</ul>

<h2>Enterprise AI-opties evalueren</h2>
<p>Bij <a href="https://aigradelab.com">AIGradeLab</a> evalueren we AI-platforms op enterprise-gereedheid, beveiliging en implementatieflexibiliteit. Onze <a href="/nl/blog/best-ai-productivity-tools-2026">AI-toolranglijsten</a> helpen organisaties het juiste AI-implementatiemodel te kiezen voor hun beveiligings- en compliance-eisen.</p>
<p>Voor teams die krachtige hulpmiddelen nodig hebben zonder enterprise-schaalverplichtingen, biedt <a href="https://toolcraftkit.com">ToolCraftKit</a> browsergebaseerde tools die werken zonder enige cloudafhankelijkheid — van tekstanalyse tot codeformattering — zonder dat data ooit de browser verlaat.</p>
<p>En voor bedrijven die AI-verrijkte producten en diensten bouwen, biedt de <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> workflows voor het lanceren van digitale producten die AI op verantwoorde en efficiente wijze benutten.</p>
