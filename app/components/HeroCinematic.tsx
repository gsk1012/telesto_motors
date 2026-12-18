'use client'

import Image, { getImageProps } from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import SplitHeading from './SplitHeading'
import { useInView } from './useInView'

/*
 * Cinematische homepage-hero met wisselende foto's (crossfade).
 *
 * Lagen, van achter naar voor:
 *  1. Foto met een scherpstellende intro en een lichte zoom per slide.
 *  2. Kleurlagen: koude foto krijgt een warme bronsgloed + scrims voor leesbaarheid,
 *     onderaan naadloos verloop naar de merkenbalk (#191D23).
 *  3. Zachte mist die bij de opwaaiende sneeuw op de foto past.
 *  4. Tekst + CTA's.
 */

// `desktopFocus` staat voluit met md:/ls:-prefix, zodat Tailwind de classes in de broncode vindt.
type Slide = {
  src: string
  mobileSrc?: string
  alt: string
  desktopFocus: string
  logoSrc?: string
}

const CAR_SLIDES: Slide[] = [
  { src: '/images/hero/hero-bmw-x5-breed.webp', mobileSrc: '/images/hero/hero-bmw-x5-m.webp', alt: 'Zwarte BMW X5 rijdt door opwaaiende sneeuw tussen ijswanden', desktopFocus: 'md:object-[20%_center] ls:object-[20%_center]' },
  { src: '/images/hero/hero-mercedes-s-ver6.webp', mobileSrc: '/images/hero/hero-mercedes-s-m.webp', alt: 'Premium auto geselecteerd door Telesto', desktopFocus: 'md:object-[50%_center] ls:object-[50%_center]' },
]

const DESKTOP_SLIDES: Slide[] = [
  ...CAR_SLIDES,
  { src: '/images/hero/hero-telesto-background.webp', alt: '', desktopFocus: '', logoSrc: '/images/telesto-logo-color.svg' },
]

// Wanneer de brede foto geldt: vanaf md, en op een telefoon in liggende stand
// (zelfde query als het Tailwind `ls:`-scherm in tailwind.config.ts).
const LANDSCAPE_PHONE_MEDIA = '(orientation: landscape) and (max-height: 500px) and (max-width: 1023px)'
const DESKTOP_MEDIA = `(min-width: 768px), ${LANDSCAPE_PHONE_MEDIA}`
const MOBILE_MEDIA = `(width < 768px), ${LANDSCAPE_PHONE_MEDIA}`

/*
 * Eén <picture> per slide in plaats van twee losse <Image>'s die met CSS worden
 * verborgen. Een verborgen <img> wordt namelijk gewoon gedownload, en met
 * `priority` kregen beide versies ook nog een preload: elke bezoeker haalde zo
 * de mobiele én de brede foto op. Met <source media> kiest de browser er één.
 */
function HeroPicture({ slide, first }: { slide: Slide; first: boolean }) {
  const common = { alt: slide.alt, fill: true, sizes: '100vw' } as const
  const priority = first ? ({ loading: 'eager', fetchPriority: 'high' } as const) : {}
  const { props: { srcSet: desktopSrcSet } } = getImageProps({ ...common, src: slide.src })
  const { props: mobile } = getImageProps({ ...common, ...priority, src: slide.mobileSrc ?? slide.src })
  return (
    <picture>
      {slide.mobileSrc && <source media={DESKTOP_MEDIA} srcSet={desktopSrcSet} sizes="100vw" />}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt zit in de props */}
      <img {...mobile} className={`object-cover object-center ${slide.desktopFocus}`} />
    </picture>
  )
}

const INTERVAL = 5000

