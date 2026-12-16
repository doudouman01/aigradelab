---
title: "Les modèles de décision sont là : Google et Nvidia lancent une nouvelle catégorie d'IA"
description: "Gemini Decision 2 et Nemotron 3.5 Decision inaugurent un type d'IA conçu pour des jugements rapides dans les workflows d'agents."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-16"
lastTested: "2026-12-16"
readTime: "5 min de lecture"
---

<h2>Un nouveau type de modèle IA vient de sortir — deux fois</h2>

<p>Le 16 décembre 2026, Google et Nvidia ont chacun lancé ce qui pourrait être la nouvelle catégorie de modèle IA la plus importante de l'année : les modèles de décision. Contrairement aux grands modèles de langage que nous connaissons — ChatGPT, Claude, Gemini — ces modèles ne sont pas conçus pour rédiger des textes, générer des images ou tenir des conversations. Ils sont conçus pour prendre des décisions structurées, rapidement.</p>

<p>Google a lancé Gemini Decision 2. Nvidia a lancé Nemotron 3.5 Decision. Ensemble, ils indiquent que l'industrie de l'IA construit une nouvelle couche d'infrastructure spécifiquement destinée aux agents autonomes.</p>

<h2>Google Gemini Decision 2 : vitesse et échelle</h2>

<p>Gemini Decision 2 est un modèle multimodal qui accepte du texte, des images, de l'audio, de la vidéo et des PDF. Mais au lieu de générer une réponse conventionnelle, il produit des probabilités pour des questions structurées — oui/non, choix multiple ou évaluations basées sur des grilles.</p>

<p>Les chiffres clés sont impressionnants. Il peut répondre à 1 000 questions sur une entrée partagée en un seul passage. La latence se situe entre 120 et 170 millisecondes. Il supporte une fenêtre de contexte de 256 000 tokens. Et il ne coûte que 0,10 $ par million de tokens en entrée, sans frais de tokens en sortie.</p>

<p>Ce tarif est transformateur. À un dixième de centime par million de tokens, les modèles de décision deviennent assez bon marché pour être utilisés à chaque étape d'un workflow d'agent. Besoin de vérifier si une requête utilisateur est sûre ? De la router vers le bon modèle spécialiste ? De classifier une image avant de la traiter ? Un modèle de décision gère tout cela pour pratiquement rien.</p>

<p>Gemini Decision 2 est disponible via Google AI Studio et en aperçu public via l'API Decisions.</p>

<h2>Nvidia Nemotron 3.5 Decision : l'alternative open-weight</h2>

<p>Nvidia a adopté une approche différente avec Nemotron 3.5 Decision. Il s'agit d'un modèle open-weight de 8 milliards de paramètres, conçu pour être téléchargé, personnalisé et déployé sur site ou sur n'importe quel cloud majeur.</p>

<p>Le modèle est destiné aux mêmes cas d'usage — vérifier si une action est sûre, sélectionner le bon outil ou escalader les cas incertains vers un modèle plus grand ou un humain. Mais comme il est open-weight, les organisations peuvent l'affiner sur leurs propres données et l'exécuter localement sans envoyer d'informations sensibles à une API externe.</p>

<p>Les premiers adopteurs incluent notamment CrowdStrike, DocuSign, SAP, ServiceNow et Writer — un mélange de cybersécurité, de logiciels d'entreprise et d'entreprises de contenu. Le modèle est optimisé pour le matériel Nvidia mais fonctionne également sur d'autres plateformes.</p>

<h2>Pourquoi les modèles de décision comptent</h2>

<p>L'essor des modèles de décision reflète un changement fondamental dans l'architecture des systèmes d'IA. La génération actuelle d'agents IA s'appuie généralement sur de grands modèles de langage pour chaque étape — le routage, la classification, les vérifications de sécurité et la génération de contenu passent tous par le même modèle coûteux.</p>

<p>Les modèles de décision séparent la « réflexion » du « jugement ». Un modèle de décision rapide et bon marché gère le routage, la classification et les contrôles de sécurité. Le modèle génératif coûteux n'est appelé que lorsqu'il est réellement nécessaire — pour écrire, analyser ou créer.</p>

<p>Cette architecture rend les agents considérablement plus rapides et moins chers à exécuter. Quand une décision coûte 0,10 $ par million de tokens et prend 150 millisecondes, on peut se permettre d'ajouter des points de contrôle à chaque étape d'un workflow complexe sans exploser le budget ni ralentir les opérations.</p>

<h2>Ce qu'il faut surveiller</h2>

<p>Le lancement simultané par deux acteurs majeurs suggère que les modèles de décision ne sont pas une expérience — ils deviennent une infrastructure standard. Voici ce qu'il faut garder à l'œil :</p>

<p><strong>Les coûts des agents vont baisser.</strong> Les modèles de décision éliminent le principal facteur de coût des systèmes d'agents : les appels inutiles aux modèles frontière. Attendez-vous à ce que les prix des agents-as-a-service diminuent significativement dans les prochains mois.</p>

<p><strong>La concurrence open-weight s'intensifie.</strong> La décision de Nvidia de publier Nemotron 3.5 en open-weight met la pression sur Google et les autres fournisseurs pour proposer des alternatives comparables. Cela profite aux développeurs et entreprises qui veulent plus de contrôle sur leur stack IA.</p>

<p><strong>La sécurité devient plus abordable.</strong> L'un des plus grands obstacles au déploiement d'agents IA en entreprise a été le coût et la latence des contrôles de sécurité. Les modèles de décision rendent économiquement viable l'exécution de multiples évaluations de sécurité pour chaque action d'agent.</p>

<h2>Et en France ?</h2>

<p>En France, les entreprises se préparent aux modèles de décision dans un contexte d'accélération de l'IA. Lors du salon Adopt AI au Grand Palais en décembre, Emmanuel Macron a réclamé le fonds de compétitivité le plus puissant pour l'IA en Europe, soulignant l'ambition française en matière d'infrastructure d'intelligence artificielle.</p>

<p>Pendant ce temps, Mistral AI, le champion français de l'IA, vise le milliard de dollars de revenus dès 2026, une ambition financière sans précédent en Europe. L'arrivée de modèles de décision bon marché pourrait être un levier majeur pour les entreprises françaises qui cherchent à déployer des agents IA à grande échelle tout en maîtrisant leurs coûts.</p>

<p>Ces développements s'inscrivent dans un contexte où les visites humaines des pages francophones de Wikipédia ont chuté de plus de 26 % entre janvier et novembre 2026, signe que l'IA transforme déjà profondément la consommation d'information en France.</p>

<p>Si vous construisez ou évaluez des plateformes d'agents IA, comprendre les modèles de décision est désormais essentiel. Pour en savoir plus sur la comparaison des outils IA leaders, consultez notre <a href="/fr/blog/chatgpt-vs-claude-vs-gemini-2026">comparatif ChatGPT vs Claude vs Gemini</a> et notre guide des <a href="/fr/blog/best-ai-tools-for-developers-2026">meilleurs outils IA pour développeurs</a>.</p>
