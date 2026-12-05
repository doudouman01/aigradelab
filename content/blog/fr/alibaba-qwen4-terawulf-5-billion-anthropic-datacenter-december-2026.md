---
title: "Alibaba lance Qwen4 en open source et TeraWulf prévoit un data center Anthropic à 5 milliards — La course aux infrastructures IA s'intensifie"
description: "Alibaba a lancé Qwen4-35B-A3B, un modèle IA multimodal gratuit avec un contexte d'1 million de tokens sous licence Apache 2.0. En parallèle, TeraWulf prévoit une émission obligataire de 5 milliards de dollars pour un data center dans le Kentucky loué à Anthropic pour 20 ans, avec Google comme garant du loyer."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>Deux histoires, un même thème : la course aux infrastructures IA s'accélère</h2>
<p>Le 5 décembre 2026 a apporté deux développements majeurs qui illustrent ensemble la phase actuelle de l'industrie IA — une course pour construire à la fois les <strong>modèles</strong> et l'<strong>infrastructure physique</strong> pour les faire tourner. <strong>Alibaba</strong> a publié son premier modèle Qwen4 gratuitement, défiant la domination occidentale en IA avec un modèle multimodal open source. Et <strong>TeraWulf</strong> a annoncé une <strong>émission obligataire de 5 milliards de dollars</strong> pour construire un data center loué à <strong>Anthropic</strong> pour 20 ans, avec <strong>Google</strong> comme garant du loyer.</p>
<p>Ces deux histoires signalent que l'IA entre dans sa phase d'infrastructure — où les gagnants ne seront pas seulement les entreprises avec les meilleurs algorithmes, mais celles disposant du meilleur matériel, accès à l'énergie et capacité de calcul physique.</p>

<h2>Alibaba Qwen4-35B-A3B : gratuit, multimodal, contexte d'un million de tokens</h2>
<p><strong>Alibaba</strong> a publié <strong>Qwen4-35B-A3B</strong>, le premier modèle de sa quatrième génération Qwen, disponible gratuitement sous licence <strong>Apache 2.0</strong> — ce qui signifie que n'importe qui peut le télécharger, le modifier et l'utiliser commercialement.</p>

<h3>Spécifications clés</h3>
<table>
  <thead>
    <tr><th>Spécification</th><th>Détail</th></tr>
  </thead>
  <tbody>
    <tr><td>Architecture</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>Paramètres totaux</td><td>35 milliards</td></tr>
    <tr><td>Paramètres actifs</td><td>3 milliards (par token)</td></tr>
    <tr><td>Fenêtre de contexte</td><td>~1 million de tokens</td></tr>
    <tr><td>Modalités</td><td>Texte, image et vidéo en entrée</td></tr>
    <tr><td>Licence</td><td>Apache 2.0 (entièrement ouvert)</td></tr>
    <tr><td>Performance revendiquée</td><td>Surpasse le modèle dense Qwen3.8-27B</td></tr>
  </tbody>
</table>

<h3>Pourquoi c'est important</h3>
<p>L'architecture MoE signifie que seuls <strong>3 milliards de paramètres sont actifs</strong> à un instant donné, rendant le modèle significativement plus rapide et moins coûteux à exécuter que ne le suggère son nombre total de 35 milliards de paramètres. Les premiers tests locaux rapportent des vitesses de génération bien plus rapides au prix d'une utilisation mémoire légèrement supérieure.</p>
<p>Qwen4-35B-A3B rejoint une vague croissante de puissants modèles open source défiant les concurrents fermés. Avec une <strong>fenêtre de contexte d'un million de tokens</strong>, il peut traiter des documents extrêmement longs — des livres entiers, des bases de code ou des jeux de données de recherche — en un seul prompt. Cela le place dans la même ligue que <a href="/fr/tools/gemini">Google Gemini</a> en termes de longueur de contexte et nettement devant la plupart des alternatives open source.</p>

<h3>La stratégie open source chinoise</h3>
<p>La publication d'Alibaba intervient aux côtés d'autres mouvements IA chinois cette semaine :</p>
<ul>
  <li><strong>DeepSeek</strong> a annoncé qu'il pourrait garder ses modèles les plus puissants fermés en raison de préoccupations de sécurité — un pivot surprenant pour l'entreprise connue pour son ouverture agressive</li>
  <li><strong>MiniMax</strong> a annoncé qu'il publiera prochainement les poids de son modèle <strong>M4 à 2,74 trillions de paramètres</strong></li>
  <li>Les startups IA chinoises ont <strong>suspendu leurs projets d'IPO à Hong Kong</strong> suite à des changements politiques à Shanghai</li>
</ul>
<p>Pour les développeurs évaluant les options IA open source, consultez nos notes pour <a href="/fr/tools/deepseek">DeepSeek</a> et d'autres modèles dans notre <a href="/fr/tools">répertoire d'outils IA</a>.</p>

<h2>Le data center Anthropic à 5 milliards de TeraWulf : Google garantit le loyer</h2>
<p>Dans l'une des plus grandes opérations de financement d'infrastructure IA de 2026, <strong>TeraWulf</strong> prévoit une <strong>émission d'obligations à haut rendement de 5 milliards de dollars</strong> pour financer un vaste campus de data centers à <strong>Hawesville, Kentucky</strong> — une installation qui sera louée à <strong>Anthropic</strong>, le créateur de <a href="/fr/tools/claude">Claude AI</a>.</p>

