# Back-office Consign : cahier des charges

Validé par Yoann le 2026-12-22. Maquette de référence : [`docs/maquette-backoffice.html`](maquette-backoffice.html) (données fictives, à ouvrir dans un navigateur).
Contexte BION : [`docs/bion-et-avis-google.md`](bion-et-avis-google.md).

## Ce qu'on construit

Un back-office sous `/admin`, protégé par le mot de passe existant (`middleware.ts`, page de connexion `/admin/login` et cookie de session), en français, aux couleurs de la charte (`docs/charte-graphique.md`, tokens de `src/styles/global.css`), en `noindex`.

Menu latéral (encre, logo « Consign. ») avec trois entrées :

1. **Dashboard** (`/admin`) : les ventes de tous les casiers.
2. **Prospection** (`/admin/prospection`, `/admin/prospection/sbd`) : les cartes actuelles `/prospection` et `/prospectionsbd`, déplacées sans changement de fonctionnement.
3. **Occupation** (`/admin/occupation`) : la page actuelle `/admin/stats`.

## Page Dashboard (telle que la maquette)

- En-tête : titre « Ventes des casiers », sous-titre avec la période, l'emplacement et l'heure de la dernière synchronisation (`max(synced_at)`).
- Filtres : période **7 j / 30 j / 90 j** (30 j par défaut) et emplacement (tous ou un seul). Tout se met à jour au changement : indicateurs, graphe, barres, tableau.
- **Pas de bandeau des dernières commandes** en haut (retiré à la demande de Yoann).
- 4 indicateurs : chiffre d'affaires TTC, nombre de commandes, panier moyen, casiers actifs. Les trois premiers avec l'évolution en % par rapport à la période précédente de même durée.
- Graphe « Chiffre d'affaires par jour » : barres par jour, empilées par emplacement, en SVG fait main (pas de bibliothèque de graphes), redessiné à la largeur du bloc.
- « Par emplacement » : barres horizontales du CA de la période, triées.
- Tableau « Commandes » : date, heure, emplacement, taille, durée (`service_name`), montant, **statut** (« En cours » si le bagage n'est pas récupéré, « Récupérée » sinon), **heure de récupération** (vide si en cours ; date + heure si ce n'est pas le jour du dépôt), e-mail client. Les e-mails sont masqués (`jo•••@gmail.com`) et s'affichent au clic. Bouton « Exporter en CSV ».
- Les commandes annulées n'entrent pas dans le CA ni dans le nombre de commandes ; elles n'apparaissent ni dans le tableau ni dans l'export CSV (demande de Yoann). Un statut `unknown` s'affiche « À vérifier ».
- État vide propre tant que la table `orders` est vide.

## Données : table `orders` dans Neon

