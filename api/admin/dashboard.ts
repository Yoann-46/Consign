// Vercel Serverless Function — GET /api/admin/dashboard?days=30&location=sentier
// Protected by middleware.ts (Basic Auth). Sales figures from table `orders`.
// Customer e-mails are personal data: no-store, never logged.
//
// Self-contained on purpose — see api/cron/snapshot-lockers.ts for why.

import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

// Table `orders` : remplie par le lecteur `consign-orders-sync` du VPS.
// Le site ne fait que la lire (contrat : docs/backoffice-spec.md).
// Noms des emplacements, à tenir à jour avec storageId et ordersStorageId dans src/data/locations.ts
// (recopiés ici car les fonctions de api/ restent autonomes).
const STORAGES: Record<string, { slug: string; name: string }> = {
  '370': { slug: 'sentier', name: 'Sentier' },
  '646': { slug: 'gare-de-l-est', name: 'Gare de l’Est' },
  '662': { slug: 'montmartre', name: 'Montmartre' },
  '648': { slug: 'mouffetard', name: 'Mouffetard' },
  '645': { slug: 'quartier-latin', name: 'Quartier latin' },
};

interface VercelRequest {
  query: Record<string, string | string[] | undefined>;
}

let sqlClient: NeonQueryFunction<false, false> | null = null;
let tableReady = false;

function getSql(): NeonQueryFunction<false, false> {
  if (!sqlClient) {
    const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
    if (!url) {
      throw new Error('Missing DATABASE_URL / POSTGRES_URL env var');
    }
    sqlClient = neon(url);
  }
  return sqlClient;
}

