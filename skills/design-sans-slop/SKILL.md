---
name: "design-sans-slop"
description: "Cadre un design d'interface (site, landing page, écran d'app) pour éviter le look généré par IA : anti-patterns interdits, références, layouts familiers, wireframe d'abord, 10 variations."
---

# Design sans slop IA

À utiliser dès qu'il faut designer ou redesigner une interface : site, landing page, écran d'app, dashboard, composant visible. Le but est d'obtenir un résultat qui ne ressemble pas à un design généré par IA.

La méthode tient en 5 principes, à appliquer dans cet ordre.

## 1. Désactiver les anti-patterns

Avant de produire quoi que ce soit, créer (ou compléter) un fichier `design.md` à la racine du projet avec une section `## Stop using`. Le relire avant chaque itération et vérifier le rendu final contre cette liste.

Liste de base à interdire par défaut :

**Couleurs et effets**
- Dégradés violets, dégradés de fond en général
- Texte en dégradé
- Glow, blobs brillants (glossy blob)
- Dithering, images en ASCII
- Multiplication des nuances et opacités d'une même couleur
- Animations qui rebondissent (bouncing)

**Typographie**
- Instrument Serif et les serifs "éditoriaux" posés par défaut
- Italiques à outrance (un mot en italique dans chaque titre)
- Kerning négatif serré sur les gros titres
- Polices mono partout
- Sous-titres et petits labels en ALL CAPS
- Eyebrows (petit label au-dessus de chaque titre)
- Points à la fin des titres

**Composants et mise en page**
- Tags et pills partout, pill au-dessus du headline
- Coins en pill ou en squircle sur tout
- Conteneurs avec bordure autour de chaque bloc
- Séparateurs (dividers) à répétition
- Boîtes d'icônes (icône dans un carré coloré)
- Bandeau de stats ("10k+ users, 99% uptime...")
- Numérotation des sections (01, 02, 03)
- Fils d'Ariane façon code (`// data products`)
- Emoji dans la nav
- Tout centré
- UI ou diagrammes trop détaillés pour décorer

**Contenu**
- Mots creux et hype ("révolutionnaire", "seamless", "unleash")
- Texte verbeux et redondant
- Faux avis clients, faux logos de clients

Si l'utilisateur veut garder un de ces éléments, il le retire de la liste : la liste est un défaut, pas un dogme.

### Règles chiffrées par écran

À recopier dans `design.md`, section `## Rules`, et à vérifier écran par écran :

**Texte**
- Trois tailles de texte maximum par écran
- Corps de texte à 16 px minimum
- Titres dans une couleur unie, jamais de remplissage en dégradé
- Aucun emoji dans les boutons ni dans les titres

**Couleur et relief**
- Une seule couleur de marque, en aplat
- La couleur d'accent uniquement sur ce qui se touche ou se clique
- Aucun glow derrière les cartes

**Structure**
- Un seul bouton principal par écran
- Le même rayon de coin sur toutes les cartes et tous les boutons
- Espacements sur une grille de 4 points
- Un badge maximum par écran
- Le chiffre le plus important est l'élément le plus gros de l'écran
- Les alertes et pastilles restent dans la barre d'onglets
- Une carte se lit d'un seul coup d'oeil
- Chaque bouton a un état pressé visible

**Contenu**
- Le paywall commence par ce que l'utilisateur obtient, pas par une liste de fonctions
- Dire ce que fait l'app, pas "libère ton potentiel"
- Vraies captures d'écran du produit, pas de formes 3D décoratives

## 2. Donner du contexte

Ne pas designer à partir d'une simple phrase. Demander ou rassembler :
- le produit, la cible, le ton voulu
- des **captures d'écran et des références** de sites ou d'apps qui plaisent à l'utilisateur

Principe : montrer plutôt qu'expliquer. Si aucune référence n'est fournie, en demander 2 ou 3 avant de commencer, ou en proposer pour validation.

## 3. Utiliser des layouts familiers

S'appuyer sur la loi de Jakob : les utilisateurs passent leur temps sur d'autres sites et s'attendent à ce que le tien fonctionne pareil.
- Une app sociale reprend la structure d'un feed connu (post, image, likes, actions en bas).
- Une landing page garde des conventions lisibles : nav en haut, proposition de valeur, preuve, appel à l'action.

On innove sur le style et le contenu, pas sur la structure. Les nouveaux utilisateurs ne doivent rien avoir à apprendre.

## 4. Commencer par des wireframes

Le style (polices, couleurs) distrait du vrai problème. Faire d'abord la mise en page :
1. Wireframe en niveaux de gris, une seule police neutre, pas de couleur.
2. Valider la hiérarchie et l'agencement avec l'utilisateur.
3. Seulement ensuite, appliquer le style.

Une fois le layout validé, on peut styliser à peu près n'importe quoi dessus.

## 5. Demander 10 variations

Pour l'étape de style, générer **10 variations** différentes plutôt qu'une seule proposition. Les faire varier sur des axes séparés :
- layout (si encore ouvert)
- typographie
- couleurs

Puis laisser l'utilisateur choisir et **mixer** entre elles (le layout de l'une, la typo d'une autre, les couleurs d'une troisième). Itérer sur le mélange retenu.

## Vérification finale

Avant de livrer :
- relire le rendu contre les sections `## Stop using` et `## Rules` du `design.md` et corriger chaque écart
- vérifier que la structure reste familière pour le type de produit
- couper le texte inutile