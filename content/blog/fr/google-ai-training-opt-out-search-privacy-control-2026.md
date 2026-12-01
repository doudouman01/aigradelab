---
title: "Google permet désormais de conserver son historique de recherche sans entraîner son IA — mais il y a un piège"
description: "Le nouveau contrôle de confidentialité de Google permet aux utilisateurs de refuser l'entraînement de l'IA tout en conservant leur historique de recherche. Mais l'option par défaut est l'acceptation, les données anonymisées persistent pendant 4 ans, et les paramètres sont dispersés. Voici ce qu'il faut savoir."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Google sépare enfin l'historique de recherche de l'entraînement de l'IA</h2>
<p><strong>Google</strong> déploie un nouveau contrôle de confidentialité qui permet aux utilisateurs de conserver leur historique de recherche <strong>sans que ces données soient utilisées pour entraîner des modèles d'IA</strong>. Le paramètre, appelé <strong>Search Services History</strong>, divise ce qui était auparavant un commutateur unique en contrôles séparés — un pour sauvegarder votre activité de recherche et un pour autoriser Google à l'utiliser pour l'entraînement de l'IA générative.</p>
<p>Le changement est déployé progressivement dans le monde entier au cours des prochains mois, et il représente la première fois que Google offre aux utilisateurs un moyen clair de dire « sauvegardez mon historique pour mon usage, mais n'entraînez pas votre IA dessus ».</p>

<h2>Ce qui a changé et pourquoi</h2>
<p>Auparavant, le paramètre Activité sur le Web et les applications de Google contrôlait tout — votre historique de recherche, les recommandations personnalisées et l'entraînement de l'IA dans un seul commutateur. La nouvelle configuration divise cela en contrôles distincts :</p>
<table>
  <thead>
    <tr><th>Paramètre</th><th>Ce qu'il contrôle</th><th>Par défaut</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Si Google sauvegarde votre activité de recherche</td><td>ACTIVÉ</td></tr>
    <tr><td>Enregistrer les médias</td><td>Si Google sauvegarde les images, fichiers audio et vidéos téléchargés</td><td>ACTIVÉ</td></tr>
    <tr><td>Entraînement IA</td><td>Si les données sauvegardées entraînent les modèles d'IA générative</td><td>ACTIVÉ (désactivation requise)</td></tr>
    <tr><td>Recommandations personnalisées</td><td>Si vos données personnalisent les suggestions</td><td>ACTIVÉ</td></tr>
  </tbody>
</table>

<h2>Les pièges à connaître</h2>
<p>Bien que ces nouveaux contrôles soient bienvenus, ils comportent des réserves importantes :</p>

<h3>1. L'entraînement de l'IA est activé par défaut</h3>
<p>Google n'a pas basculé les utilisateurs vers un paramètre par défaut protecteur de la vie privée. À moins que vous ne modifiiez activement les paramètres, vos données de recherche — y compris les images téléchargées via Google Lens, les requêtes vocales et les fichiers — <strong>sont utilisées pour entraîner des modèles d'IA</strong>. Cela s'applique à Search, Lens, Maps, Translate, Shopping, Flights, Hotels et Gemini Live.</p>

<h3>2. Les données anonymisées persistent jusqu'à 4 ans</h3>
<p>Même après avoir supprimé votre historique, une <strong>version anonymisée peut persister dans les systèmes d'entraînement IA de Google pendant quatre ans maximum</strong>. La suppression dissocie immédiatement les données de votre compte, mais la copie anonyme a déjà été utilisée. C'est un détail crucial que la plupart des utilisateurs ne découvriront pas sans fouiller dans la documentation de Google.</p>

<h3>3. Les paramètres sont dispersés</h3>
<p>Les contrôles de confidentialité de Google sont répartis sur plusieurs emplacements. Si vous aviez auparavant désactivé l'Activité sur le Web et les applications en pensant que cela couvrait tout, <strong>le nouveau paramètre Search Services History signifie que ce n'est plus le cas</strong>. Vous devez vérifier et ajuster les deux paramètres séparément — une conception que les défenseurs de la vie privée ont critiquée comme inutilement confuse.</p>

<h3>4. La portée va bien au-delà de la recherche</h3>
<p>Search Services History couvre bien plus que les recherches textuelles :</p>
<ul>
  <li><strong>Photos Google Lens</strong> — Chaque image que vous photographiez pour une recherche visuelle peut être sauvegardée</li>
  <li><strong>Recherches vocales</strong> — Les enregistrements audio via Google Assistant</li>
  <li><strong>Saisies Google Translate</strong> — Le texte et la voix que vous soumettez pour traduction</li>
  <li><strong>Requêtes Maps</strong> — Les recherches de lieux et les demandes d'itinéraires</li>
  <li><strong>Interactions Gemini Live</strong> — Les conversations avec l'assistant IA de Google</li>
