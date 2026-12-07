import { TextCard } from "@/components/ui/text-card";
import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { SplitSection } from "@/components/sections/split-section";
import { CtaBand } from "@/components/sections/cta-band";
import { GhostLink } from "@/components/ui/ghost-button";
import { Reveal } from "@/components/motion/reveal";
import { SITE_URL } from "@/lib/constants";
import { businessJsonLd, breadcrumbJsonLd } from "@/lib/schema";

const URL = `${SITE_URL}/paisajismo-en-ponce`;

export const metadata: Metadata = {
  title: { absolute: "Paisajismo en Ponce, PR | Diseño de Jardines | AGAVE Landscaping PR" },
  description:
    "Diseño e instalación de jardines en Ponce: xerojardines, grama artificial, riego e iluminación pensados para el sol del sur. Más de 20 años de experiencia. Estimado gratis por WhatsApp.",
  alternates: {
    canonical: "/paisajismo-en-ponce",
    languages: { es: URL, "es-PR": URL, "x-default": URL },
  },
  openGraph: {
    title: "Paisajismo en Ponce, PR | AGAVE Landscaping PR",
    description: "Jardines para el sol del sur, diseñados e instalados desde Ponce.",
    url: URL,
    siteName: "AGAVE Landscaping PR",
    type: "website",
    locale: "es_PR",
    images: [`${SITE_URL}/img/photos/patio-senorial-sign.jpg`],
  },
};

const faq = [
  { q: "¿Trabajan solo en Ponce?", a: "Nuestra base está en Ponce, pero servimos todo Puerto Rico." },
  { q: "¿Cuánto cuesta un jardín en Ponce?", a: "Depende del tamaño del área y de lo que quieras hacer. El estimado es gratis y sin compromiso: escríbenos por WhatsApp con fotos de tu patio." },
  { q: "¿Cuántos años tienen haciendo jardines?", a: "AGAVE lleva más de 20 años diseñando y construyendo jardines en Puerto Rico." },
  { q: "¿Qué plantas aguantan el sol de Ponce?", a: "En el sur trabajamos mucho con agave, cactus y otras plantas que resisten la sequía, combinadas con roca y grava. En la visita vemos el sol y el suelo de tu patio y te recomendamos las que mejor le van." },
];

const servicios = ["Jardín completo", "Grama artificial", "Upgrade de jardín", "Sistema de riego por zonas", "Iluminación solar o eléctrica"];

export default function PoncePage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd(URL)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: "Inicio", item: `${SITE_URL}/` }, { name: "Paisajismo en Ponce", item: URL }])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      <PageHero
        eyebrow="Ponce, Puerto Rico"
        title="Paisajismo en Ponce"
        subtitle="Somos de Ponce. Diseñamos e instalamos jardines para el sol del sur, y trabajamos en todo Puerto Rico."
      />

      <SplitSection image="/img/photos/patio-senorial-sign.jpg" imageAlt="Patio Señorial en Ponce, con cactus y agave junto a la entrada">
        <p className="mb-3.5 text-[13px] font-bold uppercase tracking-[0.28em] text-sage-deep">Desde Ponce</p>
        <h2 className="mb-8 font-display text-[clamp(36px,4.6vw,64px)] font-semibold uppercase leading-[1.04] text-ink">
          Jardines para el sol del sur
        </h2>
        <p className="text-ink">
          Ponce está en la costa sur, donde llueve menos y el sol es fuerte casi todo el año. Por eso trabajamos mucho con
          plantas que aguantan la sequía, como el agave y el cactus, junto con roca, grava y grama artificial que se mantiene
          verde sin regarla. Si prefieres grama natural o plantas que piden más agua, el riego por zonas les da lo que
          necesitan sin desperdiciarla.
        </p>
      </SplitSection>

      <section className="bg-sage py-[56px] text-white max-md:py-10">
        <div className="mx-auto grid max-w-[1320px] items-start gap-12 px-8 max-md:px-[22px] md:grid-cols-2">
          <Reveal direction="left"><TextCard tone="sage">
            <h2 className="mb-6 font-display text-[clamp(32px,3.8vw,52px)] font-semibold uppercase leading-[1.04]">Qué hacemos en Ponce</h2>
            <ul className="space-y-2 text-[18px]">
              {servicios.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <div className="mt-8"><GhostLink href="/servicios" variant="light">Ver los servicios</GhostLink></div>
          </TextCard></Reveal>
          <Reveal direction="right" delay={200}><TextCard tone="sage">
            <h2 className="mb-6 font-display text-[clamp(32px,3.8vw,52px)] font-semibold uppercase leading-[1.04]">Cómo trabajamos</h2>
            <ol className="list-decimal space-y-2 pl-6 text-[18px]">
              <li>Nos escribes por WhatsApp con fotos de tu patio.</li>
              <li>Vamos, medimos y vemos el sol y el suelo.</li>
              <li>Te mostramos el diseño antes de mover una piedra.</li>
              <li>El mismo equipo que lo diseñó lo instala.</li>
            </ol>
          </TextCard></Reveal>
        </div>
      </section>

      <section className="py-[56px] max-md:py-10">
        <div className="mx-auto max-w-[1320px] px-8 max-md:px-[22px]">
          <Reveal direction="down">
            <h2 className="mb-8 font-display text-[clamp(32px,3.8vw,52px)] font-semibold uppercase leading-[1.04] text-ink">Trabajos en el sur</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { src: "/img/photos/patio-senorial-sign.jpg", alt: "Patio Señorial en Ponce, cactus y agave junto a la entrada", cap: "Patio Señorial, Ponce" },
              { src: "/img/photos/xerojardin-modern-day.jpg", alt: "Xerojardín moderno con roca y plantas resistentes a la sequía", cap: "Xerojardín" },
              { src: "/img/photos/entrance-88-turf.jpg", alt: "Patio delantero con grama sintética y borde curvo de roca negra", cap: "Grama artificial" },
            ].map((p) => (
              <figure key={p.src}>
                <div className="relative aspect-[4/5] overflow-hidden bg-tan/40">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-3 text-[15px] font-semibold text-ink">{p.cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10"><GhostLink href="/proyectos">Ver todos los proyectos</GhostLink></div>
        </div>
      </section>

      <section className="pb-[56px] max-md:pb-10">
        <div className="mx-auto max-w-[900px] px-8 max-md:px-[22px]"><TextCard>
          <h2 className="mb-6 font-display text-[clamp(32px,3.8vw,52px)] font-semibold uppercase leading-[1.04] text-ink">Preguntas frecuentes</h2>
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {faq.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="text-[19px] font-semibold text-ink">{f.q}</h3>
                <p className="mt-2">{f.a}</p>
              </div>
            ))}
          </div>
        </TextCard></div>
      </section>

      <CtaBand
        heading="¿Tienes un patio en Ponce? Cuéntanos cómo lo quieres."
        body="Escríbenos por WhatsApp con fotos del patio y coordinamos la visita."
      />
    </main>
  );
}
