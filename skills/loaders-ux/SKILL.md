---
name: "loaders-ux"
description: "Choisit et implémente le bon état de chargement : spinner, skeleton, barre de progression, points, bouton, plein écran, pull to refresh, scroll infini, preloader. À utiliser dès qu'un écran ou une action attend des données."
---

# Loaders UX

Tous les chargements n'ont pas besoin d'un spinner. Choisir selon ce que l'utilisateur attend et ce qu'on sait déjà de la réponse.

## Choisir

| Situation | Loader |
|---|---|
| Structure de la page connue (liste, carte, profil) | Skeleton |
| Progression mesurable (upload, export, installation) | Barre de progression |
| Action lancée par un bouton | Chargement dans le bouton |
| Petite zone, durée courte et inconnue | Spinner |
| Réponse en cours d'écriture (chat, IA) | Points qui pulsent |
| Rien n'est utilisable avant la fin (paiement, changement de compte) | Plein écran |
| Liste mobile à rafraîchir | Tirer pour actualiser |
| Flux long qu'on parcourt sans but précis | Scroll infini |
| Première visite d'un site vitrine ou portfolio | Preloader de marque |

## Durées

Ce sont des repères, à ajuster selon le produit :
- Moins de 300 ms : ne rien afficher, sinon l'écran clignote.
- De 300 ms à 1 s : indicateur discret dans la zone concernée.
- Plus de 1 s : skeleton ou loader avec contexte.
- Plus de 10 s : progression réelle, texte sur l'étape en cours, possibilité d'annuler ou de continuer ailleurs.

Une fois affiché, garder le loader environ 400 ms minimum pour éviter un flash.

## Règles par type

- **Skeleton** : mêmes dimensions que le contenu final, aucun saut de mise en page. Pas de skeleton pour un contenu dont la forme est inconnue.
- **Barre de progression** : valeur réelle. Ne jamais inventer un pourcentage ni bloquer à 99 %. Sans valeur, utiliser une barre indéterminée.
- **Bouton** : garder sa largeur, le désactiver, remplacer le libellé par l'action en cours ("Envoi..."). Bloquer aussi le double envoi côté serveur.
- **Spinner** : un seul par zone. Jamais plusieurs spinners sur la même page.
- **Points** : réservés à l'attente d'une réponse, pas à un chargement de page.
- **Plein écran** : en dernier recours, avec un texte qui dit ce qui se passe.
- **Tirer pour actualiser** : garder l'ancien contenu visible, et prévoir un autre moyen d'actualiser.
- **Scroll infini** : précharger avant la fin, conserver la position au retour, donner accès au pied de page. Préférer un bouton "Charger plus" pour une recherche ou un catalogue.
- **Preloader** : une seule fois par session, court, et jamais pour masquer un site lent. Corriger la performance d'abord.

## Toujours prévoir

1. Les quatre états : chargement, vide, erreur, contenu.
2. Un timeout, puis un message clair avec un bouton "Réessayer".
3. La conservation de ce que l'utilisateur a saisi en cas d'échec.
4. L'accessibilité : `aria-busy="true"` sur la zone, `role="status"` pour le message, `role="progressbar"` avec `aria-valuenow` pour une barre, skeleton en `aria-hidden`.
5. `prefers-reduced-motion` : remplacer rotation et balayage par un état fixe ou un fondu léger.
6. Animation sur `transform` et `opacity` uniquement.

## Exemple

```css
.skeleton { background: var(--surface-2); border-radius: var(--radius); animation: pulse 1.4s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: .5; } }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
```

```html
<section aria-busy="true">
  <p role="status">Chargement des séances</p>
  <div class="skeleton" style="height:72px" aria-hidden="true"></div>
</section>
```

## Vérifier

- Tester en réseau lent (Slow 4G) et hors ligne.
- Vérifier qu'aucun élément ne bouge quand le contenu arrive.
- Vérifier qu'aucun loader ne tourne sans fin quand la requête échoue.