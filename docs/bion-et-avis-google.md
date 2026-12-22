# BION, commandes et avis Google

État au 2026-12-22. Ce dépôt est **public** : aucun secret, aucune donnée client, aucune adresse de serveur ici.

## Les deux accès à Bobnet

Le site et les scripts parlent à Bobnet par deux portes différentes.

| Porte | Adresse | Authentification | Ce qu'on y lit | Utilisée par |
|---|---|---|---|---|
| API BNCD | `https://bncd.bobnet.tech` | OAuth client credentials, scope `bncd:storage:read` (`BOBNET_CLIENT_ID` / `BOBNET_CLIENT_SECRET`) | État de chaque casier d'un *storage* : libre, occupé, en dépassement, bloqué | `api/lockers.ts` (compteur en direct), `api/cron/snapshot-lockers.ts` (photo quotidienne) |
| API CORB (celle de l'interface BION) | `https://corb.bobnet.tech`, interface web `https://bion.bobnet.tech` | `POST /login` avec e-mail + mot de passe d'un compte BION, puis en-tête `X-Auth-Token` | **Les commandes** : `GET /orders?limit=100&offset=…`, de la plus récente à la plus ancienne | `consigne-reviews` (VPS), bientôt l'import du dashboard |

Points à connaître sur CORB :
- BION n'accepte qu'**une session par `clientApp`**. Le navigateur utilise `BION`, le script d'avis utilise `Bobnet`. Tout nouveau programme doit prendre une valeur à lui, sinon il déconnecte les autres.
- Le jeton expire au bout de quelques heures : on se reconnecte sur une réponse 401 ou 403, avec une limite (3 fois par heure).
- Le champ `status` d'une commande est un masque de bits (bit 24 = annulée). La règle de décodage est dans `app/status.py` du projet `consigne-reviews`.
- **Attention :** `isDelivered` et `deliveredAt` indiquent le **dépôt** du bagage, pas sa récupération (`deliveredAt` tombe 10 à 30 s après la création). La récupération se lit sur `reservations[0]` : quand le bit 18 de son `status` est présent, `upTo` est l'heure réelle de clôture ; sinon c'est la fin prévue. Le détail des champs utiles est dans `docs/backoffice-spec.md`.
- Cette API est celle de l'interface web, pas une API publique documentée : une évolution chez Bobnet peut la casser.

**Deux comptes BION, temporairement.** Jusqu'à début janvier 2027 environ, les casiers ne sont pas tous sur le même compte BION. Tout import de commandes doit donc accepter une liste de comptes, et ajouter à chaque commande le compte et le *storage* d'où elle vient.

## Demandes d'avis Google (`consigne-reviews`)

Programme Python séparé du site, qui tourne toutes les 30 minutes sur le VPS Hostinger de Consign. Il n'a aucun lien avec Vercel, Neon ou `api/reviews.ts` (qui, lui, affiche les avis Google sur le site).

1. Il lit les nouvelles commandes BION via CORB (s'arrête à la première déjà connue).
2. Il les enregistre dans une base SQLite locale (clients, commandes, envois).
3. Environ 3 h après la récupération du bagage (bit 18 de la réservation, corrigé le 2026-12-22 ; avant, l'envoi partait 3 h après le dépôt), il envoie **un seul** e-mail de demande d'avis au client, en français, anglais ou espagnol (anglais par défaut).

| Règle | Valeur |
|---|---|
| Délai après récupération | 3 h |
| Plage d'envoi | 9 h–20 h, heure de Paris |
| Fréquence | 1 e-mail par adresse sur 365 jours |
| Expéditeur | contact@consignlocker.com, SMTP Hostinger |
| Exclus | désinscrits, adresses internes ou invalides, commandes annulées |
| En service | envoi réel depuis le 2026-11-26 |

Le texte et le design de l'e-mail sont validés par Yoann : ne pas les modifier sans son accord.

### Où est le code

- Sur le VPS uniquement, dans un dépôt git local sans remote. Il n'est **pas** dans ce dépôt, et ne doit pas y venir : il touche à des données personnelles. S'il passe sur GitHub, ce sera dans un dépôt **privé** séparé (`consigne-reviews`).
- La base SQLite contient des noms et des e-mails de clients : elle ne quitte jamais le serveur.

### Limites connues

1. Un seul lien d'avis Google pour tous les casiers. Pour donner sa fiche à un nouveau casier, ajouter son identifiant BION sous `google_review_links` dans `config.yaml`.
2. La désinscription est manuelle (demande par e-mail, puis commande `unsubscribe`).
3. Pas de sauvegarde automatique du code ni de la base sur le VPS.

## Pour le dashboard des commandes

### Lecteur de commandes (`consign-orders-sync`)

Deuxième programme sur le VPS, séparé du script d'avis et sans aucun envoi d'e-mail. Toutes les 15 minutes, il lit les commandes des deux comptes BION et les copie dans la table `orders` de Neon (upsert). Le compte du script d'avis s'y connecte avec `clientApp = null` pour ne couper aucune session. Code sur le VPS uniquement (dépôt git local).

Le back-office prévu (`/admin`) lira les commandes depuis une table `orders` dans Neon. Elle sera alimentée par un lecteur dédié sur le VPS (`consign-orders-sync`, séparé du script d'avis, sans envoi d'e-mail), qui gère les deux comptes BION. Contrat de la table : `docs/backoffice-spec.md`. Le plan est suivi dans le projet Consign.
