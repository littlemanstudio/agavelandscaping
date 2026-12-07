import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { EditorialSplit } from "@/components/sections/editorial-split";
import { ServiceAccordion } from "@/components/sections/service-accordion";
import { CtaBand } from "@/components/sections/cta-band";
import { GhostLink } from "@/components/ui/ghost-button";
import { SITE_URL } from "@/lib/constants";
import { businessJsonLd, breadcrumbJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  // Spanish is the primary language in search (Allan, 2026-12-03): English pages stay live but out of Google.
  robots: { index: false, follow: true },
  title: "Services",
  description:
    "Six garden design and landscaping services in Ponce, PR: garden design, artificial turf, upgrades, specialized maintenance, irrigation, and lighting. Free estimate.",
  alternates: {
    canonical: "/en/servicios",
  },
  openGraph: {
    title: "Services | AGAVE Landscaping PR",
    description: "Garden design, artificial turf, upgrades, maintenance, irrigation, and lighting in Ponce, PR.",
    url: `${SITE_URL}/en/servicios`,
    siteName: "AGAVE Landscaping PR",
    type: "website",
    images: [`${SITE_URL}/img/photos/og-cover.jpg`],
  },
};

const services = [
  {
    title: "Garden Design",
    body: "We visit, measure the site and draw a plan around the sun, the soil and how you use the yard. We work with volcanic rock, gravel, turf and plants suited to Puerto Rico's climate. The crew that designs it also installs it.",
  },
  {
    title: "Artificial Turf",
    body: "High-density synthetic turf that stays green without watering and never needs mowing. We level and prepare the base first, because that decides how the turf ages.",
  },
  {
    title: "Garden Upgrade",
    body: "If your turf, plants or stone are still in good shape, we keep them. We replace what has worn out and add gravel, lighting or whatever structure is missing.",
  },
  {
    title: "Specialized Garden Maintenance",
    body: "We prune, fertilize and check irrigation and lighting. The visit schedule depends on the plants and the size of the garden.",
  },
  {
    title: "Irrigation System",
    body: "Automatic irrigation split into zones, so agaves get little water and natural grass gets more. It runs early in the morning or at night, including while you are away.",
  },
  {
    title: "Solar/Electric Lighting System",
    body: "We install solar or electric lights aimed at plants and paths, so you can use the yard and see where you walk at night.",
  },
];

export default function ServiciosPageEn() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd(`${SITE_URL}/en/servicios`)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", item: `${SITE_URL}/en` },
              { name: "Services", item: `${SITE_URL}/en/servicios` },
            ])
          ),
        }}
      />

      <PageHero eyebrow="Services" title="Our Services" subtitle="Gardens, artificial turf, irrigation and lighting." />

      <EditorialSplit image="/img/photos/crew-trees-on-truck-poster.jpg" video="/videos/crew-trees-on-truck.mp4" imageAlt="Agave and snake plant in a light rock bed">
        <p className="mb-3.5 text-[13px] font-bold uppercase tracking-[0.28em] text-sage-deep">
          What We Do
        </p>
        <h2 className="mb-11 font-display text-[clamp(40px,5.2vw,72px)] font-semibold uppercase leading-[1.04] text-ink">
          Design, Installation
          <br />
          and Care.
        </h2>
        <p className="mb-8 text-ink">
          Book one service or combine several. The estimate starts with a visit. Tap a name for details.
        </p>
        <ServiceAccordion items={services} />
        <div className="mt-9">
          <GhostLink href="/en/contacto">Get Your Free Estimate</GhostLink>
        </div>
      </EditorialSplit>

      <CtaBand
        heading="Which service does your garden need?"
        body="Not sure which one? Tell us what bothers you about the yard and we will point you to the right service."
        locale="en"
      />
    </main>
  );
}