async function ensureTable(sql: NeonQueryFunction<false, false>) {
  if (tableReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id                     SERIAL PRIMARY KEY,
      bion_account           TEXT NOT NULL,
      bion_order_id          BIGINT NOT NULL,
      kind                   TEXT NOT NULL,
      parent_order_id        BIGINT,
      storage_id             TEXT,
      storage_name           TEXT,
      locker                 TEXT,
      size                   TEXT,
      service_name           TEXT,
      reservation_seconds    INTEGER,
      amount                 NUMERIC(10,2),
      currency               TEXT NOT NULL DEFAULT 'EUR',
      status                 TEXT NOT NULL,
      status_raw             BIGINT,
      reservation_status_raw BIGINT,
      ordered_at             TIMESTAMPTZ NOT NULL,
      planned_end_at         TIMESTAMPTZ,
      picked_up_at           TIMESTAMPTZ,
      customer_email         TEXT,
      raw                    JSONB,
      synced_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
      UNIQUE (bion_account, bion_order_id)
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_orders_ordered_at ON orders (ordered_at)`;
  tableReady = true;
}

function param(req: VercelRequest, name: string): string {
  const v = req.query[name];
  return (Array.isArray(v) ? v[0] : v) ?? '';
}

function getDays(req: VercelRequest): number {
  return Math.min(Math.max(Math.trunc(Number(param(req, 'days'))) || 30, 1), 90);
}

// `location` : slug d'un emplacement, ou identifiant de storage BION. Vide = tous.
function getStorageId(req: VercelRequest): string | null {
  const location = param(req, 'location');
  if (!location) return null;
  const known = Object.keys(STORAGES).find((id) => STORAGES[id].slug === location);
  return known ?? location;
}

function storageName(id: string | null, fallback: string | null): string {
  return (id && STORAGES[id]?.name) || fallback || (id ? `Casier ${id}` : 'Inconnu');
}

interface VercelResponse {
  status(code: number): VercelResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

// Les annulées sont exclues. Les dépassements comptent dans le CA, mais ni dans
// le nombre de commandes ni dans le panier moyen.
function kpis(row: { revenue: string; rental_revenue: string; orders: string }) {
  const orders = Number(row.orders);
  return {
    revenue: Number(row.revenue),
    orders,
    avgBasket: orders ? Math.round((Number(row.rental_revenue) / orders) * 100) / 100 : 0,
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  const days = getDays(req);
  const storageId = getStorageId(req);

  try {
    const sql = getSql();
    await ensureTable(sql);

    // Périodes en jours entiers, heure de Paris. La période en cours inclut aujourd'hui.
    const [bounds] = (await sql`
      SELECT
        to_char(d, 'YYYY-MM-DD') AS today,
        (d - make_interval(days => ${days - 1}::int)) AT TIME ZONE 'Europe/Paris' AS start,
        (d - make_interval(days => ${2 * days - 1}::int)) AT TIME ZONE 'Europe/Paris' AS prev_start
      FROM (SELECT date_trunc('day', now() AT TIME ZONE 'Europe/Paris') AS d) t
    `) as { today: string; start: string; prev_start: string }[];
    const { today, start, prev_start: prevStart } = bounds;

    const totals = (await sql`
      SELECT
        ordered_at >= ${start} AS current,
        COALESCE(SUM(amount), 0) AS revenue,
        COALESCE(SUM(amount) FILTER (WHERE kind = 'rental'), 0) AS rental_revenue,
        COUNT(*) FILTER (WHERE kind = 'rental') AS orders
      FROM orders
      WHERE ordered_at >= ${prevStart} AND status <> 'cancelled'
        AND (${storageId}::text IS NULL OR storage_id = ${storageId})
      GROUP BY 1
    `) as { current: boolean; revenue: string; rental_revenue: string; orders: string }[];
    const zero = { revenue: '0', rental_revenue: '0', orders: '0' };

    const perDay = (await sql`
      SELECT
        to_char(ordered_at AT TIME ZONE 'Europe/Paris', 'YYYY-MM-DD') AS date,
        COALESCE(storage_id, '') AS storage_id,
        COALESCE(SUM(amount), 0) AS revenue
      FROM orders
      WHERE ordered_at >= ${start} AND status <> 'cancelled'
        AND (${storageId}::text IS NULL OR storage_id = ${storageId})
      GROUP BY 1, 2
    `) as { date: string; storage_id: string; revenue: string }[];

    const perStorage = (await sql`
      SELECT
        COALESCE(storage_id, '') AS storage_id,
        MAX(storage_name) AS storage_name,
        COALESCE(SUM(amount), 0) AS revenue,
        COUNT(*) FILTER (WHERE kind = 'rental') AS orders
      FROM orders
      WHERE ordered_at >= ${start} AND status <> 'cancelled'
        AND (${storageId}::text IS NULL OR storage_id = ${storageId})
      GROUP BY 1
      ORDER BY 3 DESC
    `) as { storage_id: string; storage_name: string | null; revenue: string; orders: string }[];

    // Tous les storages connus, pour la liste du filtre.
    const storages = (await sql`
      SELECT storage_id, MAX(storage_name) AS storage_name
      FROM orders
      WHERE storage_id IS NOT NULL AND status <> 'cancelled'
      GROUP BY 1
    `) as { storage_id: string; storage_name: string | null }[];

    const rows = (await sql`
      SELECT kind, storage_id, storage_name, size, service_name, amount, currency, status,
             ordered_at, picked_up_at, customer_email
      FROM orders
      WHERE ordered_at >= ${start} AND status <> 'cancelled'
        AND (${storageId}::text IS NULL OR storage_id = ${storageId})
      ORDER BY ordered_at DESC
      LIMIT 200
    `) as Record<string, any>[];

    const [sync] = (await sql`SELECT MAX(synced_at) AS at FROM orders`) as { at: string | null }[];

    const daily = Array.from({ length: days }, (_, i) => {
      const date = new Date(Date.parse(`${today}T00:00:00Z`) - (days - 1 - i) * 86_400_000).toISOString().slice(0, 10);
      const byStorage: Record<string, number> = {};
      for (const r of perDay) if (r.date === date) byStorage[r.storage_id] = Number(r.revenue);
      return { date, byStorage };
    });

    res.status(200).json({
      syncedAt: sync.at,
      periodDays: days,
      kpis: {
        ...kpis(totals.find((t) => t.current) ?? zero),
        prev: kpis(totals.find((t) => !t.current) ?? zero),
      },
      daily,
      byStorage: perStorage.map((r) => ({
        storageId: r.storage_id,
        name: storageName(r.storage_id || null, r.storage_name),
        revenue: Number(r.revenue),
        orders: Number(r.orders),
      })),
      storages: storages.map((r) => ({ storageId: r.storage_id, name: storageName(r.storage_id, r.storage_name) })),
      orders: rows.map((r) => ({
        orderedAt: r.ordered_at,
        pickedUpAt: r.picked_up_at,
        kind: r.kind,
        storageId: r.storage_id ?? '',
        name: storageName(r.storage_id, r.storage_name),
        size: r.size,
        serviceName: r.service_name,
        amount: r.amount == null ? null : Number(r.amount),
        currency: r.currency,
        status: r.status,
        email: r.customer_email,
      })),
    });
  } catch (err) {
    console.error('[api/admin/dashboard]', err instanceof Error ? err.message : 'error');
    res.status(500).json({ error: 'Erreur serveur' });
  }
}
