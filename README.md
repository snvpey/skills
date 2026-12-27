# Mes skills Claude

Un skill est un mode d'emploi que Claude suit pour bien faire une tâche. Ce dépôt contient ceux que j'ai créés, et le catalogue de tous ceux que j'utilise.

- [Télécharger l'application](https://github.com/snvpey/skills/releases/latest) pour Windows, Mac ou Linux
- [Voir les 724 skills par catégorie](CATALOGUE.md)
- [Installer ceux que tu veux](#installer-un-skill)

## L'application

Elle affiche tous les skills, permet de les chercher et prépare la commande d'installation. Prends le fichier de ton système sur la [page de téléchargement](https://github.com/snvpey/skills/releases/latest), qui explique aussi l'avertissement du premier lancement.

Pour la modifier : `cd app`, `npm install`, puis `npm start`. Une nouvelle version se construit toute seule quand on pousse un tag, par exemple `v1.1.0`.

## Avant de commencer

Il faut [Node.js](https://nodejs.org), [Git](https://git-scm.com) et [Claude Code](https://claude.com/claude-code), qui demande un abonnement Claude payant. Les commandes se collent dans un terminal (PowerShell sous Windows).

Sous Windows, si `npx` est bloqué, écris `npx.cmd` à la place.

## Chercher un skill

```
npx github:snvpey/skills chercher video
```

## Installer un skill

```
npx github:snvpey/skills ajouter pdf
```

Tu peux en mettre plusieurs : `ajouter pdf copywriting hallmark`. Redémarre ensuite Claude Code.

## Ceux que j'ai créés

| Skill | À quoi il sert |
|---|---|
| [break-my-app](skills/break-my-app) | 40 tests pour trouver ce qui casse dans une app avant ses utilisateurs, avec un plan de correction. |
| [design-sans-slop](skills/design-sans-slop) | Évite le look généré par IA : règles claires, références, wireframes, puis dix variantes. |
| [no-ai-attribution](skills/no-ai-attribution) | Retire toute mention de Claude des commits et des pull requests. |
| [refonte-site-commerce](skills/refonte-site-commerce) | Refait le site d'un commerce local en gardant ses fonctions et ses couleurs, avec un espace admin. |
| [website-launch-checklist](skills/website-launch-checklist) | 20 points à vérifier avant de mettre un site en ligne : légal, sécurité, SEO, vitesse. |
| [websiteinit](skills/websiteinit) | Démarre un site : questionnaire sur le projet et le style, puis fichiers et outils prêts. |
| [blindage-app](skills/blindage-app) | Protège une app contre des attaques avancées : vol de session, contournement de la 2FA, accès aux données. |
| [loaders-ux](skills/loaders-ux) | Choisit le bon chargement pour chaque écran : skeleton, barre, bouton, points ou spinner. |

Pour les choisir dans une liste :

```
npx skills add snvpey/skills
```

## Installer tout mon setup

Télécharge [installer-skills.mjs](installer-skills.mjs), ouvre un terminal dans son dossier, puis :

```
node installer-skills.mjs --essentiel
```

Sans `--essentiel`, tout est installé, ce qui consomme plus de tokens. Avec `--essai`, le script montre ce qu'il ferait sans rien installer.

## À savoir

Un skill donne des instructions à Claude, avec ses droits sur ton ordinateur. Regarde sa page GitHub avant d'installer si tu ne connais pas l'auteur. Les skills du catalogue appartiennent à leurs auteurs : ce dépôt ne contient que des liens vers eux.
