import { nanoid } from "nanoid";
import db from "./db";
import { slugify } from "./slug";

export type ServiceRecord = {
  id: string;
  icon: string;
  title: string;
  description: string;
  /** Adres: /hizmetler/<slug>. Başlıktan üretilir, başlık değişince değişmez. */
  slug: string;
  /** Hizmet sayfasındaki uzun metin (bkz. serviceText.ts biçimi). Boşsa hazır taslak kullanılır. */
  detail: string;
  /** Sık sorulan sorular: "S: ..." ve "C: ..." satırları. */
  faq: string;
  /** 1 ise hizmet yalnızca bölgede değil, Türkiye geneline online sunulur. */
  nationwide: number;
  sort_order: number;
  published: number;
  created_at: string;
};

export function listServices(opts: { onlyPublished?: boolean } = {}): ServiceRecord[] {
  const rows = opts.onlyPublished
    ? db
        .prepare("SELECT * FROM services WHERE published = 1 ORDER BY sort_order ASC")
        .all()
    : db.prepare("SELECT * FROM services ORDER BY sort_order ASC").all();
  return rows as ServiceRecord[];
}

export function getService(id: string): ServiceRecord | null {
  const row = db.prepare("SELECT * FROM services WHERE id = ?").get(id);
  return (row as ServiceRecord) ?? null;
}

export function getServiceBySlug(slug: string): ServiceRecord | null {
  const row = db.prepare("SELECT * FROM services WHERE slug = ?").get(slug);
  return (row as ServiceRecord) ?? null;
}

function uniqueServiceSlug(title: string): string {
  const base = slugify(title) || "hizmet";
  let slug = base;
  for (let n = 2; getServiceBySlug(slug); n++) slug = `${base}-${n}`;
  return slug;
}

export type ServiceInput = {
  icon: string;
  title: string;
  description: string;
  detail: string;
  faq: string;
  nationwide: boolean;
  published: boolean;
};

export function createService(input: ServiceInput): ServiceRecord {
  const id = nanoid();
  const maxOrder = db.prepare("SELECT MAX(sort_order) as m FROM services").get() as {
    m: number | null;
  };
  const sortOrder = (maxOrder.m ?? -1) + 1;

  db.prepare(
    `INSERT INTO services (id, icon, title, description, slug, detail, faq, nationwide, sort_order, published)
     VALUES (@id, @icon, @title, @description, @slug, @detail, @faq, @nationwide, @sort_order, @published)`
  ).run({
    id,
    icon: input.icon,
    title: input.title,
    description: input.description,
    slug: uniqueServiceSlug(input.title),
    detail: input.detail,
    faq: input.faq,
    nationwide: input.nationwide ? 1 : 0,
    sort_order: sortOrder,
    published: input.published ? 1 : 0,
  });

  return getService(id)!;
}

export function updateService(id: string, input: ServiceInput): ServiceRecord | null {
  const existing = getService(id);
  if (!existing) return null;

  db.prepare(
    `UPDATE services SET icon = @icon, title = @title, description = @description,
       detail = @detail, faq = @faq, nationwide = @nationwide, published = @published
     WHERE id = @id`
  ).run({
    id,
    icon: input.icon,
    title: input.title,
    description: input.description,
    detail: input.detail,
    faq: input.faq,
    nationwide: input.nationwide ? 1 : 0,
    published: input.published ? 1 : 0,
  });

  return getService(id);
}

export function deleteService(id: string): void {
  db.prepare("DELETE FROM services WHERE id = ?").run(id);
}

export function reorderServices(orderedIds: string[]): void {
  const update = db.prepare("UPDATE services SET sort_order = ? WHERE id = ?");
  const tx = db.transaction((ids: string[]) => {
    ids.forEach((id, index) => update.run(index, id));
  });
  tx(orderedIds);
}
