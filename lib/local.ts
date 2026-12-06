import type { IconName } from "@/components/icons";
import type { Faq } from "./seo";

/**
 * Pages locales « Nador » : une page principale (agence) et trois pages de services.
 * Elles remplacent les anciennes pages /maroc/nador, /agence et /services/* qui
 * recevaient des impressions Google avant la refonte (Search Console, nov. 2026).
 * Règle : aucun chiffre non vérifiable ; prix et délais repris de /tarifs.
 */

export type LocalPage = {
  slug: string;
  path: string;
  icon: IconName;
  name: string; // libellé court (liens, fil d'Ariane)
  h1: string;
  metaTitle: string; // ≤ 45 caractères (le gabarit ajoute « | Artgon MEDIA — Nador »)
  description: string; // ≤ 155 caractères
  eyebrow: string;
  answer: string; // paragraphe « réponse directe » (SEO / moteurs IA)
  facts: { label: string; value: string }[];
  body: string; // markdown simple (rendu par <Prose />)
  faq: Faq;
  forfait?: string; // id du forfait dans /tarifs
  serviceType?: string; // schema.org Service
  priceFrom?: string; // montant numérique en MAD (schema.org)
  cases: string[]; // titres des études de cas à afficher
  cta: string;
};

const zones =
  "Nador, Selouane, Beni Ensar, Al Aroui, Zeghanghane, Driouch, Berkane, Oujda et Al Hoceima";

export const agencePage: LocalPage = {
  slug: "agence-web-nador",
  path: "/agence-web-nador",
  icon: "globe",
  name: "Agence web à Nador",
  h1: "Agence web à Nador",
  metaTitle: "Agence web à Nador — Sites, SEO, Ads",
  description:
    "Artgon MEDIA, agence web basée à Nador : création de sites, applications mobiles, SEO local, marketing digital et IA pour les entreprises de l'Oriental.",
  eyebrow: "Agence web & digitale · Nador, Oriental",
  answer:
    "Artgon MEDIA est une agence web basée au 580 Bd Al Massira à Nador. Elle crée des sites internet et des boutiques en ligne (dès 1 500 MAD TTC), des applications mobiles, et gère le référencement Google, les réseaux sociaux et la publicité en ligne pour les entreprises de Nador, de l'Oriental et de la diaspora. Devis gratuit, réponse sous 2 h en heures ouvrables.",
  facts: [
    { label: "Adresse", value: "580 Bd Al Massira, Nador" },
    { label: "Sites web", value: "Dès 1 500 MAD TTC" },
    { label: "Zone", value: "Nador, Oriental, diaspora" },
    { label: "Contact", value: "WhatsApp +212 681 169 346" },
  ],
  body: `
## Une agence web installée à Nador

Artgon MEDIA travaille depuis Nador, avec des clients à Nador, dans toute la région de l'Oriental et dans la diaspora marocaine en Europe. Être sur place change trois choses : on peut se rencontrer, on connaît le marché local (clients, concurrents, habitudes d'achat), et on écrit vos contenus en français, en arabe ou en darija selon votre clientèle.

Zones couvertes : ${zones}, ainsi que le reste du Maroc et l'Europe à distance.

## Nos services à Nador

- **[Création de site web à Nador](/services/creation-site-web-nador)** : site vitrine, catalogue ou boutique en ligne, rapide et adapté au mobile.
- **[Référencement SEO à Nador](/services/referencement-seo-nador)** : apparaître sur Google et Google Maps quand vos clients cherchent votre métier à Nador.
- **[Marketing digital à Nador](/services/marketing-digital-nador)** : réseaux sociaux, vidéos, campagnes Meta Ads et Google Ads.
- **Applications mobiles** Android et iOS (Flutter) et **[automatisation par IA](/services/automatisation-ia-nador)**, par exemple l'[assistant WhatsApp de prise de rendez-vous](/solutions/assistant-whatsapp-cabinet-medical) pour les cabinets médicaux.

Tous les prix et délais sont publiés sur la page [Tarifs](/tarifs).

## Comment se passe un projet

1. **Échange gratuit** sur WhatsApp ou à l'agence : vos objectifs, vos clients, votre budget.
2. **Devis écrit** avec le prix, le délai et ce qui est inclus.
3. **Réalisation** avec des points d'étape : vous validez la maquette avant le développement.
4. **Mise en ligne, formation et suivi** : vous savez modifier vos contenus, et nous restons joignables.

## Pourquoi choisir une agence locale plutôt qu'un freelance à distance

Un site ou une campagne ne s'arrête pas à la mise en ligne : il faut des mises à jour, des corrections, des conseils. Une agence établie à Nador, avec une société enregistrée (RC 30499, ICE 003821715000064), une adresse et un numéro WhatsApp, reste joignable après la livraison. Vous pouvez voir nos projets publiés sur la page [Réalisations](/realisations), comme le site du fabricant de panneaux MDF Nador West Wood à Selouane.
`,
  faq: [
    {
      q: "Où se trouve Artgon MEDIA à Nador ?",
      a: "L'agence est au 580 Bd Al Massira, 2e étage, appartement 3, 62000 Nador. Les rendez-vous se font à l'agence, chez vous ou en visio, sur demande par WhatsApp au +212 681 169 346.",
    },
    {
      q: "Combien coûte un site web à Nador ?",
      a: "Chez Artgon MEDIA, un site vitrine commence à 1 500 MAD TTC (plan Starter). Le plan Pro est à 4 500 MAD et le plan E-commerce à 9 000 MAD. Le détail de chaque plan est sur la page Tarifs.",
    },
    {
      q: "Travaillez-vous avec des entreprises hors de Nador ?",
      a: "Oui. Nous travaillons avec des entreprises de tout l'Oriental (Oujda, Berkane, Driouch, Al Hoceima), du reste du Maroc et de la diaspora en Europe. Les échanges se font alors par WhatsApp et en visio.",
    },
    {
      q: "Le devis est-il gratuit ?",
      a: "Oui, le premier échange et le devis sont gratuits et sans engagement. Nous répondons sous 2 h en heures ouvrables.",
    },
  ],
  cases: ["Nador West Wood", "Ligna Collection", "RITT"],
  cta: "Demander un devis gratuit",
};

