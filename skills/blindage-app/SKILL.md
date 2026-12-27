---
name: "blindage-app"
description: "Audite et protège une app contre les attaques avancées : vol de session, contournement 2FA, RLS, JWT, OAuth, GraphQL, cache, WebSocket, /tmp, charge. À utiliser pour sécuriser une app avant sa mise en ligne."
---

# Blindage app

Objectif : vérifier qu'une app dont on est responsable résiste aux attaques ci-dessous, puis corriger. Ce skill est défensif : on lit le code et la config, on écrit des tests sur un environnement local ou de test. On n'attaque jamais un système tiers.

Complète `security-and-hardening` (bases OWASP) et `break-my-app` (parcours utilisateur).

## Méthode

1. Repérer la stack et ne garder que les points qui la concernent. Marquer les autres N/A avec une raison.
2. Traiter d'abord la section 1 : ce sont les failles les plus fréquentes.
3. Pour chaque point : PASS, FAIL, RISKY ou N/A, fichier et ligne, conséquence concrète, correction.
4. Si la protection dépend d'un hébergeur ou d'un dashboard non visible, marquer RISKY, pas PASS.
5. Ne rien modifier avant le "go" de l'utilisateur. Ensuite, corriger une faille à la fois, avec un test qui échoue avant et passe après.

## 1. Les cinq contrôles à faire en premier

- **Données des autres** : chaque lecture et écriture vérifie le propriétaire côté serveur. Tester avec deux comptes en échangeant les ID.
- **Clés exposées** : aucune clé secrète dans le bundle, les variables `NEXT_PUBLIC_*` ou `VITE_*`, ni l'historique git. Une clé qui a fuité se révoque, elle ne se cache pas.
- **Rate limiting** : sur la connexion, le reset de mot de passe, la 2FA, les emails et les appels payants. Compteur partagé (Redis) dès qu'il y a plusieurs instances.
- **Validation des entrées** : schéma côté serveur, avec types, longueurs et valeurs permises.
- **Base ouverte** : RLS activée sur chaque table exposée, avec une policy par opération. Aucun rôle public en écriture libre.

## 2. Sessions et 2FA

Un cookie de session volé donne accès au compte sans repasser la 2FA. Le vol passe surtout par un malware sur le poste ou par un site de phishing qui relaie la connexion.

- Cookie `HttpOnly`, `Secure`, `SameSite=Lax` ou `Strict`, préfixe `__Host-`. Jamais de jeton de session dans localStorage.
- Nouvel identifiant de session après la connexion et après la 2FA.
- Durée courte, expiration par inactivité, révocation côté serveur à la déconnexion et au changement de mot de passe.
- Nouvelle authentification avant une action sensible : email, mot de passe, paiement, désactivation de la 2FA.
- Passkeys (WebAuthn) proposées : elles sont liées au domaine et résistent au phishing par relais.
- Page des appareils connectés avec déconnexion à distance, et alerte sur une nouvelle connexion.
- **Rejeu du code 2FA** : un code TOTP accepté est marqué comme utilisé. Nombre d'essais limité par compte, pas seulement par IP.

## 3. Identité et authentification

- **Identifiant long et bcrypt** : bcrypt ignore ce qui dépasse 72 octets. Ne jamais hacher une concaténation du type id + pseudo + mot de passe, sinon un pseudo assez long fait disparaître le mot de passe du calcul. Hacher le mot de passe seul, avec Argon2id si possible, et borner les longueurs.
- **SAML** : bibliothèque à jour, signature obligatoire, lecture des données uniquement dans l'élément signé, contrôle de l'audience, de la date et du rejeu.
- **OAuth et email usurpé (nOAuth)** : identifier l'utilisateur par `iss` + `sub`, jamais par l'email. Ne lier un compte existant qu'avec un email vérifié et une preuve de possession.
- **JWT** : algorithme fixé côté serveur, `none` refusé, pas de mélange HS256 et RS256, contrôle de `iss`, `aud` et `exp`.
- **Pseudos Unicode** : normaliser (NFKC puis minuscules) une seule fois à l'entrée, vérifier que renormaliser ne change plus rien, et mettre la contrainte d'unicité sur la forme normalisée. Utiliser la même fonction à l'inscription, à la connexion et au reset.
- **Jetons prévisibles** : `crypto.randomBytes`, `crypto.getRandomValues` ou `SecureRandom`. Jamais `Math.random()` ni `java.util.Random` pour un secret.
- **Attaque temporelle** : comparaison en temps constant (`crypto.timingSafeEqual`, `MessageDigest.isEqual`). Même réponse et même durée que le compte existe ou non.

