import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Particles from "@/components/Particles";
import { Icon } from "@/components/icons";
import { caseDetails, getCase } from "@/lib/cases";
import { caseStudies } from "@/lib/content";
import { whatsappLink } from "@/lib/pricing";
import { SITE_URL, breadcrumbLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseDetails.map((d) => ({ slug: d.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  const { study, detail } = c;
  return {
    title: detail.metaTitle,
    description: detail.description,
    alternates: { canonical: `/realisations/${detail.slug}` },
    openGraph: {
      title: `${study.title} — étude de cas | Artgon MEDIA`,
      description: detail.description,
      url: `/realisations/${detail.slug}`,
      type: "article",
      ...(study.image ? { images: [{ url: study.image }] } : {}),
    },
  };
}

export default async function CasePage({ params }: Props) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const { study, detail } = c;
  const url = `${SITE_URL}/realisations/${detail.slug}`;
  const others = caseStudies.filter((o) => o.slug !== study.slug);

  const workLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: `${study.title} — ${study.cat}`,
    description: detail.description,
    url,
    creator: { "@id": `${SITE_URL}/#organization` },
    keywords: study.tags.join(", "),
    ...(study.image ? { image: `${SITE_URL}${study.image}` } : {}),
    ...(study.url ? { sameAs: study.url } : {}),
  };
  const crumbs = breadcrumbLd([
    { name: "Accueil", url: "/" },
    { name: "Réalisations", url: "/realisations" },
    { name: study.title, url: `/realisations/${detail.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([workLd, crumbs]) }}
      />

      <section className="bg-night-gradient relative overflow-hidden pt-32 pb-16 text-white sm:pt-40 sm:pb-20">
        <Particles />
        <div className="container-x relative z-10 max-w-4xl">
          <nav aria-label="Fil d'Ariane" className="text-sm text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="-my-2 inline-block py-2 hover:text-teal-light">Accueil</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/realisations" className="-my-2 inline-block py-2 hover:text-teal-light">Réalisations</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/80">{study.title}</li>
            </ol>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-teal-light">
              <span className="h-px w-6 bg-current" aria-hidden />
              Étude de cas · {study.cat}
            </span>
            {study.status ? (
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85">{study.status}</span>
            ) : null}
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.1rem,5.4vw,3.7rem)] font-bold leading-[1.06] tracking-tight">
            {study.title}
          </h1>
          <p className="mt-3 text-sm text-white/65">{study.context}</p>
          <p className="mt-6 max-w-3xl text-[0.95rem] leading-relaxed text-white/80 sm:text-base">{study.desc}</p>
          {study.url ? (
            <a
              href={study.url}
              target="_blank"
              rel="noopener"
              className="btn-sweep mt-8 inline-flex items-center gap-2 rounded-lg bg-teal-brand px-7 py-4 text-sm font-bold text-night"
            >
              Voir le site en ligne <Icon name="arrow-up-right" className="h-5 w-5" />
            </a>
          ) : null}
        </div>
      </section>

      {study.image ? (
        <section className="container-x -mt-8 max-w-5xl sm:-mt-10">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_70px_rgba(13,12,34,0.18)] ring-1 ring-line">
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="flex-1 truncate px-3 text-center text-[0.7rem] text-mute">
                {study.url ? study.url.replace(/^https?:\/\//, "") : study.cat}
              </span>
            </div>
            <div className="relative aspect-[16/10]">
              <Image
                src={study.image}
                alt={`Aperçu du projet ${study.title}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-14 sm:py-20">
        <div className="container-x grid max-w-5xl gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-[1.7rem]">Le besoin</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{detail.besoin}</p>

            <h2 className="mt-12 font-display text-2xl font-bold text-ink sm:text-[1.7rem]">Ce que nous avons réalisé</h2>
            <ul className="mt-5 space-y-3">
              {detail.realise.map((r) => (
                <li key={r} className="flex items-start gap-3 leading-relaxed text-ink-soft">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-teal-brand" strokeWidth={2.25} />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-mute">Technologies</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {study.tags.map((t) => (
                  <li key={t} className="rounded-full bg-violet-pale px-3 py-1 text-sm font-semibold text-violet-brand">{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-mute">Services associés</h2>
              <ul className="mt-4 space-y-1">
                {detail.services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-violet-brand hover:text-teal-dark">
                      {s.label} <Icon name="arrow" className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <div className="bg-night-gradient relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-12">
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
              Un projet <em className="accent text-teal-brand">similaire</em> ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-[0.95rem]">
              Devis gratuit, réponse sous 2 h en heures ouvrables.
            </p>
            <a
              href={whatsappLink(`Bonjour Artgon MEDIA, j'ai vu votre réalisation ${study.title} et j'ai un projet similaire.`)}
              target="_blank"
              rel="noopener"
              className="btn-sweep mt-8 inline-block rounded-lg bg-teal-brand px-8 py-4 text-sm font-bold text-night"
            >
              En parler sur WhatsApp
            </a>
          </div>

          <h2 className="mt-16 text-center font-display text-2xl font-bold text-ink">Autres réalisations</h2>
          <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/realisations/${o.slug}`}
                className="group rounded-2xl border border-line bg-white p-5 transition-colors hover:border-violet-brand/30 hover:bg-violet-pale/60"
              >
                <span className="text-xs font-semibold text-teal-dark">{o.cat}</span>
                <span className="mt-1 flex items-center justify-between gap-3 font-display text-lg font-semibold text-ink">
                  {o.title}
                  <Icon name="arrow-up-right" className="h-5 w-5 shrink-0 text-violet-brand" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
