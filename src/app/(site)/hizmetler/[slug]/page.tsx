import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Globe } from "lucide-react";
import Footer from "@/components/Footer";
import ProjectGrid from "@/components/ProjectGrid";
import { company, phoneHref } from "@/lib/content";
import { listProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";
import { serviceDraft } from "@/lib/serviceDefaults";
import { SERVICE_ICONS } from "@/lib/serviceIcons";
import { getServiceBySlug, listServices, type ServiceRecord } from "@/lib/services";
import { parseBlocks, parseFaq } from "@/lib/serviceText";

// Hizmetler admin panelinden canlı yönetilir; sayfa derleme anında sabitlenmez.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

function findService(slug: string): ServiceRecord | null {
  const service = getServiceBySlug(decodeURIComponent(slug));
  return service && service.published ? service : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return { title: "Hizmet bulunamadı", robots: { index: false } };

  const title = service.nationwide ? `${service.title} – Türkiye Geneli Online Hizmet` : `${service.title} – Milas, Bodrum`;
  const url = `/hizmetler/${service.slug}`;
  return {
    title,
    description: service.description || undefined,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${title} | ${company.name}`, description: service.description || undefined },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const draft = serviceDraft(service.slug);
  const blocks = parseBlocks(service.detail || draft.detail);
  const faq = parseFaq(service.faq || draft.faq);
  const Icon = SERVICE_ICONS[service.icon] ?? SERVICE_ICONS.compass;
  const url = `${SITE_URL}/hizmetler/${service.slug}`;

  // Proje kategorisi hizmet başlığıyla aynı olan projeler bu hizmetin örnekleridir.
  const projects = listProjects({ onlyPublished: true })
    .filter((p) => p.category.trim().toLocaleLowerCase("tr") === service.title.trim().toLocaleLowerCase("tr"))
    .slice(0, 4);
  const others = listServices({ onlyPublished: true }).filter((s) => s.id !== service.id);

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      url,
      ...(service.description ? { description: service.description } : {}),
      provider: { "@id": `${SITE_URL}/#organization` },
      ...(service.nationwide
        ? { areaServed: { "@type": "Country", name: "Türkiye" }, availableChannel: { "@type": "ServiceChannel", name: "Online" } }
        : { areaServed: ["Milas", "Bodrum", "Muğla"] }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Hizmetlerimiz", item: `${SITE_URL}/#hizmetlerimiz` },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
  ];
  if (faq.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="flex-1">
        <article className="relative pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <nav aria-label="Sayfa yolu" className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <Link href="/" className="hover:text-ink transition-colors">
                Ana Sayfa
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/#hizmetlerimiz" className="hover:text-ink transition-colors">
                Hizmetlerimiz
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{service.title}</span>
            </nav>

            <header className="mt-8 max-w-3xl">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
              </span>
              {Boolean(service.nationwide) && (
                <p className="mt-6 flex w-fit items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-accent">
                  <Globe size={14} aria-hidden="true" /> Türkiye geneli · Online hizmet
                </p>
              )}
              <h1 className={`${service.nationwide ? "mt-4" : "mt-6"} text-3xl sm:text-5xl font-bold tracking-tight leading-tight`}>
                {service.title}
              </h1>
              {service.description && (
                <p className="mt-4 text-base sm:text-lg text-ink-muted">{service.description}</p>
              )}
            </header>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_20rem]">
              <div className="min-w-0">
                <div className="space-y-5 text-sm sm:text-base leading-relaxed text-ink-muted">
                  {blocks.map((block, i) =>
                    block.type === "heading" ? (
                      <h2 key={i} className="pt-4 text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                        {block.text}
                      </h2>
                    ) : block.type === "list" ? (
                      <ul key={i} className="space-y-3">
                        {block.items.map((item, j) => (
                          <li key={j} className="flex gap-3">
                            <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i}>{block.text}</p>
                    )
                  )}
                </div>

                {faq.length > 0 && (
                  <section className="mt-14">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">Sık sorulan sorular</h2>
                    <div className="mt-5 space-y-3">
                      {faq.map((f, i) => (
                        <details key={i} className="group glass rounded-2xl px-5 py-4">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                            {f.question}
                            <span
                              aria-hidden="true"
                              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-lg leading-none transition-transform group-open:rotate-45"
                            >
                              +
                            </span>
                          </summary>
                          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.answer}</p>
                        </details>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <aside className="h-fit space-y-5 lg:sticky lg:top-28">
                <div className="glass rounded-3xl p-6">
                  <h2 className="text-base font-semibold">{service.title} için teklif alın</h2>
                  <p className="mt-2 text-sm text-ink-muted">
                    İhtiyacınızı anlatın; size uygun çözümü ve teklifimizi iletelim.
                  </p>
                  <Link
                    href="/#iletisim"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-[#171717] hover:bg-accent transition-colors"
                  >
                    Teklif Al <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <a
                    href={phoneHref()}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-full glass px-5 py-3 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
                  >
                    {company.phone}
                  </a>
                </div>

                {others.length > 0 && (
                  <nav aria-label="Diğer hizmetler" className="glass rounded-3xl p-6">
                    <h2 className="text-base font-semibold">Diğer hizmetler</h2>
                    <ul className="mt-3 space-y-1">
                      {others.map((s) => (
                        <li key={s.id}>
                          <Link
                            href={`/hizmetler/${s.slug}`}
                            className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 -mx-3 text-sm text-ink-muted hover:bg-white/5 hover:text-ink transition-colors"
                          >
                            {s.title}
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </aside>
            </div>
          </div>
        </article>

        {projects.length > 0 && (
          <section className="pb-24 sm:pb-32">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{service.title} projelerimiz</h2>
                <Link
                  href="/projeler"
                  className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors"
                >
                  Tüm projeler <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-8">
                <ProjectGrid projects={projects} />
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
