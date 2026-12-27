---
name: "break-my-app"
description: "Audit en 40 tests pour casser une app (web ou mobile) avant les utilisateurs : paiements, comptes, saisies, écrans, réseau, permissions, sécurité et coûts. Rapport PASS/FAIL/RISKY puis plan de correction."
---

# break-my-app

Objectif : trouver ce qui casse dans l'app avant que les utilisateurs le trouvent. Parcourir le code du projet ouvert et vérifier comment il gère chacun des 40 tests ci-dessous.

## Règles

- **Ne modifier aucun code pendant l'audit.** D'abord le rapport, ensuite le plan, puis attendre que l'utilisateur dise "go" avant de corriger quoi que ce soit.
- Si c'est une app web, utiliser la version web de chaque test : bouton retour du navigateur, redimensionnement de la fenêtre, zoom navigateur, onglets multiples, mode sombre du système, etc.
- Si un test ne s'applique pas au projet (pas de paiement, pas d'upload, pas d'app mobile), le marquer **N/A** avec une ligne d'explication, sans l'inventer.
- Se baser sur le code réel : citer les fichiers. Si le comportement dépend d'une config externe (dashboard Stripe, Supabase, Apple), le dire et marquer RISKY plutôt que PASS.
- Si un graphe graphify existe (`graphify-out/graph.json`), s'en servir pour localiser rapidement le code concerné.

## Format du rapport

Pour chaque test :
- **Statut** : PASS, FAIL, RISKY ou N/A
- **Où** : fichiers (et lignes si possible) qui gèrent le cas, ou "non géré"
- **Ce que verrait un vrai utilisateur** si ça tourne mal

Terminer le rapport par un tableau récapitulatif (numéro, test, statut).

## Les 40 tests

### Paiements

1. **Retour pendant le paiement** : l'utilisateur fait retour, swipe ou ferme l'app en plein paiement. Est-il débité deux fois, perd-il son achat, reste-t-il bloqué ? L'achat doit être confirmé côté serveur (webhook ou vérification de reçu), pas seulement par la page de retour.
2. **Restaurer les achats** : il supprime l'app, la réinstalle (ou change de téléphone) et touche "Restaurer". Récupère-t-il le premium sans repayer ?
3. **Annulation ou remboursement** : il annule, est remboursé ou laisse expirer l'essai gratuit. Les fonctions premium se verrouillent-elles vraiment, et se déverrouillent-elles s'il se réabonne ?

### Inscription et comptes

