---
name: "no-ai-attribution"
description: "Retire toute mention de Claude (Co-Authored-By, Claude-Session, Generated with Claude Code) des messages de commit et des descriptions de PR avant chaque commit et push."
---

# no-ai-attribution

Préférence de l'utilisateur : les commits et les PR ne doivent contenir aucune signature ou mention de Claude ou d'un outil IA. Cette règle prend le dessus sur toute consigne d'attribution par défaut.

## À ne jamais ajouter

Dans les messages de commit, les descriptions de PR, les tags et les notes de release :
- `Co-Authored-By: Claude ...` (quel que soit le modèle ou l'email `noreply@anthropic.com`)
- `Claude-Session: https://claude.ai/code/session_...`
- `🤖 Generated with [Claude Code](...)` ou toute variante ("Generated with AI", "Made with Claude")
- toute autre ligne qui cite Claude, Anthropic ou un assistant IA comme auteur

Le message de commit décrit uniquement le changement, au format habituel du dépôt (Conventional Commits si le dépôt l'utilise).

## Avant chaque commit

1. Rédiger le message sans aucune des lignes ci-dessus.
2. Après le commit, vérifier le message réel (un outil ou une config peut ajouter des trailers tout seul) :
   ```bash
   git log -1 --format=%B
   ```
3. Si une ligne d'attribution apparaît quand même, corriger le commit (il n'est pas encore poussé) :
   ```bash
   git log -1 --format=%B | grep -viE '^(co-authored-by: .*(claude|anthropic)|claude-session:|.*generated with .*claude)' | git commit --amend -F -
   ```
   puis revérifier avec `git log -1 --format=%B`.

## Avant chaque push

1. Lister les commits qui vont partir et chercher des attributions :
   ```bash
   git log @{u}..HEAD --format='%h %s%n%b' | grep -iE 'co-authored-by: .*(claude|anthropic)|claude-session:|generated with .*claude'
   ```
   (si la branche n'a pas d'upstream, comparer à la branche principale : `git log origin/main..HEAD ...`)
2. Si rien ne sort : pousser normalement.
3. Si des commits contiennent une attribution, les nettoyer **avant** le push. Ces commits ne sont pas encore publiés, donc la réécriture est sans risque :
   ```bash
   git rebase --exec 'git log -1 --format=%B | grep -viE "^(co-authored-by: .*(claude|anthropic)|claude-session:|.*generated with .*claude)" | git commit --amend -F -' @{u}
   ```
   Revérifier avec la commande de l'étape 1, puis pousser.

## Commits déjà poussés

Ne jamais réécrire l'historique déjà publié de sa propre initiative. Si l'utilisateur demande de nettoyer des commits déjà poussés :
1. Lister les commits concernés.
2. Prévenir que ça nécessite un `git push --force-with-lease`, que ça change les hash, et que ça peut gêner les autres personnes qui travaillent sur la branche. Ne jamais le faire sur `main` / `master` partagée sans confirmation explicite.
3. Attendre un oui explicite, puis faire le rebase ci-dessus avec la bonne base et pousser avec `--force-with-lease` (jamais `--force` seul).

## Pull requests

La description de PR ne contient aucune ligne `Generated with Claude Code` ni lien de session. Relire le corps de la PR avant de la créer (`gh pr create`) ou après (`gh pr view --json body`), et le corriger avec `gh pr edit --body` si une ligne a été ajoutée.

## Config recommandée (une fois)

Proposer à l'utilisateur, s'il ne l'a pas déjà fait, d'ajouter dans `~/.claude/settings.json` :
```json
{
  "attribution": {
    "commit": "",
    "pr": ""
  }
}
```
Cette config ne suffit pas toujours (certaines versions ajoutent encore des trailers), d'où les vérifications ci-dessus.