## 4. Base de données et injections

- **Vues qui contournent la RLS** : une vue Postgres s'exécute par défaut avec les droits de son propriétaire. Utiliser `security_invoker = true` (Postgres 15 et plus) ou sortir la vue du schéma exposé. Contrôler aussi les fonctions `SECURITY DEFINER`.
- **Apostrophe dans un nom** : enregistrer `O'Brien` et `D'Angelo`. Une erreur ou un caractère abîmé signale souvent une requête construite par concaténation. Paramétrer toutes les requêtes, y compris JPQL et SQL natif.
- **Pollution de prototype** : refuser `__proto__`, `constructor` et `prototype` dans les fusions d'objets. Préférer `Map` ou `Object.create(null)`.
- **Injection de template** : ne jamais compiler un template venant d'un utilisateur. Passer les valeurs en variables (Thymeleaf, Twig, Jinja, Handlebars).
- **XXE** : désactiver DTD et entités externes dans tous les parseurs XML, y compris SVG et DOCX importés.
- **ReDoS** : pas de quantificateurs imbriqués sur une entrée utilisateur, longueur bornée avant la regex, moteur linéaire (RE2) si le motif est complexe.
- **Oracle de padding** : chiffrement authentifié (AES-GCM, ChaCha20-Poly1305), nonce unique, une seule erreur générique.

## 5. Réseau et infrastructure

- **HTTP/2 Rapid Reset** : serveur, proxy et CDN à jour, limite de flux et de resets par connexion. Souvent géré par l'hébergeur : le vérifier.
- **Request smuggling** : HTTP/2 de bout en bout si possible, rejet des requêtes avec `Content-Length` et `Transfer-Encoding` ensemble, proxy et serveur à jour.
- **Empoisonnement de cache** : tout en-tête qui change la réponse fait partie de la clé de cache. `Cache-Control: private, no-store` sur les pages connectées.
- **IP falsifiée** : ne lire `X-Forwarded-For` que s'il vient d'un proxy de confiance connu. Ne jamais autoriser un accès sur la seule IP déclarée.
- **Alias GraphQL** : limiter alias, profondeur et coût. Compter les opérations dans le rate limit, pas les requêtes HTTP.
- **WebSocket** : vérifier `Origin` à la connexion, authentifier avec un jeton dédié, contrôler les droits à chaque message.
- **10 000 utilisateurs d'un coup** : pool de connexions borné, pagination, index, file d'attente pour les tâches lentes, timeouts. Mesurer avec un test de charge (k6) sur un environnement de test.

## 6. Serveur Linux : /tmp et /dev/shm

Ces dossiers sont accessibles en écriture à tous les utilisateurs, donc utiles à un attaquant qui a déjà un accès limité.

- Vérifier le sticky bit : `stat -c '%A %n' /tmp /dev/shm` doit finir par `t`.
- Monter `/tmp` et `/dev/shm` avec `noexec,nosuid,nodev`, après avoir testé que l'app n'y exécute rien.
- `PrivateTmp=yes`, `NoNewPrivileges=yes` et `ProtectSystem=strict` dans les services systemd.
- En conteneur : utilisateur non root, système de fichiers en lecture seule, tmpfs dédié.
- Fichiers temporaires créés avec `mkstemp`, `mktemp` ou `Files.createTempFile`, jamais avec un nom prévisible.
- Aucun script root ne lit ou n'exécute un fichier placé dans `/tmp`.

## Rapport

1. Tableau : point, statut, fichier, gravité.
2. Plan de correction : données exposées et prise de compte d'abord, puis coûts, puis disponibilité.
3. Ce qui n'a pas pu être vérifié depuis le code, avec l'endroit où regarder.
4. Attendre "go".