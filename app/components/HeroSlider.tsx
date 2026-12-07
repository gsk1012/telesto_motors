"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "./useInView";

// Desktop: `src` full-bleed achter de tekst.
// Mobiel: `mobileSrc` vult de hele hero; staande versie (ca. 1:1,85) met de auto gecentreerd en
// kleiner in beeld (achtergrond boven/onder aangevuld). `focus` = horizontale positie.
// `topShade`: donker verloop bovenaan voor lichte foto's, zodat logo en menu leesbaar blijven.
// `desktopFocus`: positie van de brede foto (standaard gecentreerd).
type Slide = { src: string; mobileSrc?: string; alt: string; focus: string; desktopFocus?: string; topShade?: boolean };

const SLIDES: Slide[] = [
  { src: "/images/hero/hero-bmw-x5-breed.webp", mobileSrc: "/images/hero/hero-bmw-x5-m.webp", alt: "Onafhankelijke autokeuring door Telesto", focus: "object-[50%_center]" },
  { src: "/images/hero/hero-tesla-desktop.webp", mobileSrc: "/images/hero/hero-tesla-m.webp", alt: "Droomauto klaar voor overhandiging", focus: "object-[50%_center]", topShade: true },
  { src: "/images/hero/hero-mercedes-s-ver6.webp", mobileSrc: "/images/hero/hero-mercedes-s-m.webp", alt: "Premium auto geselecteerd door Telesto", focus: "object-[50%_center]" },
  { src: "/images/hero/hero-mercedes-s-klasse-zoom2.webp", mobileSrc: "/images/diensten/mercedes-s-klasse.jpg", alt: "Zwarte Mercedes-Benz S-Klasse van voren met verlichte koplampen", focus: "object-[50%_center]", desktopFocus: "object-right" },
];

const INTERVAL = 5000;

export default function HeroSlider() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, '0px');
  const [active, setActive] = useState(0);
  // De tweede en derde slide worden pas in de DOM gezet als de pagina klaar is
  // met laden. Anders vechten ze om bandbreedte met de eerste slide, die de
  // LCP van de homepage is. Ze hebben tot de eerste wissel (5s) de tijd.
  const [preloadRest, setPreloadRest] = useState(false);

  useEffect(() => {
    const arm = () => setPreloadRest(true);
    if (document.readyState === "complete") {
      const t = setTimeout(arm, 300);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", arm, { once: true });
    // Vangnet: mocht `load` uitblijven (hangende third-party request), dan
    // begint de slider alsnog.
    const fallback = setTimeout(arm, 2500);
    return () => {
      window.removeEventListener("load", arm);
      clearTimeout(fallback);
    };
  }, []);

  // Draait alleen zolang de hero echt in beeld is — verderop op de pagina heeft
  // een wisselende hero geen zin en kost hij alleen renders.
  useEffect(() => {
    if (!preloadRest || !inView) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % SLIDES.length),
      INTERVAL,
    );
    return () => clearInterval(id);
  }, [preloadRest, inView]);

  return (
    <div ref={rootRef} className="absolute inset-0 h-full w-full">
      {SLIDES.map((slide, i) =>
        i > 0 && !preloadRest ? null : (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === active ? 1 : 0 }}
            aria-hidden={i === active ? undefined : true}
          >
            {/* mobiel (staand) */}
            <div className="absolute inset-0 md:hidden ls:hidden">
              <Image
                src={slide.mobileSrc ?? slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover ${slide.focus}`}
              />
            </div>
            {/* desktop, en telefoon liggend: brede foto past daar beter dan de staande */}
            <div className="absolute inset-0 hidden md:block ls:block">
              <Image
                src={slide.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover ${slide.desktopFocus ?? "object-center"}`}
              />
            </div>
            {slide.topShade && (
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/75 via-black/40 to-transparent md:h-56" />
            )}
          </div>
        ),
      )}
    </div>
  );
}