export default function HeroCinematic() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, '0px')
  const [active, setActive] = useState(0)
  const [showLogo, setShowLogo] = useState(false)
  const slides = showLogo ? DESKTOP_SLIDES : CAR_SLIDES
  const activeIndex = active % slides.length
  // Slide 2+ pas laden als de pagina klaar is, zodat de eerste (LCP) niet concurreert.
  const [preloadRest, setPreloadRest] = useState(false)

  useEffect(() => {
    const arm = () => setPreloadRest(true)
    if (document.readyState === 'complete') {
      const t = setTimeout(arm, 300)
      return () => clearTimeout(t)
    }
    window.addEventListener('load', arm, { once: true })
    const fallback = setTimeout(arm, 2500)
    return () => {
      window.removeEventListener('load', arm)
      clearTimeout(fallback)
    }
  }, [])

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_MEDIA)
    const update = () => setShowLogo(!mobile.matches)
    update()
    mobile.addEventListener('change', update)
    return () => mobile.removeEventListener('change', update)
  }, [])

  // Wisselt alleen zolang de hero in beeld is.
  useEffect(() => {
    if (!preloadRest || !inView) return
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL)
    return () => clearInterval(id)
  }, [preloadRest, inView, slides.length])

  // Pauzeer de foto- en mistanimaties zodra de hero uit beeld is.
  useEffect(() => {
    sectionRef.current?.toggleAttribute('data-offscreen', !inView)
  }, [inView])

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(max(640px,min(82lvh,100svh))_+_2rem)] w-full overflow-hidden bg-[#191D23] md:min-h-[88svh] ls:min-h-[100svh]"
    >
      {/* ===== 1. Foto ===== */}
      <div className="hero-intro absolute inset-0">
        {slides.map((slide, i) =>
          i > 0 && !preloadRest ? null : (
            <div
              key={slide.src}
              className="hero-slide absolute inset-0 transition-opacity duration-1000 ease-in-out"
              style={{ opacity: i === activeIndex ? 1 : 0 }}
              aria-hidden={i === activeIndex ? undefined : true}
            >
              {/* mobiel: foto omhoog geschoven zodat de auto bovenin staat en de tekst
                  eronder op donkere grond leesbaar is (niet over de grille) */}
              <div className="hero-photo absolute inset-x-0 top-[-30%] h-full md:top-0 ls:top-0">
                <HeroPicture slide={slide} first={i === 0} />
                {slide.logoSrc && (
                  <Image
                    src={slide.logoSrc}
                    alt="Telesto Motors"
                    width={3240}
                    height={2786}
                    className="hero-logo absolute left-[76%] top-[48%] h-auto w-[min(24vw,21rem)]"
                  />
                )}
              </div>
            </div>
          ),
        )}
      </div>

      {/* ===== 2. Kleur & leesbaarheid ===== */}
      {/* warme bronsgloed over de koude foto, zodat hij bij de huisstijl past */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{ background: 'radial-gradient(ellipse 70% 80% at 12% 55%, rgba(198,168,122,0.55), transparent 70%)' }}
      />
      {/* desktop: links donker voor de tekst */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block ls:block"
        style={{ background: 'linear-gradient(90deg, rgba(20,24,30,0.88) 0%, rgba(20,24,30,0.55) 32%, rgba(20,24,30,0) 58%)' }}
      />
      {/* mobiel: auto boven, tekst onder → onderste helft naar effen donker */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden ls:hidden"
        style={{ background: 'linear-gradient(180deg, rgba(20,24,30,0.65) 0%, rgba(20,24,30,0.15) 20%, rgba(20,24,30,0.48) 36%, rgba(25,29,35,0.94) 50%, #191D23 64%)' }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#191D23]/90 via-[#191D23]/40 to-transparent ls:block" />
      {/* onderkant: naadloos over in de merkenbalk */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#191D23] via-[#191D23]/60 to-transparent" />

      {/* ===== 3. Mist ===== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-[-20%] bottom-[8%] h-[38%] overflow-hidden">
        <div
          className="hero-mist absolute inset-0 opacity-60 blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse 30% 45% at 30% 70%, rgba(235,242,250,0.28), transparent 70%), radial-gradient(ellipse 35% 40% at 75% 60%, rgba(235,242,250,0.22), transparent 70%)',
          }}
        />
      </div>

      {/* ===== 4. Tekst ===== */}
      <div className="relative z-20 mx-auto flex w-full max-w-container flex-col justify-end px-6 pb-10 pt-36 md:justify-center md:pb-28 md:pt-28 ls:justify-end ls:pb-14 ls:pt-20">
        <div className="max-w-3xl">
          <SplitHeading
            as="h1"
            eager
            lines={['De plek waar jouw', 'droomauto werkelijkheid wordt']}
            highlightWords={['droomauto']}
            highlightClassName="text-gold-gradient"
            lineClassName="[text-wrap:balance]"
            className="font-sans text-[clamp(2rem,9.4vw,2.5rem)]/[1.25] font-light uppercase tracking-[0.04em] text-white sm:text-5xl/[1.3] lg:text-6xl/[1.3] ls:text-[2rem]/[1.3]"
          />

          <p
            className="animate-fade-up mt-6 max-w-lg text-base/relaxed [text-wrap:balance] text-white/90 sm:text-lg/relaxed md:text-white/75 ls:mt-3 ls:text-base/relaxed ls:text-white/90"
            style={{ animationDelay: '0.55s' }}
          >
            Jouw onafhankelijke autoadviseur: wij zoeken, keuren en onderhandelen. Jij stapt alleen nog in.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 ls:mt-5"
            style={{ animationDelay: '0.75s' }}
          >
            <Link
              href="#diensten"
              className="btn-gold btn-label inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-wide"
            >
              Bekijk onze diensten
            </Link>
            <Link
              href="/contact#formulier"
              className="btn-label group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-white/85 transition-colors hover:text-white"
            >
              Plan een kennismaking
              <svg className="h-4 w-4 text-[#e2c99f] transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

    </section>
  )
}
