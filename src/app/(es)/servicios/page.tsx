import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { EditorialSplit } from "@/components/sections/editorial-split";
import { ServiceAccordion } from "@/components/sections/service-accordion";
import { CtaBand } from "@/components/sections/cta-band";
import { GhostLink } from "@/components/ui/ghost-button";
import { SITE_URL } from "@/lib/constants";
import { businessJsonLd, breadcrumbJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Seis servicios de diseño y paisajismo en Ponce, PR: jardín, grama artificial, upgrade, mantenimiento especializado, riego e iluminación. Estimado gratis.",
  alternates: {
    canonical: "/servicios",
    languages: { es: `${SITE_URL}/servicios`, "es-PR": `${SITE_URL}/servicios`, "x-default": `${SITE_URL}/servicios` },
  },
  openGraph: {
    title: "Servicios | AGAVE Landscaping PR",
    description: "Diseño de jardines, grama artificial, upgrades, mantenimiento, riego e iluminación en Ponce, PR.",
    url: `${SITE_URL}/servicios`,
    siteName: "AGAVE Landscaping PR",
    type: "website",
    images: [`${SITE_URL}/img/photos/og-cover.jpg`],
  },
};

const services = [
  {
    title: "Jardín",
    body: "Visitamos, medimos el terreno y preparamos un plano según el sol, el suelo y el uso que le das al patio. Trabajamos con roca volcánica, grava, grama y plantas que resisten el clima de Puerto Rico. El equipo que diseña también instala.",
  },
  {
    title: "Grama Artificial",
    body: "Grama sintética de alta densidad que se mantiene verde sin riego y no se corta. Antes de instalarla nivelamos y preparamos la base, porque de eso depende cómo envejece.",
  },
  {
    title: "Upgrade de Jardín",
    body: "Si ya tienes grama, plantas o piedra en buen estado, las conservamos. Cambiamos lo que está deteriorado y añadimos grava, iluminación o la estructura que haga falta.",
  },
  {
    title: "Mantenimiento Especializado de Jardín",
    body: "Podamos, fertilizamos y revisamos el riego y la iluminación. La frecuencia se acuerda según las plantas y el tamaño del jardín.",
  },
  {
    title: "Sistema de Riego",
    body: "Riego automático dividido por zonas: el agave recibe poca agua y la grama natural, más. Se programa para temprano en la mañana o de noche y sigue funcionando cuando estás de viaje.",
  },
  {
    title: "Sistema de Iluminación Solar/Eléctrico",
    body: "Instalamos luces solares o eléctricas dirigidas a las plantas y los caminos, para usar el patio de noche y caminar con visibilidad.",
  },
];

export default function ServiciosPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd(`${SITE_URL}/servicios`)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Inicio", item: `${SITE_URL}/` },
              { name: "Servicios", item: `${SITE_URL}/servicios` },
            ])
          ),
        }}
      />

      <PageHero eyebrow="Servicios" title="Nuestros Servicios" subtitle="Jardines, grama artificial, riego e iluminación." />

      <EditorialSplit image="/img/photos/crew-trees-on-truck-poster.jpg" video="/videos/crew-trees-on-truck.mp4" imageAlt="Agave y sansevieria en un cantero de roca clara">
        <p className="mb-3.5 text-[13px] font-bold uppercase tracking-[0.28em] text-sage-deep">
          Qué hacemos
        </p>
        <h2 className="mb-11 font-display text-[clamp(40px,5.2vw,72px)] font-semibold uppercase leading-[1.04] text-ink">
          Diseño, instalación
          <br />
          y cuidado.
        </h2>
        <p className="mb-8 text-ink">
          Puedes contratar un servicio o combinar varios. El estimado empieza con una visita. Toca un nombre para ver los detalles.
        </p>
        <ServiceAccordion items={services} />
        <div className="mt-9">
          <GhostLink href="/contacto">Pide tu Estimado Gratis</GhostLink>
        </div>
      </EditorialSplit>

      <CtaBand
        heading="¿Cuál servicio necesita tu jardín?"
        body="Si no sabes cuál, cuéntanos qué te molesta del patio y te orientamos."
      />
    </main>
  );
}
