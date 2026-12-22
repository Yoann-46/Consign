// Vercel Serverless Function — /api/admin/prospection
// Protected by middleware.ts (Basic Auth). CRUD for the sales prospecting map
// (page /admin/prospection): locations negotiated with shops + installed lockers.
//
//   GET    /api/admin/prospection                → { items, couleurs }
//   POST   /api/admin/prospection                → create (JSON body)
//   PUT    /api/admin/prospection?id=<id>        → update (JSON body, partial allowed)
//   PUT    /api/admin/prospection?bulk=1         → { ids: number[], couleur } recolor several
//   PUT    /api/admin/prospection?couleurs=1     → { noms: string[10] } rename the colors
//   DELETE /api/admin/prospection?id=<id>        → delete
//
// Each location has a pin color (index 0-9, palette defined in the page).
// Color names are shared in table prospection_couleurs. The old `statut`
// column is kept (not shown anymore) so no data is lost.
//
// Self-contained on purpose — see api/cron/snapshot-lockers.ts for why.

import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

interface VercelRequest {
  method?: string;
  query: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponse {
  status(code: number): VercelResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

const STATUTS = ['en_cours', 'valide', 'installe'] as const;
const NB_COULEURS = 10;
// Default color names (index = palette position in the page).
const NOMS_DEFAUT = ['Rouge', 'En cours', 'Jaune', 'Validé', 'Turquoise', 'Installé', 'Bleu marine', 'Violet', 'Fuchsia', 'Marron'];
type Statut = (typeof STATUTS)[number];

interface Prospect {
  nom: string;
  adresse: string;
  lat: number;
  lng: number;
  statut: Statut;
  couleur: number;
  contact_nom: string;
  contact_tel: string;
  note: string;
  proprio_ok: string;
  place: string;
}

// v3: two qualification attributes ('' = not filled in yet).
const PROPRIO_OK = ['', 'oui', 'peut_etre', 'non'];
const PLACE = ['', 'oui', 'a_visiter', 'non'];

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
  const existing = (await sql`SELECT to_regclass('public.prospects') AS t`) as { t: string | null }[];
  const isNew = !existing[0]?.t;
  await sql`
    CREATE TABLE IF NOT EXISTS prospects (
      id SERIAL PRIMARY KEY,
      nom TEXT NOT NULL,
      adresse TEXT NOT NULL,
      lat DOUBLE PRECISION NOT NULL,
      lng DOUBLE PRECISION NOT NULL,
      statut TEXT NOT NULL DEFAULT 'en_cours',
      contact_nom TEXT NOT NULL DEFAULT '',
      contact_tel TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  if (isNew) {
    // Seed with the first installed locker, only when the table is first created.
    await sql`
      INSERT INTO prospects (nom, adresse, lat, lng, statut)
      VALUES ('Consign — Rue de Cléry', '67 Rue de Cléry 75002 Paris', 48.869062, 2.349638, 'installe')
    `;
  }
  // v2: pin colors. Existing rows inherit a color from their status.
  await sql`ALTER TABLE prospects ADD COLUMN IF NOT EXISTS couleur INTEGER`;
  await sql`
    UPDATE prospects SET couleur = CASE statut WHEN 'installe' THEN 5 WHEN 'valide' THEN 3 ELSE 1 END
    WHERE couleur IS NULL
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS prospection_couleurs (
      idx INTEGER PRIMARY KEY,
      nom TEXT NOT NULL
    )
  `;
  for (let i = 0; i < NB_COULEURS; i++) {
    await sql`INSERT INTO prospection_couleurs (idx, nom) VALUES (${i}, ${NOMS_DEFAUT[i]}) ON CONFLICT (idx) DO NOTHING`;
  }
  await sql`ALTER TABLE prospects ADD COLUMN IF NOT EXISTS proprio_ok TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE prospects ADD COLUMN IF NOT EXISTS place TEXT NOT NULL DEFAULT ''`;
  tableReady = true;
}

function str(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function parseBody(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === 'object') return raw as Record<string, unknown>;
  if (typeof raw === 'string' && raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {
      /* fall through */
    }
  }
  return {};
}

// Returns a validated full record, or an error message.
function validate(input: Record<string, unknown>): Prospect | string {
  const nom = str(input.nom, 200);
  const adresse = str(input.adresse, 300);
  const lat = Number(input.lat);
  const lng = Number(input.lng);
  const statut = (str(input.statut, 20) || 'en_cours') as Statut;
  const couleur = input.couleur == null || input.couleur === '' ? 1 : Number(input.couleur);
  if (!nom) return 'Le nom du commerce est obligatoire.';
  if (!adresse) return "L'adresse est obligatoire.";
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return "Position introuvable : choisis l'adresse dans la liste proposée.";
  }
  if (!STATUTS.includes(statut)) return 'Statut invalide.';
  if (!Number.isInteger(couleur) || couleur < 0 || couleur >= NB_COULEURS) return 'Couleur invalide.';
  const proprio_ok = str(input.proprio_ok, 20);
  const place = str(input.place, 20);
  if (!PROPRIO_OK.includes(proprio_ok)) return 'Validation du propriétaire invalide.';
  if (!PLACE.includes(place)) return 'Valeur « place » invalide.';
  return {
    nom,
    adresse,
    lat,
    lng,
    statut,
    couleur,
    contact_nom: str(input.contact_nom, 200),
    contact_tel: str(input.contact_tel, 50),
    note: str(input.note, 2000),
    proprio_ok,
    place,
  };
}

function flag(req: VercelRequest, name: string): boolean {
  return req.query[name] != null;
}

function getId(req: VercelRequest): number | null {
  const raw = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  const method = (req.method ?? 'GET').toUpperCase();

  try {
    const sql = getSql();
    await ensureTable(sql);

    if (method === 'GET') {
      const rows = await sql`
        SELECT id, nom, adresse, lat, lng, statut, couleur, contact_nom, contact_tel, note, proprio_ok, place, created_at, updated_at
        FROM prospects
        ORDER BY updated_at DESC
      `;
      const couleurs = await sql`SELECT idx, nom FROM prospection_couleurs ORDER BY idx`;
      res.status(200).json({ items: rows, couleurs });
      return;
    }

    if (method === 'POST') {
      const p = validate(parseBody(req.body));
      if (typeof p === 'string') {
        res.status(400).json({ error: p });
        return;
      }
      const rows = await sql`
        INSERT INTO prospects (nom, adresse, lat, lng, statut, couleur, contact_nom, contact_tel, note, proprio_ok, place)
        VALUES (${p.nom}, ${p.adresse}, ${p.lat}, ${p.lng}, ${p.statut}, ${p.couleur}, ${p.contact_nom}, ${p.contact_tel}, ${p.note}, ${p.proprio_ok}, ${p.place})
        RETURNING *
      `;
      res.status(201).json({ item: rows[0] });
      return;
    }

    if ((method === 'PUT' || method === 'PATCH') && flag(req, 'couleurs')) {
      const noms = parseBody(req.body).noms;
      if (!Array.isArray(noms) || noms.length !== NB_COULEURS) {
        res.status(400).json({ error: 'Il faut 10 noms de couleur.' });
        return;
      }
      for (let i = 0; i < NB_COULEURS; i++) {
        const nom = str(noms[i], 60) || NOMS_DEFAUT[i];
        await sql`UPDATE prospection_couleurs SET nom = ${nom} WHERE idx = ${i}`;
      }
      const couleurs = await sql`SELECT idx, nom FROM prospection_couleurs ORDER BY idx`;
      res.status(200).json({ couleurs });
      return;
    }

    if ((method === 'PUT' || method === 'PATCH') && flag(req, 'bulk')) {
      const body = parseBody(req.body);
      const couleur = Number(body.couleur);
      const ids = Array.isArray(body.ids)
        ? body.ids.map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 1000)
        : [];
      if (!Number.isInteger(couleur) || couleur < 0 || couleur >= NB_COULEURS) {
        res.status(400).json({ error: 'Couleur invalide.' });
        return;
      }
      if (!ids.length) {
        res.status(400).json({ error: 'Aucun emplacement sélectionné.' });
        return;
      }
      const rows = await sql`
        UPDATE prospects SET couleur = ${couleur}, updated_at = now()
        WHERE id = ANY(${ids}::int[])
        RETURNING *
      `;
      res.status(200).json({ items: rows });
      return;
    }

    if (method === 'PUT' || method === 'PATCH') {
      const id = getId(req);
      if (!id) {
        res.status(400).json({ error: 'id manquant' });
        return;
      }
      const current = (await sql`SELECT * FROM prospects WHERE id = ${id}`) as Record<string, unknown>[];
      if (!current[0]) {
        res.status(404).json({ error: 'Emplacement introuvable' });
        return;
      }
      // Partial update: merge the body over the current record, then validate.
      const p = validate({ ...current[0], ...parseBody(req.body) });
      if (typeof p === 'string') {
        res.status(400).json({ error: p });
        return;
      }
      const rows = await sql`
        UPDATE prospects SET
          nom = ${p.nom}, adresse = ${p.adresse}, lat = ${p.lat}, lng = ${p.lng},
          statut = ${p.statut}, couleur = ${p.couleur}, contact_nom = ${p.contact_nom}, contact_tel = ${p.contact_tel},
          note = ${p.note}, proprio_ok = ${p.proprio_ok}, place = ${p.place}, updated_at = now()
        WHERE id = ${id}
        RETURNING *
      `;
      res.status(200).json({ item: rows[0] });
      return;
    }

    if (method === 'DELETE') {
      const id = getId(req);
      if (!id) {
        res.status(400).json({ error: 'id manquant' });
        return;
      }
      await sql`DELETE FROM prospects WHERE id = ${id}`;
      res.status(200).json({ ok: true });
      return;
    }

    res.setHeader('Allow', 'GET, POST, PUT, PATCH, DELETE');
    res.status(405).json({ error: 'Méthode non autorisée' });
  } catch (err) {
    console.error('[api/admin/prospection]', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
}