Elle est **remplie par un lecteur dédié sur le VPS** (`consign-orders-sync`, hors de ce dépôt, séparé du script d'avis), qui lit les commandes BION des deux comptes. Le site ne fait que la lire. Contrat de la table :

```sql
CREATE TABLE IF NOT EXISTS orders (
  id                  SERIAL PRIMARY KEY,
  bion_account        TEXT NOT NULL,        -- libellé du compte BION d'origine (2 comptes jusqu'à janvier 2027)
  bion_order_id       BIGINT NOT NULL,      -- id
  kind                TEXT NOT NULL,        -- 'rental' | 'overdue_fee' (dépassement : commande séparée, liée par overdueReservation.id)
  parent_order_id     BIGINT,               -- pour un dépassement, la commande d'origine
  storage_id          TEXT,                 -- storage.id, relié à storageId dans src/data/locations.ts
  storage_name        TEXT,                 -- storage.name
  locker              TEXT,                 -- orderDetails[0].lockerCell.locker.alias ("01" à "11"), NULL si absent
  size                TEXT,                 -- 'M' (Small) | 'L' (Big) | NULL
  service_name        TEXT,                 -- orderDetails[0].service.name ("1 day", "4 hours"...)
  reservation_seconds INTEGER,              -- orderDetails[0].service.additionalInfo.reservationTime
  amount              NUMERIC(10,2),        -- totalAmount : ce que paie le client (BION n'enregistre pas de TVA)
  currency            TEXT NOT NULL DEFAULT 'EUR',
  status              TEXT NOT NULL,        -- 'in_progress' | 'picked_up' | 'cancelled' | 'unknown'
  status_raw          BIGINT,               -- status de la commande (masque de bits)
  reservation_status_raw BIGINT,            -- reservations[0].status (masque de bits)
  ordered_at          TIMESTAMPTZ NOT NULL, -- reservations[0].since (UTC)
  planned_end_at      TIMESTAMPTZ,          -- fin prévue de la réservation
  picked_up_at        TIMESTAMPTZ,          -- reservations[0].upTo, seulement quand le bit 18 de reservations[0].status est présent
  customer_email      TEXT,
  raw                 JSONB,                -- commande BION brute, sans le code de retrait
  synced_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (bion_account, bion_order_id)
);
CREATE INDEX IF NOT EXISTS idx_orders_ordered_at ON orders (ordered_at);
```

Règles de lecture (vérifiées sur les 1 122 commandes BION au 2026-12-22) :
- **Annulée** : bit 24 du `status` de la commande. Elle garde un montant : l'exclure du CA et du nombre de commandes.
- **Récupérée** : bit 18 de `reservations[0].status` ; `upTo` est alors l'heure réelle de clôture. Sans ce bit, `upTo` est la fin prévue. Le bit 20 (79 commandes) n'est pas encore compris : `status = 'unknown'`.
- `isDelivered` / `deliveredAt` indiquent le **dépôt**, pas la récupération.
- Pas de « demi-journée » dans BION : 1, 2, 3 ou 4 heures, 1 jour et plus. Afficher `service_name` traduit (« 4 h », « 1 jour »).
- Les dépassements (`kind = 'overdue_fee'`, souvent 2 €) comptent dans le CA mais pas dans le nombre de commandes ni le panier moyen.

Le nom d'un emplacement vient de `src/data/locations.ts` (`storageId` → `area`). Un `storage_id` inconnu s'affiche avec `storage_name`.

## Données : table `locker_status` dans Neon

Dernier état connu de chaque locker, comme dans BION > Monitoring. Une ligne par locker, remplacée à chaque passage : pas d'historique, pas d'alerte. Écrite par `consign-orders-sync` (VPS, toutes les 15 minutes), seulement lue par le site.

```sql
CREATE TABLE IF NOT EXISTS locker_status (
  storage_id       TEXT PRIMARY KEY,     -- storageId
  storage_name     TEXT,
  online           BOOLEAN NOT NULL,     -- status = 'Online'
  last_online_at   TIMESTAMPTZ,          -- dernier passage où il était en ligne (conservé quand il est hors ligne)
  pos_ok           BOOLEAN,              -- posHealthy, NULL si hors ligne
  scanner_ok       BOOLEAN,              -- scannerHealthy, NULL si hors ligne
  kiosk_ok         BOOLEAN,              -- kioskHealthy, NULL si hors ligne
  operational_mode TEXT,                 -- 'fully_functional' quand tout va bien
  uptime_7d        NUMERIC(5,2),         -- uptimePercentage sur 7 jours
  uptime_days      JSONB,                -- [{"at": début de la tranche de 24 h, "pct": 98}], NULL de BION = 0
  synced_at        TIMESTAMPTZ NOT NULL
);
```

Sources CORB : `GET /api/v2/monitoring/storages/live?period=1d&timezone=Europe/Paris` (état) et `GET /api/v2/monitoring/storages?period=7d&timezone=Europe/Paris` (7 jours). Au-delà de 45 minutes sans relevé, le Dashboard affiche « Inconnu ».

## API (toutes sous `/api/admin/`, donc protégées)

- `GET /api/admin/dashboard?days=30&location=<slug|vide>` → `{ syncedAt, kpis: {revenue, orders, avgBasket, prev: {...}}, daily: [{date, byStorage: {id: amount}}], byStorage: [{storageId, revenue, orders}], orders: [... 200 dernières de la période] }`. `Cache-Control: no-store`.
- `GET /api/admin/orders.csv?days=…&location=…` → export CSV (séparateur `;`, UTF-8 avec BOM pour Excel).
- `GET /api/admin/lockers-status` → `{ lockers: [...] }`, état de chaque locker (table `locker_status`).
- `/api/admin/prospection` : l'actuel `/api/prospection`, déplacé.

## Règles techniques

- Garder les fonctions de `api/` autonomes, comme aujourd'hui (pas d'import d'un `lib/` partagé : cela a déjà fait planter Vercel). Driver `@neondatabase/serverless`.
- Pas de nouvelle dépendance lourde. Astro + CSS existants.
- `middleware.ts` : le matcher couvre déjà `/admin/:path*` et `/api/admin/:path*`.
- Redirections permanentes dans `vercel.json` : `/prospection` → `/admin/prospection`, `/prospectionsbd` → `/admin/prospection/sbd`. Supprimer `/api/prospection` public une fois la page déplacée.
- Les e-mails clients sont des données personnelles : jamais dans une page publique, jamais en cache CDN, jamais dans les logs.
- Une pull request par étape, testée sur la prévisualisation Vercel, avant fusion dans `main` (chaque push sur `main` part en production).

## Étapes

1. Mise en page `/admin` + menu, `/admin/stats` déplacé en `/admin/occupation` (avec redirection).
2. Prospection déplacée sous `/admin` + son API sous `/api/admin/`.
3. Table `orders` (migration idempotente ci-dessus) + `GET /api/admin/dashboard` + export CSV.
4. Page Dashboard conforme à la maquette, avec état vide.
