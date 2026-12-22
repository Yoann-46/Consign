# Back-office Consign : cahier des charges

Validé par Yoann le 2026-12-22. Maquette de référence : [`docs/maquette-backoffice.html`](maquette-backoffice.html) (données fictives, à ouvrir dans un navigateur).
Contexte BION : [`docs/bion-et-avis-google.md`](bion-et-avis-google.md).

## Ce qu'on construit

Un back-office sous `/admin`, protégé par le mot de passe existant (`middleware.ts`, Basic Auth), en français, aux couleurs de la charte (`docs/charte-graphique.md`, tokens de `src/styles/global.css`), en `noindex`.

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
- Tableau « Commandes » : date, heure, emplacement, taille, formule, montant, **statut** (« En cours » si le bagage n'est pas récupéré, « Récupérée » sinon), **heure de récupération** (vide si en cours ; date + heure si ce n'est pas le jour du dépôt), e-mail client. Les e-mails sont masqués (`jo•••@gmail.com`) et s'affichent au clic. Bouton « Exporter en CSV ».
- Les commandes annulées n'entrent pas dans le CA ni dans le nombre de commandes ; elles restent visibles dans le tableau avec le statut « Annulée ».
- État vide propre tant que la table `orders` est vide.

## Données : table `orders` dans Neon

Elle est **remplie par le programme `consigne-reviews` du VPS** (hors de ce dépôt), qui lit les commandes BION. Le site ne fait que la lire. Contrat de la table :

```sql
CREATE TABLE IF NOT EXISTS orders (
  id             SERIAL PRIMARY KEY,
  bion_account   TEXT NOT NULL,          -- libellé du compte BION d'origine (2 comptes jusqu'à janvier 2027)
  bion_order_id  TEXT NOT NULL,
  storage_id     TEXT,                   -- storage BION, relié à storageId dans src/data/locations.ts
  locker         TEXT,                   -- numéro ou alias du casier
  size           TEXT,                   -- 'M' | 'L' | NULL
  formula        TEXT,                   -- 'half_day' | 'day' | NULL
  amount_ttc     NUMERIC(10,2),
  currency       TEXT NOT NULL DEFAULT 'EUR',
  status         TEXT NOT NULL,          -- 'in_progress' | 'picked_up' | 'cancelled' | 'other'
  status_raw     INTEGER,                -- masque de bits BION, pour contrôle
  ordered_at     TIMESTAMPTZ NOT NULL,   -- dépôt / paiement
  picked_up_at   TIMESTAMPTZ,            -- récupération, NULL si en cours
  customer_email TEXT,
  raw            JSONB,                  -- commande BION brute
  synced_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (bion_account, bion_order_id)
);
CREATE INDEX IF NOT EXISTS idx_orders_ordered_at ON orders (ordered_at);
```

Le nom d'un emplacement vient de `src/data/locations.ts` (`storageId` → `area`). Un `storage_id` inconnu s'affiche « Casier <id> ».

## API (toutes sous `/api/admin/`, donc protégées)

- `GET /api/admin/dashboard?days=30&location=<slug|vide>` → `{ syncedAt, kpis: {revenue, orders, avgBasket, prev: {...}}, daily: [{date, byStorage: {id: amount}}], byStorage: [{storageId, revenue, orders}], orders: [... 200 dernières de la période] }`. `Cache-Control: no-store`.
- `GET /api/admin/orders.csv?days=…&location=…` → export CSV (séparateur `;`, UTF-8 avec BOM pour Excel).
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
