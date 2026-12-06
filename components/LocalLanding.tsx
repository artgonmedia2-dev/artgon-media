import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import Particles from "@/components/Particles";
import Prose from "@/components/Prose";
import { Icon } from "@/components/icons";
import { caseStudies } from "@/lib/content";
import { agencePage, servicePages, type LocalPage } from "@/lib/local";
import { company, whatsappLink } from "@/lib/pricing";
import { SITE_URL, breadcrumbLd, faqLd } from "@/lib/seo";

/** Page locale « Nador » (agence ou service) : réponse directe, contenu, cas, FAQ. */
export default function LocalLanding({ page }: { page: LocalPage }) {
  const url = `${SITE_URL}${page.path}`;
  const isService = page.path.startsWith("/services/");
  const cases = page.cases
    .map((t) => caseStudies.find((c) => c.title === t))
    .filter((c): c is (typeof caseStudies)[number] => Boolean(c));
  const others = [agencePage, ...servicePages].filter((p) => p.slug !== page.slug);
  const wa = whatsappLink(`Bonjour Artgon MEDIA, je vous contacte depuis la page « ${page.h1} ».`);

  const crumbs = isService
    ? [
        { name: "Accueil", url: "/" },
        { name: "Agence web à Nador", url: agencePage.path },
        { name: page.h1, url: page.path },
      ]
    : [
        { name: "Accueil", url: "/" },
        { name: page.h1, url: page.path },
      ];

  const mainLd = isService
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.h1,
        serviceType: page.serviceType,
        description: page.description,
        url,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: [
          { "@type": "City", name: "Nador" },
          { "@type": "AdministrativeArea", name: "Région de l'Oriental" },
        ],
        offers: page.priceFrom
          ? {
              "@type": "Offer",
              priceCurrency: "MAD",
              price: page.priceFrom,
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: page.priceFrom,
                priceCurrency: "MAD",
              },
              url: `${SITE_URL}/tarifs`,
            }
          : undefined,
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: page.h1,
        description: page.description,
        url,
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "fr",
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([mainLd, breadcrumbLd(crumbs), faqLd(page.faq)]),
        }}
      />

      {/* En-tête */}
      <section className="bg-night-gradient relative overflow-hidden pt-32 pb-16 text-white sm:pt-40 sm:pb-20">
        <Particles />
        <div className="container-x relative z-10 max-w-4xl">
          <nav aria-label="Fil d'Ariane" className="text-sm text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.slice(0, -1).map((c) => (
                <li key={c.url} className="flex items-center gap-2">
                  <Link href={c.url} className="-my-2 inline-block py-2 transition-colors hover:text-teal-light">
                    {c.name}
                  </Link>
                  <span aria-hidden>/</span>
                </li>
              ))}
              <li aria-current="page" className="text-white/80">
                {page.name}
              </li>
            </ol>
          </nav>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-light">
            <span className="h-px w-6 bg-current" aria-hidden />
            {page.eyebrow}
          </span>
          <h1 className="mt-4 font-display text-[clamp(2.1rem,5.4vw,3.7rem)] font-bold leading-[1.06] tracking-tight">
            {page.h1}
          </h1>
          <p className="mt-6 max-w-3xl text-[0.95rem] leading-relaxed text-white/80 sm:text-base">
            {page.answer}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              className="btn-sweep rounded-lg bg-teal-brand px-7 py-4 text-center text-sm font-bold text-night shadow-[0_16px_40px_rgba(69,196,187,0.35)]"
            >
              {page.cta}
            </a>
            <Link
              href={page.forfait ? `/tarifs#${page.forfait}` : "/tarifs"}
              className="rounded-lg border border-white/30 px-7 py-4 text-center text-sm font-bold text-white transition-all hover:-translate-y-1 hover:border-white hover:bg-white/5"
            >
              Voir les tarifs
            </Link>
          </div>
        </div>
      </section>

      {/* Fiche rapide */}
      <section className="pt-12 sm:pt-16">
        <dl className="container-x grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {page.facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-line bg-white p-4 sm:p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-mute">{f.label}</dt>
              <dd className="mt-2 font-display text-sm font-semibold text-ink sm:text-base">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Contenu */}
      <article className="py-10 sm:py-14">
        <div className="container-x max-w-3xl">
          <Prose source={page.body} />
        </div>
      </article>

      {/* Réalisations */}
      {cases.length > 0 && (
        <section className="bg-cloud py-14 sm:py-20">
          <div className="container-x">
            <h2 className="text-center font-display text-[clamp(1.6rem,3.2vw,2.2rem)] font-bold text-ink">
              Quelques réalisations
            </h2>
            <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => (
                <article key={c.title} className="overflow-hidden rounded-2xl border border-line bg-white">
                  {c.image ? (
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={c.image}
                        alt={`Aperçu du projet ${c.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : null}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      <Link href={`/realisations/${c.slug}`} className="hover:text-violet-brand">
                        {c.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs text-mute">{c.context}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.desc}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-8 text-center">
              <Link
                href="/realisations"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-violet-brand hover:text-teal-dark"
              >
                Toutes nos réalisations <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </section>
      )}

      <Faq items={page.faq} eyebrow="Questions fréquentes" title={`${page.h1} : vos questions`} />

      {/* Appel à l'action + autres pages */}
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <div className="bg-night-gradient relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-12">
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
              Parlons de votre projet à <em className="accent text-teal-brand">Nador</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-[0.95rem]">
              {company.address}. Devis gratuit, réponse sous 2 h en heures ouvrables.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={wa}
                target="_blank"
                rel="noopener"
                className="btn-sweep inline-block rounded-lg bg-teal-brand px-8 py-4 text-sm font-bold text-night"
              >
                WhatsApp {company.phone}
              </a>
              <Link
                href="/contact"
                className="inline-block rounded-lg border border-white/30 px-8 py-4 text-sm font-bold text-white hover:border-white"
              >
                Formulaire de contact
              </Link>
            </div>
          </div>

          <h2 className="mt-16 text-center font-display text-2xl font-bold text-ink">À voir aussi</h2>
          <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={o.path}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-violet-brand/30 hover:bg-violet-pale/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-violet-brand ring-1 ring-line">
                  <Icon name={o.icon} className="h-5 w-5" />
                </span>
                <span className="flex-1 font-display text-base font-semibold text-ink">{o.h1}</span>
                <Icon name="arrow-up-right" className="h-5 w-5 shrink-0 text-violet-brand" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
