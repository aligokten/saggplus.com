import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, MapPin } from "lucide-react";
import Footer from "@/components/Footer";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectGrid from "@/components/ProjectGrid";
import { company } from "@/lib/content";
import { getProjectBySlug, listRelatedProjects, type Project } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";

// Projeler admin panelinden canlı yönetilir; sayfa derleme anında sabitlenmez.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

function findProject(slug: string): Project | null {
  const project = getProjectBySlug(decodeURIComponent(slug));
  return project && project.published ? project : null;
}

function metaDescription(p: Project): string {
  const raw = (p.summary || p.description).replace(/\s+/g, " ").trim();
  const text = raw && !/[.!?…]$/.test(raw) ? `${raw}.` : raw;
  const place = [p.location, p.year].filter(Boolean).join(", ");
  const full = [text, place && `${p.category} – ${place}.`].filter(Boolean).join(" ");
  return full.length > 160 ? `${full.slice(0, 157).trimEnd()}…` : full;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: "Proje bulunamadı", robots: { index: false } };

  const title = [project.title, project.location].filter(Boolean).join(" – ");
  const description = metaDescription(project);
  const url = `/projeler/${project.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${title} | ${company.name}`,
      description,
      ...(project.images[0] ? { images: [{ url: project.images[0], alt: project.title }] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const related = listRelatedProjects(project, 4);
  const url = `${SITE_URL}/projeler/${project.slug}`;
  const paragraphs = (project.description || project.summary)
    .split(/\n\s*\n|\n/)
    .map((t) => t.trim())
    .filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      url,
      description: metaDescription(project),
      genre: project.category,
      ...(project.year ? { dateCreated: project.year } : {}),
      ...(project.location ? { contentLocation: { "@type": "Place", name: project.location } } : {}),
      image: project.images.map((src) => `${SITE_URL}${src}`),
      creator: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Projeler", item: `${SITE_URL}/projeler` },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
  ];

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
              <Link href="/projeler" className="hover:text-ink transition-colors">
                Projeler
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{project.title}</span>
            </nav>

            <header className="mt-6 max-w-3xl">
              {project.category && (
                <span className="inline-block rounded-full glass px-3 py-1 text-xs font-medium text-accent">
                  {project.category}
                </span>
              )}
              <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                {project.title}
              </h1>
              {project.summary && (
                <p className="mt-4 text-base sm:text-lg text-ink-muted">{project.summary}</p>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
                {project.location && (
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} className="text-accent" aria-hidden="true" />
                    {project.location}
                  </span>
                )}
                {project.year && (
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={15} className="text-accent" aria-hidden="true" />
                    {project.year}
                  </span>
                )}
              </div>
            </header>

            <div className="mt-10">
              <ProjectGallery images={project.images} title={project.title} />
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_20rem]">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">Proje hakkında</h2>
                <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                  {paragraphs.map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
              </div>

              <aside className="glass rounded-3xl p-6 h-fit">
                <h2 className="text-base font-semibold">Benzer bir proje mi düşünüyorsunuz?</h2>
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
                  href={`tel:${company.phone.replace(/\s+/g, "")}`}
                  className="mt-3 inline-flex w-full items-center justify-center rounded-full glass px-5 py-3 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
                >
                  {company.phone}
                </a>
              </aside>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="pb-24 sm:pb-32">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Diğer projeler</h2>
                <Link
                  href="/projeler"
                  className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors"
                >
                  <ArrowLeft size={15} aria-hidden="true" /> Tüm projeler
                </Link>
              </div>
              <div className="mt-8">
                <ProjectGrid projects={related} />
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