</ul>
<p>Comme l'indique la propre documentation de Google : « vos médias sauvegardés sont également utilisés pour développer et améliorer les services et technologies Google, y compris les modèles d'IA et les mesures de sécurité ».</p>

<h2>Comment refuser dès maintenant</h2>
<ol>
  <li>Accédez à <strong>Mon activité Google</strong> (myactivity.google.com) en étant connecté</li>
  <li>Cherchez <strong>Search Services History</strong> (si vous ne le voyez pas encore, le déploiement n'a pas encore atteint votre compte — vérifiez l'Activité sur le Web et les applications à la place)</li>
  <li>Décochez <strong>Enregistrer les médias</strong> pour empêcher les images, fichiers audio et vidéos d'être sauvegardés pour l'entraînement de l'IA</li>
  <li>Optionnellement, désactivez entièrement <strong>Search Services History</strong> pour empêcher toute activité de recherche d'entraîner l'IA</li>
  <li>Vérifiez votre historique existant et supprimez tout ce que vous ne souhaitez pas conserver</li>
</ol>
<p>Remarque : Désactiver Enregistrer les médias bloque l'entraînement de l'IA sur les futurs médias tout en conservant votre historique de recherche textuelle. Pour une confidentialité maximale, désactivez entièrement Search Services History.</p>

<h2>Comment Google se compare à ses concurrents</h2>
<ul>
  <li><strong>Google :</strong> L'entraînement IA est opt-out (activé par défaut). De nouveaux contrôles séparent l'historique de l'entraînement</li>
  <li><strong>OpenAI (ChatGPT) :</strong> Le partage de données est activé par défaut pour les comptes grand public, avec possibilité de désactivation</li>
  <li><strong>Anthropic (Claude) :</strong> Utilise un modèle opt-in — Claude n'utilise pas les données de conversation pour l'entraînement de l'IA sauf autorisation explicite des utilisateurs</li>
  <li><strong>Apple :</strong> Traitement sur l'appareil pour de nombreuses fonctionnalités d'IA ; les accords avec les éditeurs pour Siri AI utilisent un modèle de licence à l'usage plutôt que le scraping</li>
</ul>
<p>L'approche de Google est meilleure que l'absence totale de contrôles, mais son paramètre opt-out par défaut et la rétention anonymisée de 4 ans la placent derrière le modèle opt-in d'Anthropic et l'approche sur l'appareil d'Apple.</p>

<h2>Le tableau d'ensemble de la confidentialité</h2>
<p>Les nouveaux paramètres de Google arrivent dans un contexte d'attention mondiale croissante envers les pratiques de données d'entraînement de l'IA :</p>
<ul>
  <li><strong>L'Australie</strong> vient d'annoncer des normes obligatoires en matière d'IA, en partie déclenchées par des accès non autorisés de l'IA à des systèmes gouvernementaux</li>
  <li><strong>L'AI Act européen</strong> poursuit sa mise en œuvre progressive, avec des exigences de gouvernance des données en expansion</li>
  <li><strong>Apple</strong> signe des accords de paiement à l'usage avec les éditeurs plutôt que d'entraîner son IA sur leur contenu sans compensation</li>
</ul>
<p>Pour les utilisateurs, la tendance est claire : vérifiez vos paramètres d'entraînement IA sur chaque plateforme que vous utilisez, car les paramètres par défaut favorisent rarement votre vie privée.</p>

<h2>Protéger vos données à l'ère de l'IA</h2>
<p>Chez <a href="https://aigradelab.com">AIGradeLab</a>, nous évaluons les outils d'IA sur leurs pratiques de confidentialité autant que sur leurs performances. Notre <a href="/fr/blog/best-ai-productivity-tools-2026">classement des outils d'IA</a> met en avant les plateformes qui gèrent les données utilisateur de la manière la plus responsable.</p>
<p>Pour les utilisateurs qui veulent des outils puissants sans soucis de confidentialité, <a href="https://toolcraftkit.com">ToolCraftKit</a> propose des utilitaires en ligne qui traitent tout côté client — vos données ne quittent jamais votre appareil et rien n'est envoyé à des serveurs d'entraînement d'IA.</p>
<p>Et pour les créateurs de contenu qui veulent contrôler la façon dont leur travail interagit avec l'IA, l'<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> inclut des guides sur la gestion des droits numériques et les stratégies de protection du contenu.</p>