export const servicePages: LocalPage[] = [
  {
    slug: "creation-site-web-nador",
    path: "/services/creation-site-web-nador",
    icon: "globe",
    name: "Création de site web",
    h1: "Création de site web à Nador",
    metaTitle: "Création de site web à Nador",
    description:
      "Création de site internet à Nador : site vitrine dès 1 500 MAD TTC, catalogue ou boutique en ligne, rapide, adapté au mobile et prêt pour Google.",
    eyebrow: "Service · Création de site web",
    answer:
      "Artgon MEDIA crée des sites internet pour les entreprises de Nador et de l'Oriental : site vitrine dès 1 500 MAD TTC, site multi-pages à 4 500 MAD et boutique en ligne à 9 000 MAD, hébergement offert la première année. Un site vitrine est livré en 2 à 4 semaines, adapté au mobile, sécurisé en https et préparé pour le référencement Google local.",
    facts: [
      { label: "Prix", value: "Dès 1 500 MAD TTC" },
      { label: "Délai", value: "2 à 4 semaines (vitrine)" },
      { label: "Technologies", value: "Laravel, Next.js" },
      { label: "Inclus", value: "Mobile, https, SEO de base" },
    ],
    body: `
## Quel site pour votre entreprise à Nador ?

| Besoin | Type de site | Prix (TTC) |
|---|---|---|
| Être trouvé et contacté (indépendant, artisan, commerce) | Site vitrine une page (Starter) | 1 500 MAD |
| Présenter vos services ou un catalogue, publier des articles | Site multi-pages, jusqu'à 10 pages (Pro) | 4 500 MAD |
| Vendre en ligne avec paiement et gestion des stocks | Boutique en ligne (E-commerce) | 9 000 MAD |

Le contenu exact de chaque formule est détaillé sur la page [Tarifs](/tarifs#creation-site-web).

## Ce que comprend un site Artgon MEDIA

- **Un design sur mesure** à vos couleurs, pas un modèle générique.
- **Adapté au mobile** : la plupart de vos visiteurs arrivent depuis un téléphone.
- **Rapide et sécurisé** : certificat https, hébergement configuré, sauvegardes.
- **Prêt pour Google** : titres et descriptions de pages, plan du site, fiche dans Google Search Console, données structurées pour le référencement local.
- **Contact direct** : bouton WhatsApp, formulaire, carte Google Maps, liens vers vos réseaux sociaux.
- **Formation** : vous apprenez à modifier vos textes et vos photos.

## Un exemple à Nador

Pour **Nador West Wood**, fabricant de panneaux MDF à Selouane, nous avons réalisé un site catalogue trilingue (français, anglais, espagnol) avec demande de devis, complété par une application mobile, le référencement et les campagnes Google Ads. Le site est en ligne sur [nadorwestwood.com](https://nadorwestwood.com).

## Les étapes

1. **Échange** sur vos objectifs et vos clients.
2. **Maquette** de la page d'accueil, validée avec vous.
3. **Développement** des pages et intégration de vos contenus.
4. **Mise en ligne**, inscription sur Google Search Console et formation.

Pour aller plus loin, lisez notre guide : [comment créer un site web professionnel à Nador](/blog/comment-creer-site-web-professionnel-nador).
`,
    faq: [
      {
        q: "Combien de temps faut-il pour créer un site à Nador ?",
        a: "Comptez 2 à 4 semaines pour un site vitrine et 4 à 8 semaines pour une boutique en ligne, à partir de la réception de vos contenus (logo, textes, photos).",
      },
      {
        q: "Le nom de domaine et l'hébergement sont-ils inclus ?",
        a: "L'hébergement est offert la première année dans les plans Starter, Pro et E-commerce. Le nom de domaine et le coût de renouvellement annuel sont indiqués à l'avance dans le devis.",
      },
      {
        q: "Pourrai-je modifier mon site moi-même ?",
        a: "Oui. Une formation est incluse à la mise en ligne pour modifier vos textes, photos et produits. Un contrat de maintenance est aussi possible dès 500 MAD par mois.",
      },
      {
        q: "Mon site sera-t-il visible sur Google ?",
        a: "Le site est livré avec les bases du référencement (structure, titres, plan du site, Search Console). Pour viser les premières positions sur des recherches concurrentielles, un suivi SEO dédié est conseillé.",
      },
    ],
    forfait: "creation-site-web",
    serviceType: "Création de site web",
    priceFrom: "1500",
    cases: ["Nador West Wood", "Ligna Collection", "RITT"],
    cta: "Demander un devis pour mon site",
  },
  {
    slug: "referencement-seo-nador",
    path: "/services/referencement-seo-nador",
    icon: "search",
    name: "Référencement SEO",
    h1: "Référencement SEO à Nador",
    metaTitle: "Référencement SEO à Nador",
    description:
      "Agence SEO à Nador : référencement local, Google Maps, SEO technique et contenu pour attirer des clients de Nador et de l'Oriental. Dès 1 500 MAD/mois.",
    eyebrow: "Service · Référencement SEO",
    answer:
      "Le référencement SEO à Nador consiste à faire apparaître votre entreprise sur Google et Google Maps quand un client de Nador ou de l'Oriental cherche votre métier. Artgon MEDIA s'occupe de votre fiche Google Business Profile, de la technique de votre site et de contenus ciblés, dès 1 500 MAD par mois, avec un rapport mensuel.",
    facts: [
      { label: "Prix", value: "Dès 1 500 MAD/mois" },
      { label: "Premiers effets", value: "4 à 8 semaines" },
      { label: "Outils", value: "Search Console, GA4" },
      { label: "Suivi", value: "Rapport mensuel" },
    ],
    body: `
## Pourquoi le SEO local est accessible à Nador

Sur des recherches comme « plombier Nador », « clinique dentaire Nador » ou « matériaux de construction Selouane », la concurrence en ligne reste faible : beaucoup d'entreprises n'ont pas de site, ou un site sans travail de référencement. Une entreprise qui s'y met sérieusement peut prendre de la visibilité plus vite qu'à Casablanca ou Rabat.

## Ce que nous faisons

- **Google Business Profile** : création ou reprise de la fiche, catégories, horaires, photos, publications et réponses aux avis.
- **SEO technique** : vitesse, version mobile, indexation, données structurées, correction des erreurs dans Google Search Console.
- **Pages locales et contenus** : une page par service et par zone utile (Nador, Selouane, Oujda…), rédigées pour répondre aux questions de vos clients.
- **Cohérence des coordonnées** : même nom, adresse et téléphone sur votre site, Google, Facebook et les annuaires.
- **Liens de qualité** : annuaires marocains sérieux, partenaires, presse locale. Jamais de liens achetés en lot, qui exposent votre site à une sanction.
- **Rapport mensuel** : clics, impressions, positions et appels issus de Google.

## Ce que nous ne promettons pas

Personne ne peut garantir la première position sur Google. Nous nous engageons sur le travail réalisé chaque mois et sur des résultats mesurés dans votre Search Console, que vous gardez à votre nom.

## SEO et moteurs de réponse IA

Les réponses générées par Google, ChatGPT ou Gemini citent des pages claires, précises et à jour. Nous rédigeons vos pages pour qu'elles répondent directement aux questions, avec des informations vérifiables : c'est utile pour Google comme pour ces outils.

Pour aller plus loin, lisez notre [guide complet du SEO local à Nador](/blog/seo-local-nador-guide-complet).
`,
    faq: [
      {
        q: "En combien de temps voit-on des résultats en SEO à Nador ?",
        a: "Les premiers effets (nouvelles impressions, fiche Google Maps plus visible) apparaissent généralement en 4 à 8 semaines. Les positions solides sur des recherches concurrentielles demandent plusieurs mois de travail régulier.",
      },
      {
        q: "Combien coûte le référencement d'un site à Nador ?",
        a: "Le suivi SEO commence à 1 500 MAD par mois chez Artgon MEDIA. Le devis dépend du nombre de services et de zones à travailler.",
      },
      {
        q: "Faut-il un site web pour apparaître sur Google Maps ?",
        a: "Non, une fiche Google Business Profile suffit pour apparaître sur Maps. Mais un site bien référencé renforce la fiche et permet d'apparaître aussi dans les résultats classiques.",
      },
      {
        q: "Les backlinks achetés en lot sont-ils utiles ?",
        a: "Non. Les packs de milliers de liens bon marché viennent de sites sans valeur. Google les ignore au mieux, et peut pénaliser le site au pire. Mieux vaut quelques liens de sites réels et locaux.",
      },
    ],
    forfait: "referencement-seo",
    serviceType: "Référencement SEO",
    priceFrom: "1500",
    cases: ["Nador West Wood", "RITT"],
    cta: "Demander un audit SEO gratuit",
  },
  {
    slug: "marketing-digital-nador",
    path: "/services/marketing-digital-nador",
    icon: "megaphone",
    name: "Marketing digital",
    h1: "Marketing digital à Nador",
    metaTitle: "Marketing digital à Nador — Réseaux & Ads",
    description:
      "Gestion des réseaux sociaux, vidéos et campagnes Meta Ads et Google Ads à Nador. Contenus en français, arabe et darija. Dès 1 500 MAD par mois.",
    eyebrow: "Service · Marketing digital & Ads",
    answer:
      "Artgon MEDIA gère le marketing digital des entreprises de Nador : publications et vidéos sur Instagram, Facebook et TikTok, campagnes Meta Ads et Google Ads ciblées sur Nador et l'Oriental, avec un rapport mensuel. Les contenus sont produits en français, en arabe ou en darija, dès 1 500 MAD par mois hors budget publicitaire.",
    facts: [
      { label: "Prix", value: "Dès 1 500 MAD/mois" },
      { label: "Réseaux", value: "Instagram, Facebook, TikTok" },
      { label: "Publicité", value: "Meta Ads, Google Ads" },
      { label: "Langues", value: "Français, arabe, darija" },
    ],
    body: `
## Réseaux sociaux : être présent là où sont vos clients

À Nador, une grande partie des clients découvre les commerces et les services sur Instagram, Facebook et TikTok, puis écrit sur WhatsApp. Nous prenons en charge :

- **Le calendrier éditorial** : quoi publier, quand, sur quel réseau.
- **La création** : visuels, carrousels et vidéos courtes (reels), avec tournage sur place à Nador si besoin.
- **La publication et la modération** : réponses aux commentaires et redirection des messages vers votre WhatsApp.
- **Le rapport mensuel** : portée, abonnés, messages reçus et publications qui marchent le mieux.

## Publicité en ligne : toucher les bons clients

- **Meta Ads** (Facebook et Instagram) : ciblage par zone (Nador, Selouane, Oriental, diaspora en Europe), âge et centres d'intérêt.
- **Google Ads** : apparaître en tête quand quelqu'un cherche votre service, avec suivi des appels et des demandes.
- **Budget maîtrisé** : vous fixez le budget publicitaire, payé directement à Meta ou Google. Nos honoraires sont séparés et indiqués dans le devis.

## Un exemple à Nador

Pour **Nador West Wood** à Selouane, nous gérons les réseaux sociaux (visuels, vidéos, magazines produits) et les campagnes Google Ads, en lien avec le site catalogue et le référencement.

## La diaspora, un public à part entière

Beaucoup d'entreprises de Nador vendent aussi aux Marocains résidant en Europe (immobilier, matériaux, événements, tourisme). Nous ciblons ce public avec des campagnes dédiées, en France, en Belgique, aux Pays-Bas et en Espagne, aux bonnes périodes de l'année.

Les formules et prix sont détaillés sur la page [Tarifs](/tarifs#marketing-ads).
`,
    faq: [
      {
        q: "Quel budget publicitaire prévoir à Nador ?",
        a: "Le budget publicitaire dépend de votre objectif et de la zone ciblée. Il est payé directement à Meta ou Google et reste séparé de nos honoraires, qui commencent à 1 500 MAD par mois.",
      },
      {
        q: "Créez-vous les vidéos et les visuels ?",
        a: "Oui. Les visuels, carrousels et vidéos courtes sont inclus selon la formule, avec un tournage possible sur place à Nador.",
      },
      {
        q: "Publiez-vous en arabe et en darija ?",
        a: "Oui. Les contenus sont rédigés en français, en arabe ou en darija selon votre clientèle, et parfois dans plusieurs langues.",
      },
      {
        q: "Peut-on arrêter à tout moment ?",
        a: "Les durées d'engagement sont fixées dans le devis. Vous gardez dans tous les cas la propriété de vos comptes, de vos pages et de vos contenus.",
      },
    ],
    forfait: "marketing-ads",
    serviceType: "Marketing digital et publicité en ligne",
    priceFrom: "1500",
    cases: ["Nador West Wood", "Ligna Collection"],
    cta: "Parler de ma stratégie",
  },
  {
    slug: "automatisation-ia-nador",
    path: "/services/automatisation-ia-nador",
    icon: "ai",
    name: "Automatisation IA",
    h1: "Automatisation IA à Nador",
    metaTitle: "Automatisation IA à Nador — WhatsApp",
    description:
      "Assistants WhatsApp, prise de rendez-vous, réponses clients et workflows automatisés par IA pour les entreprises de Nador. Dès 3 000 MAD, devis sous 24 h.",
    eyebrow: "Service · Automatisation par IA",
    answer:
      "Artgon MEDIA automatise les tâches répétitives des entreprises de Nador avec l'intelligence artificielle : assistant WhatsApp qui répond aux clients et prend les rendez-vous, rappels automatiques, qualification des demandes et workflows entre vos outils. Projets dès 3 000 MAD, devis détaillé sous 24 h.",
    facts: [
      { label: "Prix", value: "Dès 3 000 MAD" },
      { label: "Devis", value: "Sous 24 h" },
      { label: "Outils", value: "n8n, API IA, WhatsApp" },
      { label: "Exemple", value: "Assistant RDV WhatsApp" },
    ],
    body: `
## Ce que l'IA peut faire pour votre entreprise

Beaucoup d'entreprises de Nador passent des heures chaque jour à répondre aux mêmes messages WhatsApp, à noter des rendez-vous à la main ou à recopier des informations d'un outil à l'autre. Ces tâches peuvent être automatisées, sans changer votre façon de travailler.

- **Assistant WhatsApp** : il répond aux questions fréquentes (horaires, prix, adresse), 24 h/24, en français, en arabe ou en darija.
- **Prise de rendez-vous** : le client choisit un créneau libre directement dans WhatsApp, puis reçoit un rappel.
- **Qualification des demandes** : l'assistant pose les bonnes questions et vous transmet une demande complète, prête à traiter.
- **Workflows automatisés** : un nouveau formulaire, une commande ou un devis déclenche les bonnes actions (e-mail, tableau, notification) sans ressaisie.

## Un exemple concret : l'assistant de rendez-vous pour cabinets médicaux

Nous avons conçu un [assistant WhatsApp de prise de rendez-vous](/solutions/assistant-whatsapp-cabinet-medical) pour les cabinets médicaux de Nador :

- le patient prend rendez-vous sur WhatsApp, même le soir ;
- il reçoit un rappel la veille et 2 heures avant, avec les boutons « Je confirme » et « J'annule » ;
- un créneau annulé est proposé automatiquement au premier patient en liste d'attente ;
- le secrétariat suit l'agenda du jour sur une page web simple ;
- aucune donnée médicale ne transite par WhatsApp.

Le même principe s'adapte à un salon, une auto-école, un centre de formation ou tout commerce qui prend des rendez-vous.

## Comment nous travaillons

1. **Analyse gratuite** de vos tâches répétitives : ce qui peut être automatisé, et ce qui doit rester humain.
2. **Devis détaillé sous 24 h**, avec le prix et le délai.
3. **Mise en place** sur votre numéro WhatsApp Business (avec les modèles de messages validés par Meta) et vos outils.
4. **Formation et suivi** : vous gardez la main, et l'assistant vous transmet toujours les cas qu'il ne sait pas traiter.

## Ce que nous ne faisons pas

Un assistant ne remplace pas votre équipe : il traite les demandes simples et vous transmet les autres. Nous ne promettons pas une IA qui « fait tout ». Nous automatisons ce qui fait gagner du temps, de façon fiable et conforme à la loi 09-08 sur les données personnelles.

Pour aller plus loin, lisez notre guide : [chatbot WhatsApp pour entreprise au Maroc](/blog/chatbot-whatsapp-ia-entreprise-maroc).
`,
    faq: [
      {
        q: "Combien coûte un assistant WhatsApp à Nador ?",
        a: "Les projets d'automatisation commencent à 3 000 MAD chez Artgon MEDIA. Le prix dépend du nombre de tâches automatisées et des outils à connecter ; le devis détaillé est envoyé sous 24 h.",
      },
      {
        q: "Faut-il changer de numéro WhatsApp ?",
        a: "Non. L'assistant fonctionne sur un numéro WhatsApp Business. Nous vous accompagnons pour le configurer et faire valider les modèles de messages par Meta.",
      },
      {
        q: "L'assistant répond-il en darija ?",
        a: "Oui. Les réponses peuvent être rédigées en français, en arabe ou en darija, selon votre clientèle.",
      },
      {
        q: "Que se passe-t-il si l'assistant ne sait pas répondre ?",
        a: "Il transmet la conversation à une personne de votre équipe. Les cas sensibles, comme les urgences dans un cabinet médical, sont toujours redirigés vers un humain ou le bon service.",
      },
    ],
    forfait: "automatisation-ia",
    serviceType: "Automatisation par intelligence artificielle",
    priceFrom: "3000",
    cases: [], // pas de projet d'automatisation publié en étude de cas : l'exemple est la solution WhatsApp
    cta: "Demander une analyse gratuite",
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);
export const localPages = [agencePage, ...servicePages];
