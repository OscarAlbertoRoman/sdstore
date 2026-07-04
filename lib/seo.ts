import { siteConfig } from "@/lib/site-config";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.nombre,
    url: siteConfig.url,
    sameAs: Object.values(siteConfig.redes),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.nombre,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/productos?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
