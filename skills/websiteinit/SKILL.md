---
name: "websiteinit"
description: "Initialise un projet de site web : questionnaire QCM sur la vision produit et l'identité visuelle, config graphify et impeccable, checklist de lancement, modes caveman et ponytail."
---

# websiteinit

Prépare un projet de site web de A à Z avant d'écrire du code : vision produit, identité visuelle, outillage (graphify, impeccable), checklist de lancement et modes de travail (caveman, ponytail).

Suivre les étapes dans l'ordre. Ne pas en sauter.

## Étape 0 : état du projet

1. Regarder le dossier courant : projet vide, projet existant avec du code, dépôt git ou non.
2. Vérifier si `PRODUCT.md`, `DESIGN.md`, `graphify-out/graph.json`, `LAUNCH_CHECKLIST.md` et `CLAUDE.md` existent déjà. Si oui, les lire et ne reposer que les questions dont la réponse manque ou semble obsolète.
3. Annoncer en une phrase ce qui va se passer : questionnaire, puis config, puis checklist.

## Étape 1 : activer les modes de travail

1. Invoquer le skill `ponytail` (niveau full) avec le Skill tool : il reste actif pour tout le code écrit pendant et après l'init.
2. Invoquer le skill `caveman` avec le Skill tool : réponses courtes pour le reste de la session.

Exception : les questions du QCM et le récapitulatif de l'étape 3 restent rédigés en phrases complètes et claires, caveman ne s'applique pas à eux.

## Étape 2 : questionnaire QCM

Poser les questions avec l'outil AskUserQuestion, par séries de 4 questions maximum, 2 à 4 options par question (l'utilisateur peut toujours répondre "Autre"). Utiliser `multiSelect: true` quand plusieurs réponses ont du sens. Mettre en premier l'option recommandée quand il y en a une, avec "(Recommandé)" dans le libellé.

Adapter les options aux réponses précédentes. Sauter une question si la réponse est déjà connue. Ajouter des questions de suivi quand une réponse ouvre un sujet (par exemple e-commerce : paiement, livraison, gestion du stock).

### Série 1 : nature du projet
- Type de site : vitrine, e-commerce, SaaS / app, portfolio, blog / média, refonte d'un site existant
- Objectif principal : générer des contacts, vendre, inscrire des utilisateurs, informer, montrer un travail
- Action principale attendue du visiteur (CTA) : appeler / prendre RDV, acheter, s'inscrire, remplir un formulaire
- Projet perso, client, ou entreprise

### Série 2 : cible et positionnement
- Public cible : particuliers, professionnels, local (quartier / ville), international
- Tranche d'âge et niveau d'aisance avec le numérique
- Positionnement : premium, accessible / bon prix, expert / technique, chaleureux / proche
- Différence principale face aux concurrents

### Série 3 : contenu et fonctionnalités
- Pages nécessaires (multiSelect) : accueil, à propos, services / produits, tarifs, blog, contact, FAQ, mentions légales
- Fonctionnalités (multiSelect) : formulaire de contact, prise de RDV, paiement, espace client, interface admin, newsletter, recherche, multilingue
- Langues du site
- Qui fournit les textes et les photos : déjà prêts, à écrire, à générer / banque d'images

### Série 4 : technique
- Stack : Next.js + Supabase + Vercel (Recommandé pour les sites avec données ou admin), site statique, autre
- Priorité SEO : critique, importante, secondaire
- Analytics : Plausible / Umami, Google Analytics, aucun
- Nom de domaine : déjà acheté, à acheter, pas encore décidé

### Série 5 : ambiance visuelle
- Ambiance générale : minimaliste, éditoriale, chaleureuse, technique / tech, luxe, ludique
- Mode : clair, sombre, les deux
- Densité : aérée, équilibrée, dense en information
- Références de style : une marque ou un site à prendre comme modèle (proposer d'utiliser le skill awesome-design-md si l'utilisateur cite une marque)

