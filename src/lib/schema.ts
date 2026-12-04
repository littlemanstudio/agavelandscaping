import { ADDRESS, EMAIL, PHONE_E164_DASHED, SITE_URL, SOCIAL } from "@/lib/constants";

export function businessJsonLd(pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "AGAVE Landscaping PR",
    image: `${SITE_URL}/img/photos/og-cover.jpg`,
    url: pageUrl,
    telephone: PHONE_E164_DASHED,
    email: EMAIL,
    address: { "@type": "PostalAddress", ...ADDRESS },
    description:
      "Diseño e instalación de jardines en Ponce, Puerto Rico, con más de 20 años de experiencia: jardines completos, xerojardines, grama artificial, upgrades, riego e iluminación.",
    areaServed: [
      { "@type": "City", name: "Ponce" },
      { "@type": "State", name: "Puerto Rico" },
    ],
    knowsLanguage: ["es", "en"],
    hasMap: "https://www.google.com/maps/search/?api=1&query=AGAVE+Landscaping+PR+Ponce",
    sameAs: [SOCIAL.facebook, SOCIAL.instagram],
  };
}

export function breadcrumbJsonLd(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}
