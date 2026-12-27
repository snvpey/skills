Application de bureau pour voir, chercher et installer les skills. Elle contient aussi le guide projet et la page pour débuter sans coder.

## Quel fichier prendre

| Ordinateur | Fichier |
|---|---|
| Windows | `mes-skills-claude-win-x64.exe` |
| Mac récent (puce M1 ou plus) | `mes-skills-claude-mac-arm64.dmg` |
| Mac plus ancien (Intel) | `mes-skills-claude-mac-x64.dmg` |
| Linux | `mes-skills-claude-linux-x86_64.AppImage` |

## Au premier lancement

L'app n'est pas signée par un éditeur reconnu, donc l'ordinateur affiche un avertissement.

- **Windows** : clique sur « Informations complémentaires », puis « Exécuter quand même ». Si le contrôle intelligent des applications bloque sans proposer ce choix, n'y touche pas et prends la [version web](https://snvpey.github.io/skills/), qui s'installe depuis Edge ou Chrome.
- **Mac** : glisse l'app dans Applications et ouvre-la une fois. Va ensuite dans Réglages Système, « Confidentialité et sécurité », et clique sur « Ouvrir quand même ».

L'app donne une commande à coller dans le terminal, elle n'installe rien toute seule. Tes ajouts restent sur ton ordinateur.

`installer-skills.mjs` sert à installer tout le setup d'un coup, sans l'app.