### Série 6 : couleurs et typographie
- Identité existante : logo et couleurs imposés, logo seul, rien
- Palette : neutre + un accent, couleurs vives, tons naturels / terreux, monochrome
- Typographie des titres : serif, sans-serif géométrique, sans-serif neutre, display / caractère fort
- Contraste et accessibilité : WCAG AA (Recommandé), AAA, pas de contrainte particulière

### Série 7 : formes, images, mouvement
- Formes : angles droits, légèrement arrondis, très arrondis
- Imagerie : photos réelles, illustrations, formes abstraites / 3D, peu d'images
- Icônes : trait fin, pleines, aucune
- Animations : aucune, discrètes (transitions), marquées (scroll, effets)

### Série 8 : ton et contraintes
- Ton des textes : formel, professionnel accessible, familier, technique
- Tutoiement ou vouvoiement
- Délai de mise en ligne
- Ce qu'il faut absolument éviter (couleurs, styles, clichés du secteur)

## Étape 3 : cohérence et récapitulatif

1. Vérifier la cohérence des réponses. Exemples d'incohérences à relever : positionnement premium avec couleurs vives et ton familier, cible âgée avec densité forte et petite typo, SEO critique avec une SPA sans rendu serveur, mode sombre seul pour un site d'information grand public.
2. Pour chaque incohérence, poser une question QCM de résolution avec les options possibles. Ne rien trancher à la place de l'utilisateur.
3. Présenter un récapitulatif court : vision produit en 3 à 5 lignes, identité visuelle en 5 à 8 lignes. Demander validation avant de passer à la suite.

## Étape 4 : configurer impeccable

1. Lancer la commande `context` du skill impeccable (voir son SKILL.md pour le chemin du script).
2. Lancer `impeccable init` en lui fournissant les réponses du questionnaire comme contexte, pour écrire `PRODUCT.md` sans reposer les questions déjà traitées. Ne poser que ce que init demande en plus.
3. Pour `DESIGN.md` :
   - projet existant avec du code : lancer `impeccable document`, puis l'ajuster aux décisions du questionnaire si l'utilisateur a choisi un redesign
   - projet vide : rédiger `DESIGN.md` à partir des réponses des séries 5 à 8 (palette avec valeurs hex, typos, rayons, espacements, règles d'imagerie et de mouvement, ton)
4. Activer le hook de détection : `/impeccable hooks on`.

## Étape 5 : configurer graphify

1. Si le projet contient déjà du code : lancer `/graphify .` pour construire le graphe.
2. Si le projet est vide : ne pas construire le graphe maintenant, noter dans `CLAUDE.md` qu'il faut lancer `/graphify .` après le premier scaffold.
3. Si le dossier n'est pas un dépôt git, demander avant de lancer `git init`.
4. Installer le hook post-commit de graphify pour que le graphe se reconstruise à chaque commit (voir references/hooks.md du skill graphify).
5. Ajouter l'intégration graphify au `CLAUDE.md` du projet, pour que les questions sur le code passent par le graphe.

## Étape 6 : checklist de lancement

Invoquer le skill `website-launch-checklist` avec le Skill tool, en mode planification : le site n'existe pas encore, donc ne rien auditer ni corriger. Produire `LAUNCH_CHECKLIST.md` avec les 20 points non cochés, adaptés aux réponses (par exemple : pas de point paiement si pas de paiement, point RGPD renforcé si formulaire ou analytics).

## Étape 7 : CLAUDE.md du projet

Créer ou compléter `CLAUDE.md` avec :
- un lien vers `PRODUCT.md`, `DESIGN.md` et `LAUNCH_CHECKLIST.md`
- la stack choisie
- les modes de travail : ponytail pour le code, caveman pour les réponses
- les commandes à utiliser : `/impeccable critique` et `/impeccable polish` en fin de feature, `/impeccable audit` et `website-launch-checklist` avant la mise en ligne, `/graphify . --update` si des docs changent

## Étape 8 : fin

Résumer en quelques lignes : fichiers créés, hooks installés, prochaine étape concrète (en général : scaffold du projet, puis première page avec impeccable).