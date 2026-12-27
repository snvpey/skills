---
name: "refonte-site-commerce"
description: "Refonte moderne du front d'un site de commerce local en gardant toutes ses fonctionnalités, ses logos et sa palette, avec ajout d'une interface admin. Utiliser avec l'URL du site."
---

# Refonte de site de commerce local

Entrée attendue : l'URL du site actuel. Si l'utilisateur ne la donne pas, demande-la. Déduis le nom du commerce et son secteur depuis le site ; si c'est ambigu, demande.

Objectif : un site moderne, rapide et intuitif, sans perdre aucune fonctionnalité existante, avec une interface d'administration pour que le gérant gère le contenu sans toucher au code.

Utilise le skill /website-launch-checklist pendant tout le projet, et fais la vérification complète avant de considérer le site comme terminé.

## Étape 1 : Audit du site existant (ne code rien avant d'avoir fini)

- Parcours toutes les pages du site actuel et liste :
  - chaque page et son URL exacte ;
  - chaque fonctionnalité (formulaires, réservation, carte/menu, galerie, horaires, plan d'accès, liens réseaux sociaux, newsletter, paiement, intégrations tierces comme TheFork, Calendly, Google Maps, etc.) ;
  - tout le contenu texte et les images ;
  - les éléments SEO (title, meta description, h1, données structurées, sitemap, robots.txt).
- Extrais l'identité visuelle : logos (tous formats), palette de couleurs exacte en hexadécimal, polices si identifiables.
- Écris le résultat dans AUDIT.md.

## Étape 2 : Recherche d'inspiration

- Trouve 4 à 6 sites de référence dans le même secteur, reconnus pour leur design (indépendants haut de gamme et marques connues).
- Pour chacun, note ce qui fonctionne : structure de la page d'accueil, navigation, mise en avant de l'action principale (réserver, appeler, commander, prendre rendez-vous), typographie, usage des photos, comportement mobile.
- Propose une direction graphique inspirée de ces sites MAIS qui garde obligatoirement la palette de couleurs et les logos actuels. Tu peux ajouter des nuances dérivées de la palette et une typographie plus moderne si elle reste cohérente avec la marque.
- Écris tout ça dans DESIGN.md avec les liens des sites de référence.

## Étape 3 : Plan

Présente un plan court (stack, arborescence des pages, fonctionnalités conservées, modèle de données de l'admin) et ATTENDS la validation de l'utilisateur avant de coder.

Stack par défaut (adapte si tu as une bonne raison, et dis pourquoi) :
- Next.js (App Router) + TypeScript + Tailwind CSS
- Base de données et authentification : Supabase (ou Payload CMS si plus adapté)
- Stockage des images : Supabase Storage
- Déploiement : Vercel

## Étape 4 : Refonte du front

- Mobile first, l'action principale du commerce visible sans scroller sur mobile.
- Toutes les fonctionnalités de AUDIT.md doivent exister dans la nouvelle version. Coche-les une par une dans AUDIT.md au fur et à mesure.
- Conserve les mêmes URLs. Si une URL doit changer, ajoute une redirection 301.
- SEO : metadata par page, données structurées schema.org adaptées au secteur (LocalBusiness, Restaurant, RealEstateAgent, etc.), sitemap.xml, robots.txt, Open Graph.
- Accessibilité WCAG AA : contrastes vérifiés avec la palette, navigation clavier, textes alternatifs.
- Performance : images optimisées (next/image), Lighthouse mobile supérieur à 90.
- Légal France : mentions légales, politique de confidentialité, bandeau cookies conforme RGPD si des traceurs sont utilisés.

## Étape 5 : Interface d'administration (/admin)

- Accès protégé par connexion (email + mot de passe), rôles admin et éditeur.
- Le gérant doit pouvoir modifier depuis l'interface, sans coder :
  - les textes de chaque page et les sections de la page d'accueil ;
  - les images et la galerie (upload, réorganisation par glisser-déposer, suppression) ;
  - les horaires, y compris les fermetures exceptionnelles ;
  - le contenu propre au secteur (carte et prix pour un restaurant, annonces pour une agence, prestations et tarifs pour un salon, etc.) ;
  - les coordonnées, liens réseaux sociaux et liens de réservation ;
  - le title et la meta description SEO de chaque page ;
  - les messages reçus par les formulaires, avec statut lu/non lu.
- Interface simple pour un non-technicien : libellés en français, aperçu avant publication, confirmation avant suppression, messages d'erreur clairs.
- Les modifications apparaissent sur le site public sans redéploiement (revalidation à la demande).

## Étape 6 : Vérification finale

- Lance la checklist complète de /website-launch-checklist et corrige tout ce qui ne passe pas.
- Teste chaque fonctionnalité de AUDIT.md sur mobile et desktop.
- Vérifie les redirections, le sitemap et les données structurées.
- Rédige un README.md : installation locale, variables d'environnement, déploiement, création du premier compte admin, et un court guide d'utilisation de l'admin pour le gérant.

## Règles

- Ne supprime aucune fonctionnalité sans demander.
- Ne modifie pas les logos et ne change pas les couleurs principales.
- Si une information manque (photos de qualité, textes, accès à un service tiers), note-la dans TODO.md au lieu d'inventer.
- Si le site sert de démo pour démarcher le commerce, déploie-le sur une URL de démo clairement identifiée (ex. nom-demo.vercel.app), jamais présentée comme le site officiel.