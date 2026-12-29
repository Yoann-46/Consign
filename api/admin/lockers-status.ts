// Vercel Serverless Function — GET /api/admin/lockers-status
// Protected by middleware.ts (Basic Auth). Latest locker state, as shown in
// BION > Monitoring.
//
// Table `locker_status` : une ligne par locker, remplie par le lecteur
// `consign-orders-sync` du VPS. Le site ne fait que la lire
// (contrat : docs/backoffice-spec.md).
//
// Self-contained on purpose — see api/cron/snapshot-lockers.ts for why.

import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

interface VercelRequest {
  method?: string;
}

interface VercelResponse {
  status(code: number): VercelResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

let sqlClient: NeonQueryFunction<false, false> | null = null;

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

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const rows = (await getSql()`
      SELECT storage_id, storage_name, online, last_online_at, pos_ok, scanner_ok, kiosk_ok,
             operational_mode, uptime_7d, uptime_days, synced_at
      FROM locker_status
      ORDER BY storage_id::int
    `) as Record<string, any>[];
    res.status(200).json({
      lockers: rows.map((r) => ({
        storageId: r.storage_id,
        name: r.storage_name,
        online: r.online,
        lastOnlineAt: r.last_online_at,
        posOk: r.pos_ok,
        scannerOk: r.scanner_ok,
        kioskOk: r.kiosk_ok,
        operationalMode: r.operational_mode,
        uptime7d: r.uptime_7d == null ? null : Number(r.uptime_7d),
        uptimeDays: r.uptime_days ?? [],
        syncedAt: r.synced_at,
      })),
    });
  } catch (err) {
    // 42P01 : la table n'existe pas encore, le lecteur n'a jamais écrit d'état.
    if ((err as { code?: string }).code === '42P01') {
      res.status(200).json({ lockers: [] });
      return;
    }
    console.error('[api/admin/lockers-status]', err instanceof Error ? err.message : 'error');
    res.status(500).json({ error: 'Erreur serveur' });
  }
}
