import { caseStudies, type CaseStudy } from "./content";

/**
 * Détail des études de cas (/realisations/[slug]).
 * Les adresses reprennent celles de l'ancien site, encore connues de Google.
 * Règle : uniquement des faits vérifiables (ce qui a été livré), aucun chiffre de résultat inventé.
 */
export type CaseDetail = {
  slug: string;
  metaTitle: string; // ≤ 45 caractères (le gabarit ajoute « | Artgon MEDIA »)
  description: string; // ≤ 155 caractères
  besoin: string;
  realise: string[];
  services: { label: string; href: string }[];
};

const S = {
  site: { label: "Création de site web à Nador", href: "/services/creation-site-web-nador" },
  seo: { label: "Référencement SEO à Nador", href: "/services/referencement-seo-nador" },
  mkt: { label: "Marketing digital à Nador", href: "/services/marketing-digital-nador" },
  tarifs: { label: "Nos tarifs", href: "/tarifs" },
  agence: { label: "Agence web à Nador", href: "/agence-web-nador" },
};

export const caseDetails: CaseDetail[] = [
  {
    slug: "nador-west-wood",
    metaTitle: "Nador West Wood : site, app et SEO",
    description:
      "Étude de cas : site catalogue trilingue, application mobile, SEO, Google Ads et réseaux sociaux pour Nador West Wood, fabricant de panneaux MDF à Selouane.",
    besoin:
      "Nador West Wood fabrique et distribue des panneaux MDF mélaminés depuis Selouane, près de Nador. L'entreprise voulait présenter tout son catalogue de décors en ligne, recevoir des demandes de devis de professionnels (menuisiers, agenceurs, revendeurs) et être trouvée sur Google au Maroc comme à l'étranger.",
    realise: [
      "Site catalogue en Laravel, en français, anglais et espagnol, avec panier de demande de devis",
      "Application mobile Flutter reliée au même catalogue",
      "Pages de référencement par famille de produits (MDF, mélaminé, contreplaqué, bois latté, bois massif…)",
      "Campagnes Google Ads par famille de produits",
      "Gestion des réseaux sociaux : visuels, vidéos courtes par décor",
      "Supports imprimés : magazine catalogue, affiches de salon, QR codes produits",
    ],
    services: [S.site, S.seo, S.mkt],
  },
  {
    slug: "ligna-collection",
    metaTitle: "Ligna Collection : boutique en ligne",
    description:
      "Étude de cas : boutique Laravel bilingue pour Ligna Collection, marque marocaine de vases et bougies faits main, reconstruite après un site sans code source.",
    besoin:
      "Ligna Collection vend des vases et des bougies sculptés à la main. Son premier site avait été généré par un outil en ligne, sans accès au code source : impossible de le faire évoluer. La marque avait besoin d'une vraie boutique qu'elle maîtrise, avec un back-office simple pour ses produits, ses parfums et ses revendeurs.",
    realise: [
      "Boutique reconstruite en Laravel 12, en français et en anglais",
      "Back-office Filament avec rôles (administrateur, gestionnaire)",
      "Choix du parfum des bougies dans le panier, zones de livraison au Maroc et à l'international",
      "Page revendeurs, mode « prix sur demande » activable par la marque",
      "Mise en ligne sur ligna-collection.com et maintenance continue",
    ],
    services: [S.site, S.tarifs],
  },
  {
    slug: "fit-journey",
    metaTitle: "Fit Journey : application de coaching",
    description:
      "Étude de cas : application de coaching sportif au Maroc (iOS, Android et web) avec réservation de coachs vérifiés, paiement et suivi des progrès.",
    besoin:
      "Fit Journey met en relation des sportifs et des coachs vérifiés au Maroc, pour des séances à domicile ou en salle. Le projet demandait une application mobile et web à partir d'une seule base de code, avec réservation, paiement et un tableau de bord pour gérer la plateforme.",
    realise: [
      "Application iOS, Android et web en React Native (Expo) et TypeScript",
      "API FastAPI et base MongoDB",
      "Recherche de coachs, réservation de séances et paiement",
      "Tableau de bord administrateur",
      "Audit qualité et sécurité, puis corrections",
      "Démo en ligne",
    ],
    services: [S.tarifs, S.agence],
  },
  {
    slug: "diaspora-immobilier-conseil",
    metaTitle: "Diaspora Immobilier Conseil : plateforme",
    description:
      "Étude de cas : plateforme d'annonces immobilières en Algérie pensée pour la diaspora, avec agences, promoteurs, recherche par ville et estimation gratuite.",
    besoin:
      "Diaspora Immobilier Conseil (Madar Invest Algérie, Boumerdès) voulait une plateforme d'annonces immobilières utile aussi aux Algériens vivant à l'étranger : chercher un bien par ville et par type, contacter une agence ou un promoteur, demander une estimation.",
    realise: [
      "Plateforme d'annonces multi-acteurs en Laravel (PHP 8.3, MySQL)",
      "Recherche par ville et par type de bien",
      "Espaces agences et promoteurs, publication d'annonces",
      "Formulaire d'estimation gratuite",
      "Mise en ligne sur diasporaimmobilierconseil.com",
    ],
    services: [S.site, S.seo],
  },
  {
    slug: "ritt",
    metaTitle: "RITT : site d'un transitaire",
    description:
      "Étude de cas : site vitrine en français, anglais et arabe pour RITT, transitaire marocain, avec devis guidé en 4 étapes, carte du réseau et blog.",
    besoin:
      "RITT est un transitaire marocain (transport maritime, aérien, routier et dédouanement) qui travaille au Maroc et en Afrique. Il lui fallait un site sérieux, lisible dans trois langues, qui explique ses services et facilite les demandes de devis.",
    realise: [
      "Site vitrine Next.js en français, anglais et arabe",
      "Pages par service : maritime, aérien, routier, dédouanement",
      "Demande de devis guidée en 4 étapes",
      "Carte interactive du réseau",
      "Blog et optimisation pour le référencement",
    ],
    services: [S.site, S.seo],
  },
  {
    slug: "maison-indigo",
    metaTitle: "Maison Indigo : boutique de jeans",
    description:
      "Étude de cas : boutique en ligne d'une marque marocaine de jeans premium, avec variantes coupe, lavage et taille, livraison par zones et back-office.",
    besoin:
      "Maison Indigo est une marque marocaine de jeans premium. Une boutique de mode demande une gestion fine des produits : chaque modèle existe en plusieurs coupes, lavages et tailles, avec un guide des tailles et une livraison adaptée aux villes du Maroc.",
    realise: [
      "Boutique en Laravel 12, Vue.js (Inertia) et back-office Filament",
      "Variantes par coupe, lavage et taille, avec guide des tailles",
      "Livraison par zones",
      "Projet en cours de réalisation",
    ],
    services: [S.site, S.tarifs],
  },
];

export const getCase = (slug: string) => {
  const study = caseStudies.find((c) => c.slug === slug);
  const detail = caseDetails.find((d) => d.slug === slug);
  return study && detail ? { study, detail } : undefined;
};

export type FullCase = { study: CaseStudy; detail: CaseDetail };
