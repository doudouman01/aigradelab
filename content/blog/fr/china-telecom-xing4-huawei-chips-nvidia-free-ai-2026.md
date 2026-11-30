---
title: "Xing4.1 de China Telecom : le premier grand modele d'IA entraine exclusivement sur des puces Huawei"
description: "China Telecom a lance Xing4.1 Preview, un modele de 285 milliards de parametres entraine sur 8 192 NPU Huawei Ascend 910C — prouvant que la Chine peut developper une IA de pointe sans Nvidia. Ce que cela signifie pour la guerre mondiale des puces."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-11-30"
readTime: "9 min read"
---

<h2>La Chine vient de prouver qu'elle peut developper une IA de pointe sans Nvidia</h2>
<p>L'unite Xing de China Telecom a lance <strong>Xing4.1 Preview</strong>, un modele totalisant <strong>285 milliards de parametres</strong> (17 milliards actifs par token) et une fenetre de contexte native d'<strong>un million de tokens</strong>. Ce qui rend cette sortie historique, ce n'est pas l'architecture — c'est le materiel : le modele entier a ete entraine sur <strong>8 192 NPU Huawei Ascend 910C</strong> avec le framework MindSpore, sans aucun GPU Nvidia implique.</p>
<p>C'est le premier modele de cette envergure a etre entraine de bout en bout sur une pile de puces entierement chinoise, et il represente une etape majeure dans la quete de <strong>l'autosuffisance en IA</strong> menee par Pekin face au durcissement des controles americains a l'exportation.</p>

<h2>Les specifications techniques</h2>
<table>
  <thead>
    <tr><th>Specification</th><th>Xing4.1 Preview (Flagship)</th><th>Xing4.0-29B-A4B (Open)</th></tr>
  </thead>
  <tbody>
    <tr><td>Parametres totaux</td><td>285 milliards</td><td>29 milliards</td></tr>
    <tr><td>Parametres actifs par token</td><td>17 milliards</td><td>4 milliards</td></tr>
    <tr><td>Fenetre de contexte</td><td>1 million de tokens</td><td>256K–1M tokens</td></tr>
    <tr><td>Architecture</td><td>Mixture-of-Experts (MoE)</td><td>MoE</td></tr>
    <tr><td>Materiel d'entrainement</td><td>NPU Huawei Ascend 910C</td><td>NPU Huawei Ascend 910C</td></tr>
    <tr><td>Framework</td><td>MindSpore/MindFormers</td><td>MindSpore/MindFormers</td></tr>
    <tr><td>Licence</td><td>Non divulguee</td><td>Apache 2.0</td></tr>
  </tbody>
</table>

<h2>Pourquoi c'est important : briser la dependance a Nvidia</h2>
<p>Entre 2024 et 2025, le postulat dominant dans l'industrie de l'IA etait que les puces Ascend de Huawei etaient adequates pour l'<strong>inference</strong> (l'execution de modeles entraines) mais non eprouvees pour l'<strong>entrainement a l'echelle frontiere</strong>. Xing4.1 demolit cette hypothese.</p>

<h3>Le contexte strategique</h3>
<p>Les Etats-Unis ont impose des restrictions de plus en plus strictes sur les exportations de puces IA vers la Chine, ciblant specifiquement les GPU les plus puissants de Nvidia comme le H100 et l'A100. L'objectif etait de ralentir les progres de la Chine en IA en limitant l'acces au materiel necessaire a l'entrainement de grands modeles.</p>
<p>La reussite de China Telecom suggere que cette strategie a une date d'expiration. Implications cles :</p>
<ul>
  <li><strong>Preuve de concept a grande echelle :</strong> entrainer un modele de 285 milliards de parametres sur 8 192 puces n'est pas une experience de laboratoire — c'est une infrastructure de niveau production</li>
  <li><strong>Publication en poids ouverts :</strong> la variante 29B-A4B est disponible sur GitHub et Hugging Face sous licence Apache 2.0, ce qui signifie que n'importe qui peut l'utiliser commercialement</li>
  <li><strong>Structure de couts :</strong> les NPU Ascend de Huawei sont reportedly moins chers que les GPU Nvidia, offrant potentiellement un avantage de cout aux entreprises chinoises d'IA a mesure que l'ecosysteme murit</li>
  <li><strong>Voie de replication :</strong> d'autres entreprises chinoises — dont Zhipu AI et l'Universite Tsinghua — ont deja commence a entrainer des modeles sur des puces domestiques</li>
