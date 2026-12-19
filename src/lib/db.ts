import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";
import { slugify } from "./slug";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, "saggplus.db");

declare global {
  var __saggplusDb: Database.Database | undefined;
}

const db = global.__saggplusDb ?? new Database(dbPath);
if (process.env.NODE_ENV !== "production") global.__saggplusDb = db;

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL DEFAULT '',
    year TEXT NOT NULL DEFAULT '',
    summary TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    images TEXT NOT NULL DEFAULT '[]',
    sort_order INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS contact_submissions (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    is_read INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    icon TEXT NOT NULL DEFAULT 'compass',
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS team_members (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT NOT NULL DEFAULT '',
    photo TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    hero_image TEXT NOT NULL DEFAULT '/hero.jpg',
    announcement_enabled INTEGER NOT NULL DEFAULT 0,
    announcement_text TEXT NOT NULL DEFAULT ''
  );

  INSERT OR IGNORE INTO site_settings (id, hero_image, announcement_enabled, announcement_text)
  VALUES (1, '/hero.jpg', 0, '');

  CREATE TABLE IF NOT EXISTS internship_applications (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    school TEXT NOT NULL DEFAULT '',
    department TEXT NOT NULL DEFAULT '',
    term TEXT NOT NULL DEFAULT '',
    internship_type TEXT NOT NULL DEFAULT '',
    required_duration TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    is_read INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'beklemede'
  );

  -- akustik.saggplus.com kullanıcıları. Zamanlar ISO 8601 (UTC) metnidir.
  -- Demo hesabında süre ilk girişte başlar: first_login_at ve expires_at o anda
  -- yazılır. Süre dolunca ya da hesap iptal edilince password_hash silinir.
  CREATE TABLE IF NOT EXISTS akustik_users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL DEFAULT '',
    kind TEXT NOT NULL DEFAULT 'demo',
    note TEXT NOT NULL DEFAULT '',
    session_version INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    first_login_at TEXT,
    last_login_at TEXT,
    expires_at TEXT,
    revoked_at TEXT,
    revoke_reason TEXT NOT NULL DEFAULT ''
  );
`);

const internshipColumns = db
  .prepare("PRAGMA table_info(internship_applications)")
  .all() as { name: string }[];
if (!internshipColumns.some((c) => c.name === "status")) {
  db.exec(
    "ALTER TABLE internship_applications ADD COLUMN status TEXT NOT NULL DEFAULT 'beklemede'"
  );
}

// Hizmet sayfaları (/hizmetler/<slug>) için sonradan eklenen sütunlar.
const serviceColumns = (db.prepare("PRAGMA table_info(services)").all() as { name: string }[]).map(
  (c) => c.name
);
if (!serviceColumns.includes("slug")) db.exec("ALTER TABLE services ADD COLUMN slug TEXT NOT NULL DEFAULT ''");
if (!serviceColumns.includes("detail")) db.exec("ALTER TABLE services ADD COLUMN detail TEXT NOT NULL DEFAULT ''");
if (!serviceColumns.includes("faq")) db.exec("ALTER TABLE services ADD COLUMN faq TEXT NOT NULL DEFAULT ''");

// Adresi olmayan hizmetlere başlıktan bir kez adres üretilir.
const slugless = db.prepare("SELECT id, title FROM services WHERE slug = ''").all() as {
  id: string;
  title: string;
}[];
if (slugless.length > 0) {
  const taken = new Set(
    (db.prepare("SELECT slug FROM services WHERE slug != ''").all() as { slug: string }[]).map((r) => r.slug)
  );
  const setSlug = db.prepare("UPDATE services SET slug = ? WHERE id = ?");
  for (const row of slugless) {
    const base = slugify(row.title) || "hizmet";
    let slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    taken.add(slug);
    setSlug.run(slug, row.id);
  }
}

// Türkiye geneline online sunulan hizmetler. Sütun ilk eklendiğinde bilinen iki
// hizmet işaretlenir; sonrası panelden yönetilir.
if (!serviceColumns.includes("nationwide")) {
  db.exec("ALTER TABLE services ADD COLUMN nationwide INTEGER NOT NULL DEFAULT 0");
  db.exec("UPDATE services SET nationwide = 1 WHERE slug IN ('akustik-rapor', 'ui-ux-design')");
}

export default db;

// Google Analytics ölçüm kimliği (yönetim panelinden girilir).
const settingsColumns = (db.prepare("PRAGMA table_info(site_settings)").all() as { name: string }[]).map(
  (c) => c.name
);
if (!settingsColumns.includes("ga_id")) {
  db.exec("ALTER TABLE site_settings ADD COLUMN ga_id TEXT NOT NULL DEFAULT ''");
}
