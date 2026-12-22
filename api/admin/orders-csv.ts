// Vercel Serverless Function — GET /api/admin/orders.csv?days=30&location=sentier
// (rewrite in vercel.json). Protected by middleware.ts (Basic Auth).
// Excel-friendly export: `;` separator, UTF-8 with BOM, Paris time.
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
  send(body: string): void;
}

const STATUS: Record<string, string> = {
  in_progress: 'En cours',
  picked_up: 'Récupérée',
  unknown: 'À vérifier',
};
const SIZE: Record<string, string> = { M: 'Moyen', L: 'Grand' };

const dateFmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: '2-digit', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' });

// "1 day" → "1 jour", "4 hours" → "4 h"
function duration(name: string | null): string {
  return (name ?? '')
    .replace(/(\d+)\s*hours?\b/i, '$1 h')
    .replace(/(\d+)\s*days?\b/i, (_, n) => `${n} ${Number(n) > 1 ? 'jours' : 'jour'}`);
}

function cell(value: unknown): string {
  let s = value == null ? '' : String(value);
  // Empêche Excel d'interpréter une valeur saisie par un client comme une formule.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  const days = getDays(req);
  const storageId = getStorageId(req);

  try {
    const sql = getSql();
    await ensureTable(sql);

    const rows = (await sql`
      SELECT kind, storage_id, storage_name, locker, size, service_name, amount, currency, status,
             ordered_at, picked_up_at, customer_email
      FROM orders
      WHERE ordered_at >= (date_trunc('day', now() AT TIME ZONE 'Europe/Paris')
                           - make_interval(days => ${days - 1}::int)) AT TIME ZONE 'Europe/Paris'
        AND status <> 'cancelled'
        AND (${storageId}::text IS NULL OR storage_id = ${storageId})
      ORDER BY ordered_at DESC
    `) as Record<string, any>[];

    const header = ['Date', 'Heure', 'Type', 'Emplacement', 'Casier', 'Taille', 'Durée', 'Montant', 'Devise', 'Statut', 'Date de récupération', 'Heure de récupération', 'E-mail client'];
    const lines = rows.map((r) => {
      const ordered = new Date(r.ordered_at);
      const pickedUp = r.picked_up_at ? new Date(r.picked_up_at) : null;
      return [
        dateFmt.format(ordered),
        timeFmt.format(ordered),
        r.kind === 'overdue_fee' ? 'Dépassement' : 'Location',
        storageName(r.storage_id, r.storage_name),
        r.locker,
        SIZE[r.size] ?? r.size,
        duration(r.service_name),
        r.amount == null ? '' : Number(r.amount).toFixed(2).replace('.', ','),
        r.currency,
        STATUS[r.status] ?? r.status,
        pickedUp ? dateFmt.format(pickedUp) : '',
        pickedUp ? timeFmt.format(pickedUp) : '',
        r.customer_email,
      ].map(cell).join(';');
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="commandes-consign-${days}j.csv"`);
    res.status(200).send('\ufeff' + [header.join(';'), ...lines].join('\r\n') + '\r\n');
  } catch (err) {
    console.error('[api/admin/orders.csv]', err instanceof Error ? err.message : 'error');
    res.status(500).send('Erreur serveur');
  }
}