<h3>Structure de l'opération</h3>
<table>
  <thead>
    <tr><th>Détail</th><th>Montant</th></tr>
  </thead>
  <tbody>
    <tr><td>Taille de l'émission obligataire</td><td>~5 milliards $</td></tr>
    <tr><td>Banque chef de file</td><td>Morgan Stanley</td></tr>
    <tr><td>Localisation</td><td>Hawesville, Kentucky (ancien site de fonderie d'aluminium)</td></tr>
    <tr><td>Capacité du campus</td><td>401 MW</td></tr>
    <tr><td>Locataire</td><td>Anthropic</td></tr>
    <tr><td>Durée du bail</td><td>20 ans</td></tr>
    <tr><td>Revenus locatifs attendus</td><td>~19 milliards $ sur la durée du bail</td></tr>
    <tr><td>Garant du loyer</td><td>Google</td></tr>
  </tbody>
</table>

<h3>Pourquoi Google garantit le loyer d'Anthropic</h3>
<p><strong>Google</strong> a investi des milliards dans Anthropic et a accepté de garantir des portions de la dette liée au bail d'Anthropic. C'est un arrangement remarquable — l'une des plus grandes entreprises au monde co-signe effectivement le bail de l'un de ses principaux partenaires IA. Cela souligne à quel point les destins financiers des laboratoires IA et des géants technologiques sont devenus entrelacés.</p>
<p>La capacité de 401 MW ferait du campus de Hawesville l'un des <strong>plus grands data centers dédiés à l'IA aux États-Unis</strong>. Pour contexte, un data center hyperscale typique en 2026 fonctionne à 100-200 MW. L'emplacement du site sur un ancien site de fonderie d'aluminium fournit des connexions au réseau haute tension existantes — un goulot d'étranglement clé pour le développement de data centers.</p>

<h3>La stratégie de calcul d'Anthropic</h3>
<p>Cet accord s'inscrit dans la stratégie d'infrastructure plus large d'Anthropic. L'entreprise a récemment été <strong>valorisée à environ 350 milliards de dollars</strong> et construit sa capacité de calcul sous plusieurs angles :</p>
<ul>
  <li><strong>Partenariat AWS :</strong> <a href="/fr/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Déploiements Claude sur site</a> via les usines IA d'AWS</li>
  <li><strong>Campus TeraWulf :</strong> Calcul dédié dans le Kentucky avec le soutien de Google</li>
  <li><strong>Approche sécurité d'abord :</strong> Anthropic a suspendu le pré-entraînement de son prochain modèle pendant 6 semaines, même pendant que la capacité de calcul s'étend</li>
</ul>

<h2>La vue d'ensemble des infrastructures</h2>
<p>Ces deux histoires — Alibaba rendant de puissants modèles gratuits et TeraWulf construisant des installations à des milliards pour faire tourner les modèles d'Anthropic — illustrent une tension critique dans la phase actuelle de l'IA :</p>

<h3>Les modèles deviennent moins chers</h3>
<p>Les modèles open source comme Qwen4, <a href="/fr/tools/stable-diffusion">Stable Diffusion</a> et <a href="/fr/tools/flux">Flux</a> rendent les capacités IA de pointe accessibles à quiconque possède un GPU. La <strong>plateforme Rubin de Nvidia</strong> promet une réduction de 10x des coûts de tokens d'inférence. L'ère de l'IA propriétaire et coûteuse touche à sa fin.</p>

<h3>Mais l'infrastructure coûte de plus en plus cher</h3>
<p>Faire tourner des modèles frontière à grande échelle nécessite un calcul énorme. Les montants sont vertigineux : 5 milliards $ de TeraWulf pour Anthropic, le <strong>partenariat cloud de 300 milliards $</strong> d'Oracle avec OpenAI, les <strong>22 milliards $</strong> de contrats cumulés de CoreWeave, l'<strong>investissement de 60 milliards $</strong> de SoftBank. Les géants technologiques ont engagé environ <strong>645 milliards de dollars</strong> dans l'infrastructure IA rien qu'en 2026.</p>

<h2>Ce que cela signifie pour vous</h2>
<p>Si vous utilisez des outils IA — pour l'écriture, le codage, le design ou les affaires — la guerre des infrastructures vous bénéficie directement :</p>
<ul>
  <li><strong>Plus d'options gratuites :</strong> Qwen4 est sous licence Apache 2.0, rejoignant DeepSeek et d'autres pour rendre l'IA puissante gratuite</li>
  <li><strong>IA cloud plus rapide et moins chère :</strong> Plus de data centers = plus de calcul = des prix d'API plus bas au fil du temps</li>
  <li><strong>Meilleure concurrence entre outils :</strong> Alors que <a href="/fr/tools/chatgpt">ChatGPT</a>, <a href="/fr/tools/claude">Claude</a> et <a href="/fr/tools/gemini">Gemini</a> se disputent les avantages d'infrastructure, les utilisateurs obtiennent de meilleurs produits</li>
</ul>
<p>Explorez notre <a href="/fr/tools">répertoire complet d'outils IA</a> pour des avis indépendants et notés de chaque outil IA majeur. Pour des utilitaires de productivité gratuits, visitez <a href="https://toolcraftkit.com">ToolCraftKit</a>.</p>

<h2>Points clés à retenir</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong> publié sous Apache 2.0 — 35 milliards de paramètres, 3 milliards actifs, contexte d'1 million de tokens, multimodal</li>
  <li><strong>TeraWulf</strong> prévoit une émission de 5 milliards $ pour un data center Anthropic de 401 MW dans le Kentucky</li>
  <li><strong>Google</strong> garantit le bail de 20 ans d'Anthropic, qui devrait générer 19 milliards $ de loyer</li>
  <li><strong>DeepSeek</strong> pourrait garder ses futurs modèles fermés pour des raisons de sécurité — renversant sa position open source</li>
  <li>Les dépenses d'infrastructure IA ont atteint <strong>645 milliards de dollars</strong> en 2026 rien que pour les géants technologiques</li>
</ul>
