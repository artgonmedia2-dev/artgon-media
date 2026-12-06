import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Le projet vit dans un dossier contenant d'autres lockfiles : on fixe la racine.
  turbopack: { root: path.resolve(process.cwd()) },
  // Anciennes URL (ancien site) encore indexées : redirections 301.
  async redirects() {
    const countries = "maroc|france|belgique|suisse|pays-bas";
    // Exclut les 3 pages services actuelles (sinon boucle de redirection)
    const old = "(?!creation-site-web-nador$|referencement-seo-nador$|marketing-digital-nador$|automatisation-ia-nador$)";
    return [
      { source: "/services", destination: "/agence-web-nador", permanent: true },
      // Anciennes pages services -> nouvelles pages locales (les 3 slugs actuels sont exclus)
      { source: `/services/:slug(${old}(?:creation-site.*|site-.*|.*site-web.*))`, destination: "/services/creation-site-web-nador", permanent: true },
      { source: `/services/:slug(${old}(?:.*seo.*|referencement.*))`, destination: "/services/referencement-seo-nador", permanent: true },
      { source: `/services/:slug(${old}(?:marketing.*|.*ads.*|reseaux.*|community.*))`, destination: "/services/marketing-digital-nador", permanent: true },
      { source: `/services/:slug(${old}(?:automatisation.*|chatbot.*|.*-ia))`, destination: "/services/automatisation-ia-nador", permanent: true },
      { source: "/services/maintenance:rest(.*)", destination: "/tarifs#maintenance-support", permanent: true },
      { source: `/services/:slug(${old}.*)`, destination: "/tarifs", permanent: true },
      { source: "/agence", destination: "/agence-web-nador", permanent: true },
      // Anciennes pages villes (404 dans Search Console) -> page locale
      { source: "/agence-web", destination: "/agence-web-nador", permanent: true },
      { source: "/agence-web/:city", destination: "/agence-web-nador", permanent: true },
      { source: "/a-propos", destination: "/agence-web-nador", permanent: true },
      { source: "/devis", destination: "/contact", permanent: true },
      { source: "/maroc/nador", destination: "/agence-web-nador", permanent: true },
      { source: "/maroc", destination: "/agence-web-nador", permanent: true },
      { source: `/:country(${countries})`, destination: "/", permanent: true },
      { source: `/:country(${countries})/:city`, destination: "/", permanent: true },
      { source: "/og/:path*", destination: "/opengraph-image", permanent: true },
    ];
  },
};

export default nextConfig;
