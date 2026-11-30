---
title: "China Telecom's Xing4.1: het eerste grote AI-model volledig getraind op Huawei-chips"
description: "China Telecom bracht Xing4.1 Preview uit, een model met 285 miljard parameters getraind op 8.192 Huawei Ascend 910C NPU's — het bewijs dat China frontier-AI kan bouwen zonder Nvidia. Dit zijn de gevolgen voor de wereldwijde chipoorlog."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-11-30"
readTime: "9 min read"
---

<h2>China bewijst dat het frontier-AI kan bouwen zonder Nvidia</h2>
<p>De Xing-divisie van China Telecom heeft <strong>Xing4.1 Preview</strong> uitgebracht, een model met <strong>285 miljard totale parameters</strong> (17 miljard actief per token) en een native contextvenster van <strong>één miljoen tokens</strong>. Wat deze release historisch maakt is niet de architectuur — het is de hardware: het volledige model is getraind op <strong>8.192 Huawei Ascend 910C NPU's</strong> met het MindSpore-framework, zonder enige Nvidia GPU.</p>
<p>Dit is het eerste model op deze schaal dat van begin tot eind is getraind op een volledig Chinese chipstack, en het vertegenwoordigt een belangrijke mijlpaal in Pekings streven naar <strong>AI-zelfvoorzienendheid</strong> te midden van de aangescherpte Amerikaanse exportcontroles.</p>

<h2>De technische specificaties</h2>
<table>
  <thead>
    <tr><th>Specificatie</th><th>Xing4.1 Preview (Flagship)</th><th>Xing4.0-29B-A4B (Open)</th></tr>
  </thead>
  <tbody>
    <tr><td>Totaal parameters</td><td>285 miljard</td><td>29 miljard</td></tr>
    <tr><td>Actieve parameters per token</td><td>17 miljard</td><td>4 miljard</td></tr>
    <tr><td>Contextvenster</td><td>1 miljoen tokens</td><td>256K–1M tokens</td></tr>
    <tr><td>Architectuur</td><td>Mixture-of-Experts (MoE)</td><td>MoE</td></tr>
    <tr><td>Trainingshardware</td><td>Huawei Ascend 910C NPU's</td><td>Huawei Ascend 910C NPU's</td></tr>
    <tr><td>Framework</td><td>MindSpore/MindFormers</td><td>MindSpore/MindFormers</td></tr>
    <tr><td>Licentie</td><td>Niet bekendgemaakt</td><td>Apache 2.0</td></tr>
  </tbody>
</table>

<h2>Waarom dit ertoe doet: het doorbreken van de Nvidia-afhankelijkheid</h2>
<p>In 2024–2025 ging de AI-industrie ervan uit dat Huawei's Ascend-chips geschikt waren voor <strong>inferentie</strong> (het draaien van getrainde modellen) maar nog niet bewezen waren voor <strong>training op frontiereschaal</strong>. Xing4.1 maakt die aanname onhoudbaar.</p>

<h3>De strategische context</h3>
<p>De VS heeft steeds striktere beperkingen opgelegd aan de export van AI-chips naar China, met name gericht op Nvidia's krachtigste GPU's zoals de H100 en A100. Het doel was om China's AI-vooruitgang te vertragen door toegang tot de benodigde trainingshardware te beperken.</p>
<p>De prestatie van China Telecom suggereert dat deze strategie een beperkte houdbaarheid heeft. Belangrijkste implicaties:</p>
<ul>
  <li><strong>Proof of concept op schaal:</strong> Een model met 285 miljard parameters trainen op 8.192 chips is geen laboratoriumexperiment — het is productierijpe infrastructuur</li>
  <li><strong>Open-weight release:</strong> De 29B-A4B-variant is beschikbaar op GitHub en Hugging Face onder Apache 2.0, wat betekent dat iedereen het commercieel kan gebruiken</li>
  <li><strong>Kostenstructuur:</strong> Huawei's Ascend NPU's zijn naar verluidt goedkoper dan Nvidia GPU's, wat Chinese AI-bedrijven mogelijk een kostenvoordeel geeft naarmate het ecosysteem rijpt</li>
  <li><strong>Replicatiepad:</strong> Andere Chinese bedrijven — waaronder Zhipu AI en de Tsinghua-universiteit — zijn al begonnen met het trainen van modellen op binnenlandse chips</li>
