import type { Metadata } from 'next'
import StickyNav from '../components/StickyNav'
import { DEFAULT_NAV } from '../components/nav'
import ScrollAnimator from '../components/ScrollAnimator'
import ParallaxImage from '../components/ParallaxImage'
import SplitHeading from '../components/SplitHeading'
import FaqAccordion from '../components/FaqAccordion'
import { FAQ_CATEGORIES } from '../lib/faq-categories'

const DESCRIPTION =
  'Antwoorden op de meest gestelde vragen over Telesto Motors: onze werkwijze, de pakketten, technische keuring, elektrisch en hybride rijden en financiering.'

export const metadata: Metadata = {
  title: 'Veelgestelde vragen',
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: 'https://telestomotors.nl/veelgestelde-vragen',
    siteName: 'Telesto Motors',
    title: 'Veelgestelde vragen | Telesto Motors',
    description: DESCRIPTION,
    images: [
      {
        url: '/images/faq/hero-audi.jpg',
        width: 1536,
        height: 1024,
        alt: 'Telesto Motors, veelgestelde vragen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veelgestelde vragen | Telesto Motors',
    description: DESCRIPTION,
    images: ['/images/faq/hero-audi.jpg'],
  },
  alternates: {
    canonical: 'https://telestomotors.nl/veelgestelde-vragen',
  },
}

function PhoneIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  )
}

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_CATEGORIES.flatMap((c) => c.items).map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://telestomotors.nl' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Veelgestelde vragen',
        item: 'https://telestomotors.nl/veelgestelde-vragen',
      },
    ],
  }

  return (
    <main className="bg-[#14181E] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StickyNav links={DEFAULT_NAV} logoHref="/" ctaHref="/contact#formulier" />

      {/* ===== Hero ===== */}
      <section className="relative flex min-h-[82svh] w-full items-end overflow-hidden md:min-h-[88svh] md:items-center ls:min-h-[100svh] ls:items-end">
        <ParallaxImage
          src="/images/faq/hero-audi.jpg"
          alt="Vier Audi's, waaronder een RS6 Avant en RS3, op een oprit tussen bomen in het zonlicht"
          priority
          className="object-cover object-[60%_center] md:object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-container px-6 pb-14 pt-32 md:pb-0 md:pt-24 ls:pb-20 ls:pt-24">
          <div className="max-w-2xl">
            <SplitHeading
              as="h1"
              eager
              lines={['Veelgestelde', 'vragen']}
              className="font-sans text-4xl/[1.3] font-light uppercase tracking-[0.04em] text-white sm:text-5xl/[1.3] lg:text-6xl/[1.3] ls:text-3xl/[1.25]"
            />
            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg ls:mt-3 ls:text-base"
              style={{ animationDelay: '0.2s' }}
            >
              Alles over onze werkwijze, de pakketten, de keuring en de financiering. Staat je vraag er
              niet tussen? Dan beantwoorden we die graag persoonlijk.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Vragen per onderwerp ===== */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-container px-6">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            {/* Links: onderwerpen */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="animate-on-scroll text-lg font-semibold uppercase tracking-widest text-bronze" data-delay="0s">
                Onderwerpen
              </p>
              <nav aria-label="Onderwerpen" className="mt-4">
                <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
                  {FAQ_CATEGORIES.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className="block rounded-full px-4 py-2 text-sm text-white/70 ring-1 ring-white/15 transition-colors hover:text-white hover:ring-bronze/60 lg:rounded-none lg:px-0 lg:py-3 lg:text-lg lg:ring-0 lg:hover:ring-0"
                      >
                        {c.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Rechts: accordions per onderwerp */}
            <div className="space-y-16">
              {FAQ_CATEGORIES.map((c) => (
                <div key={c.id} id={c.id} className="scroll-mt-28">
                  <h2 className="animate-on-scroll font-serif text-3xl/[1.3] font-light text-white sm:text-4xl/[1.3]" data-delay="0s">
                    {c.title}
                  </h2>
                  <p className="animate-on-scroll mb-6 mt-2 text-white/60" data-delay="0.06s">
                    {c.intro}
                  </p>
                  <FaqAccordion items={c.items} variant="dark" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Afsluitende CTA ===== */}
      <section className="relative -mt-px overflow-hidden bg-footer px-6 py-16 sm:py-24">
        <div className="relative z-10 mx-auto max-w-5xl">
          <div
            className="animate-on-scroll relative overflow-hidden rounded-3xl bg-[#22262E] px-8 py-12 text-white ring-1 ring-bronze/50 sm:px-14 sm:py-16"
            data-delay="0s"
            style={{ boxShadow: 'inset 0 0 44px 0 rgba(166,132,99,0.22), 0 30px 70px -24px rgba(0,0,0,0.6)' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(166,132,99,0.32), transparent 70%)' }}
            />
            <div className="relative flex flex-col gap-9 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
              <div className="max-w-md">
                <SplitHeading
                  lines={['Staat je vraag', 'er niet tussen?']}
                  className="font-serif text-3xl/[1.3] font-light text-white sm:text-4xl/[1.3]"
                />
                <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
                  Stel hem gerust. We denken vrijblijvend met je mee en geven een eerlijk antwoord.
                </p>
              </div>
              <div className="flex w-full flex-none flex-col items-stretch gap-4 sm:w-auto sm:items-center">
                <a
                  href="/contact#formulier"
                  className="btn-gold btn-label inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold"
                >
                  Plan een kennismaking
                </a>
                <a
                  href="tel:+31620779977"
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4" />
                  +31 (0)6 20 77 99 77
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScrollAnimator />
    </main>
  )
}