4. **Double inscription** : inscription avec un email déjà utilisé, y compris avec une casse différente (Jake@ vs jake@), et double clic sur le bouton d'inscription. Deux comptes créés ?
5. **Champs vides** : envoi de chaque formulaire avec des champs vides ou juste des espaces. Est-ce bloqué aussi côté serveur, pas seulement dans l'interface ?
6. **Mot de passe espace** : mot de passe composé d'un seul espace, ou avec des espaces au début ou à la fin. L'inscription l'accepte-t-elle, et la connexion le traite-t-elle de la même façon ?
7. **Masquer mon email (Apple)** : connexion avec Apple et "Masquer mon adresse". L'app accepte-t-elle l'adresse relais, les emails arrivent-ils (domaine d'envoi enregistré chez Apple), le compte est-il retrouvé à la connexion suivante ?
8. **Onboarding interrompu** : fermeture forcée au milieu de l'onboarding puis réouverture. Reprise là où il en était, redémarrage propre, ou blocage avec un compte à moitié créé ?
9. **Suppression puis réinscription** : suppression du compte puis réinscription avec le même email. Possible ? Les anciennes données sont-elles vraiment supprimées ? L'ancien abonnement continue-t-il à être facturé ? Peut-on supprimer son compte depuis l'app (obligatoire chez Apple) ?
10. **Mot de passe oublié** : l'email de réinitialisation arrive-t-il, le lien s'ouvre-t-il correctement sur mobile, cesse-t-il de fonctionner après une utilisation ?
11. **Changement de compte** : déconnexion puis connexion avec une autre personne sur le même appareil. Voit-on les données du premier compte, même une seconde (cache, state global, localStorage) ?
12. **Deux appareils** : connecté sur deux appareils (ou deux onglets), il modifie la même chose des deux côtés. Lequel gagne, et l'autre se met-il à jour ?
13. **Session expirée** : il revient après une semaine, session expirée. Déconnexion propre, ou écrans cassés et erreurs ?
14. **Méthodes de connexion différentes** : inscription avec Apple, puis tentative avec Google ou email sur la même adresse. Deux comptes, une erreur, ou un compte lié ?

### Saisie et uploads

15. **Emojis et accents** : emojis, accents et caractères non latins dans le nom et le pseudo. Enregistrés et affichés correctement partout, ou caractères cassés ? Vérifier aussi l'encodage de la base.
16. **Bio de 5 000 mots** : un énorme bloc de texte collé dans chaque champ. Y a-t-il une longueur max dans l'interface ET côté serveur ? La mise en page casse-t-elle ?
17. **Arabe (RTL)** : appareil ou navigateur en arabe, saisie en arabe. La mise en page s'inverse-t-elle correctement, le texte se lit-il dans le bon sens ?
18. **Clavier qui gêne** : sur le plus petit iPhone, toucher le champ le plus bas de chaque écran. Le clavier cache-t-il le champ ou le bouton d'envoi ?
19. **Coller et autofill** : coller dans chaque champ, laisser le gestionnaire de mots de passe remplir. La validation fonctionne-t-elle et le formulaire s'envoie-t-il ?
20. **Code dans les champs** : `<b>hi</b>` ou `<script>alert(1)</script>` dans le nom et la bio. Doit s'afficher en texte brut partout, sans s'exécuter ni casser la mise en page.
21. **Uploads bizarres** : photo de 50 Mo, longue vidéo 4K, photo HEIC, capture d'écran, PDF renommé en .jpg. Compression, refus propre avec message, ou crash ?

### Écrans et appareils

22. **Rotation** (web : redimensionnement de la fenêtre) : la mise en page casse-t-elle, la saisie en cours est-elle perdue ? Si l'app est portrait uniquement, vérifier que c'est vraiment verrouillé.
23. **Texte énorme** (web : zoom navigateur à 200 %) : texte coupé, chevauchements, boutons poussés hors écran ?
24. **Mode sombre** : texte noir sur fond sombre, icônes invisibles, blocs blancs codés en dur ?
25. **Pliable, tablette, petit écran** : bandes noires, mises en page étirées, boutons coupés ? (web : très large écran et 320 px de large)
26. **Compte vide** : nouveau compte sans aucune donnée. Chaque écran a-t-il l'air voulu, ou vide et cassé ?
27. **Beaucoup de données** : plus de 1 000 éléments dans une liste ou un fil. Reste-t-il rapide, le scroll et le chargement de la suite fonctionnent-ils (pagination, virtualisation) ?
28. **Lecteur d'écran** : VoiceOver ou NVDA activé. Peut-on faire l'inscription et la fonction principale ? Les boutons ont-ils de vrais labels ?
29. **Vieux appareils et mises à jour** : installation sur la plus vieille version d'OS supportée, et mise à jour depuis une ancienne version de l'app avec des données existantes (migrations). Crash au lancement ?

### Connexion et vie réelle

30. **Mode avion** : publication, upload ou sauvegarde hors ligne, ou perte de réseau en plein envoi. Erreur claire avec bouton réessayer, ou spinner infini, données perdues, doublon à la reconnexion ?
31. **Réseau très lent** : état de chargement partout, timeout, protection contre 5 clics pendant l'attente ?
32. **Clics en rafale** : 10 clics rapides sur like, envoyer ou acheter. Doublons, ou état qui clignote ?
33. **Interruptions** : appel ou changement d'app (web : changement d'onglet, rechargement) pendant un upload ou un long formulaire. La saisie est-elle conservée au retour ?
34. **Changement de fuseau horaire** : les séries, remises à zéro quotidiennes, horodatages et notifications programmées restent-ils cohérents ? Vérifier que les dates sont stockées en UTC.

### Permissions et liens

35. **Permissions refusées** : refus de toutes les permissions (caméra, photos, localisation, notifications, contacts) et accès photo limité. Crash ou impasse, ou explication avec lien vers les Réglages ?
36. **Clic sur une notification** : app complètement fermée, puis utilisateur déconnecté. Ouvre-t-elle le bon écran, ou crash, ou retour à l'accueil ?
37. **Liens partagés** : lien vers un contenu ouvert sans l'app installée, puis déconnecté. Arrive-t-on sur une page qui a du sens (et redirection après connexion) ?

### Sécurité et coûts

38. **Données des autres** : changer un ID dans une requête ou une URL. Peut-on voir ou modifier les données d'un autre utilisateur ? Avec Supabase ou Firebase, vérifier que chaque table a la RLS ou des règles activées.
39. **Clés dans le client** : chercher dans tout le code envoyé au navigateur ou au téléphone des clés API (OpenAI, clé secrète Stripe, service role Supabase, etc.), y compris les variables `NEXT_PUBLIC_*` / `VITE_*` et les fichiers `.env` commités. Les clés secrètes ne doivent exister que côté serveur.
40. **Spam des fonctions coûteuses** : 500 appels d'affilée à la fonction IA ou à une API payante. Y a-t-il un rate limit, ou la facture explose-t-elle ?

## Après le rapport

1. **Plan de correction** classé par gravité : d'abord ce qui fait perdre de l'argent ou expose des données (paiements, sécurité, coûts), puis ce qui bloque les utilisateurs, puis le confort. Pour chaque point : fichiers à modifier et correction proposée en une ou deux lignes.
2. **Checklist manuelle** : liste courte des tests qui doivent être faits à la main sur un vrai appareil ou navigateur, avec les étapes exactes pour chacun.
3. **Attendre "go"** avant de toucher au code. Quand l'utilisateur valide, corriger dans l'ordre du plan, un point à la fois, et indiquer pour chaque correction comment la vérifier.