</ul>

<h2>Prestaties: het agent-first ontwerp</h2>
<p>Het open-weight model Xing4.0-29B-A4B is specifiek ontworpen voor <strong>agentische workloads</strong> — autonome AI-taken zoals coderen, bestandsbeheer en meerstapsworkflows. Het ondersteunt:</p>
<ul>
  <li><strong>Native 256K context</strong> (uitbreidbaar naar 512K) met Multi-head Latent Attention</li>
  <li><strong>DeepSeek Sparse Attention</strong> voor efficiënte verwerking van zeer lange inputs</li>
  <li><strong>DSpark speculative decoding</strong> voor snellere inferentie</li>
  <li><strong>Single-GPU werking</strong> met slechts 4 miljard actieve parameters per token</li>
</ul>
<p>China Telecom heeft het model al in productie ingezet voor klantenservice binnen hun nationale telecomnetwerk — een validatie die verder gaat dan benchmarks met grootschalig gebruik in de praktijk.</p>

<h2>De wereldwijde chipoorlog verhit</h2>
<p>Deze release valt in dezelfde week dat <strong>Jensen Huang</strong> zich voorbereidt op een getuigenis voor het Congres over vermoedelijke banden met een Chinese spion — een getuigenis die naar verwachting de vaart achter nog striktere Amerikaanse exportcontroles zal versterken. De ironie is treffend: strengere controles hebben mogelijk juist de ontwikkeling van een onafhankelijke Chinese AI-chipstack versneld in plaats van voorkomen.</p>
<p>De Xing4.1-release komt ook weken nadat de <strong>Bank of England</strong> waarschuwde dat met schulden gefinancierde AI-investeringen tegen 2030 $4,1 biljoen kunnen bereiken, terwijl de waarderingen van hyperscalers "opgerekt" lijken. Als Chinese alternatieven de wereldwijde afhankelijkheid van Nvidia-hardware verminderen, kunnen de economische rimpeleffecten aanzienlijk zijn.</p>

<h2>Wat dit betekent voor gebruikers van AI-tools</h2>
<p>Voor iedereen die AI-tools gebruikt of bouwt, is de opkomst van concurrerende niet-Nvidia AI-infrastructuur van belang:</p>
<ul>
  <li><strong>Meer concurrentie = lagere kosten:</strong> Naarmate alternatieve chipecosystemen rijpen, zouden de kosten voor AI-inferentie en -training moeten dalen, wat toolaanbieders en eindgebruikers ten goede komt</li>
  <li><strong>Hardwarediversificatie:</strong> AI-platforms die meerdere chiparchitecturen ondersteunen worden aantrekkelijker — zoek naar tools die zowel op Nvidia als op alternatieve hardware draaien</li>
  <li><strong>Open-weight modellen groeien:</strong> China's open-source strategie (Apache 2.0) betekent meer gratis, commercieel bruikbare modellen voor bouwers wereldwijd</li>
</ul>
<p>Op <a href="https://aigradelab.com">AIGradeLab</a> volgen we hoe deze hardwareverschuivingen de AI-tools beïnvloeden die je daadwerkelijk gebruikt. Bekijk onze <a href="/nl/blog/best-ai-productivity-tools-2026">gids voor AI-productiviteitstools</a> voor platforms die geoptimaliseerd zijn voor kostenefficiëntie, ongeacht de onderliggende hardware.</p>
<p>Voor ontwikkelaars die open-weight modellen verkennen voor hun projecten, biedt <a href="https://toolcraftkit.com">ToolCraftKit</a> hulpmiddelen — van tekstverwerkers tot code-formatters — die met elke modelbackend werken. En als je een AI-gedreven bedrijf opbouwt, biedt de <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> workflows voor het lanceren van digitale producten met een mager budget.</p>
