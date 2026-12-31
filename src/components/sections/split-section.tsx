import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { InViewVideo } from "@/components/ui/in-view-video";
import { TextCard } from "@/components/ui/text-card";

export function SplitSection({
  id,
  image,
  imageAlt,
  video,
  rounded = false,
  eager = false,
  children,
}: {
  id?: string;
  image: string;
  imageAlt: string;
  video?: string;
  rounded?: boolean;
  eager?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-[56px] max-md:py-10">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-8 max-md:px-[22px] lg:grid-cols-[1fr_0.72fr]">
        <Reveal direction="left" eager={eager}><TextCard>{children}</TextCard></Reveal>

        <Reveal direction="right" delay={300} eager={eager}>
          <div className={`relative aspect-square overflow-hidden bg-tan/40${rounded ? " rounded-3xl" : ""}`}>
            {video ? (
              <InViewVideo src={video} poster={image} />
            ) : (
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                quality={88}
                className="object-cover"
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