</ul>

<h2>Performances : une conception pensee pour les agents</h2>
<p>Le modele open-weight Xing4.0-29B-A4B est specifiquement concu pour les <strong>charges de travail agentiques</strong> — des taches IA autonomes comme le codage, la gestion de fichiers et les workflows multi-etapes. Il supporte :</p>
<ul>
  <li><strong>Contexte natif de 256K</strong> (extensible a 512K) utilisant Multi-head Latent Attention</li>
  <li><strong>DeepSeek Sparse Attention</strong> pour un traitement efficace des entrees tres longues</li>
  <li><strong>Decodage speculatif DSpark</strong> pour une inference plus rapide</li>
  <li><strong>Fonctionnement sur un seul GPU</strong> avec seulement 4 milliards de parametres actifs par token</li>
</ul>
<p>China Telecom l'a deja deploye en production pour le service client a travers son reseau national de telecommunications — le validant au-dela des benchmarks avec un usage reel a grande echelle.</p>

<h2>La guerre mondiale des puces s'intensifie</h2>
<p>Cette publication arrive la meme semaine ou <strong>Jensen Huang</strong> se prepare a temoigner devant le Congres sur des liens presumes avec une espionne chinoise — un temoignage qui devrait alimenter l'elan en faveur de controles a l'exportation americains encore plus stricts. L'ironie est frappante : des controles plus stricts pourraient avoir accelere plutot qu'empeche le developpement par la Chine d'une pile de puces IA independante.</p>
<p>La sortie de Xing4.1 intervient egalement quelques semaines apres que la <strong>Banque d'Angleterre</strong> a averti que les depenses d'investissement financees par la dette liees a l'IA pourraient atteindre 4 100 milliards de dollars d'ici 2030, avec des valorisations des hyperscalers paraissant « tendues ». Si les alternatives chinoises reduisent la dependance mondiale au materiel Nvidia, les effets d'entrainement economiques pourraient etre considerables.</p>

<h2>Ce que cela signifie pour les utilisateurs d'outils IA</h2>
<p>Pour quiconque utilise ou developpe des outils IA, l'emergence d'une infrastructure IA competitive hors Nvidia est importante :</p>
<ul>
  <li><strong>Plus de concurrence = couts plus bas :</strong> a mesure que les ecosystemes de puces alternatifs murissent, le cout de l'inference et de l'entrainement IA devrait diminuer, au benefice des fournisseurs d'outils et des utilisateurs finaux</li>
  <li><strong>Diversification du materiel :</strong> les plateformes IA compatibles avec plusieurs architectures de puces deviennent plus attractives — recherchez des outils fonctionnant a la fois sur Nvidia et sur du materiel alternatif</li>
  <li><strong>Les modeles open-weight se multiplient :</strong> la strategie open-source de la Chine (Apache 2.0) signifie davantage de modeles gratuits et utilisables commercialement pour les developpeurs du monde entier</li>
</ul>
<p>Chez <a href="https://aigradelab.com">AIGradeLab</a>, nous suivons l'impact de ces evolutions materielles sur les outils IA que vous utilisez reellement. Consultez notre <a href="/fr/blog/best-ai-productivity-tools-2026">guide des outils IA de productivite</a> pour les plateformes optimisees en termes de rapport cout-efficacite, quel que soit le materiel sous-jacent.</p>
<p>Pour les developpeurs explorant des modeles open-weight pour leurs projets, <a href="https://toolcraftkit.com">ToolCraftKit</a> fournit des outils utilitaires — des processeurs de texte aux formateurs de code — qui fonctionnent avec n'importe quel backend de modele. Et si vous construisez une entreprise basee sur l'IA, l'<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> offre des workflows pour lancer des produits numeriques avec un budget serre.</p>
