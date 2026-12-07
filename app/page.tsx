import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "./diensten/services";
import ContactTabs from "./components/ContactTabs";
import StickyNav from "./components/StickyNav";
import ScrollAnimator from "./components/ScrollAnimator";
import SocialInstagram from "./components/SocialInstagram";
import ReviewsSpotlight from "./components/ReviewsSpotlight";
import PromiseShowcase from "./components/PromiseShowcase";
import HeroSlider from "./components/HeroSlider";
import BrandsMarquee from "./components/BrandsMarquee";
import SplitHeading from "./components/SplitHeading";
import CredentialsBar from "./components/CredentialsBar";

export default function Home() {
  return (
    <main id="home" className="bg-cream text-ink">
      {/* ===== Navbar ===== */}
      <StickyNav />

      {/* ===== Hero ===== */}
      <section className="relative flex min-h-[82svh] w-full items-center overflow-hidden bg-[#191D23] md:min-h-[88svh] md:items-start md:bg-transparent ls:min-h-[100svh] ls:items-end">
        <HeroSlider />
        {/* mobiel: extra donkere laag zodat de kop over de foto leesbaar blijft */}
        <div className="absolute inset-0 bg-black/45 md:hidden ls:hidden" />
        {/* liggend: tekst staat linksonder op de brede foto, dus daar verdonkeren */}
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-tr from-black/70 via-black/30 to-transparent ls:block" />
        {/* scrims — licht gehouden zodat de hero helder blijft, net genoeg voor leesbare tekst */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/5 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-container px-6 pt-24 pb-6 md:pt-32 md:pb-0 lg:pt-40 ls:pb-20 ls:pt-24">
          <div className="max-w-3xl">
            <SplitHeading
              as="h1"
              lines={['De plek waar jouw', 'droomauto werkelijkheid wordt']}
              lineClassName="[text-wrap:balance]"
              className="font-sans text-[clamp(2.25rem,10.6vw,2.5rem)]/[1.5] font-light uppercase tracking-[0.04em] text-white sm:text-5xl/[1.3] lg:text-6xl/[1.3] ls:text-[2rem]/[1.3]"
            />

            <div className="animate-fade-up mt-8 ls:mt-6" style={{ animationDelay: '0.2s' }}>
              <Link
                href="#diensten"
                className="btn-gold btn-label inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-wide"
              >
                Bekijk onze diensten
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Merken-marquee ===== */}
      <BrandsMarquee />

      {/* ===== Diensten ===== */}
      <section
        id="diensten"
        className="pt-16 pb-24"
        style={{ backgroundColor: '#191D23' }}
      >
        <div className="mx-auto max-w-container px-6">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="animate-on-scroll text-lg font-semibold uppercase tracking-widest text-bronze" data-delay="0s">
                Onze diensten
              </p>
              <SplitHeading
                lines={['Van zoektocht tot sleutels']}
                className="mt-3 font-serif text-4xl font-light uppercase leading-tight text-white sm:text-5xl lg:whitespace-nowrap"
              />
              <p className="animate-on-scroll mt-5 text-lg leading-relaxed text-white/65" data-delay="0.15s">
                Een auto kopen is een van de grootste aankopen die je doet.
                Wij begeleiden je van het eerste gesprek tot de overhandeling
                van de sleutels. Onafhankelijk, grondig en altijd met jouw
                belang voorop.
              </p>
            </div>
            <div className="animate-on-scroll flex-none" data-delay="0.25s">
              <Link
                href="/diensten"
                className="btn-gold btn-label group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                Bekijk alle diensten
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.slice(0, 3).map((d, i) => (
              <Link
                key={d.slug}
                href={`/diensten/${d.slug}`}
                className="animate-on-scroll group relative block h-[26rem] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-[30rem] ls:h-[21rem]"
                data-delay={`${0.1 + i * 0.12}s`}
              >
                <Image
                  src={d.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7 ls:p-5">
                  {/* md: drie smalle kolommen, dus lange woorden (PRIJSONDERHANDELING) afbreken */}
                  <h3 className="font-serif text-2xl font-medium leading-tight text-white sm:text-3xl md:hyphens-auto md:break-words ls:text-xl">
                    {d.title}
                  </h3>
                  <span className="mt-3 block h-0.5 w-12 bg-bronze" />
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">{d.shortBody}</p>
                  <span className="btn-label mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-bronze transition-colors group-hover:text-white">
                    Lees meer
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Onze belofte (kenmerken) ===== */}
      <PromiseShowcase />

      {/* ===== Kenmerken-balk (credentials) ===== */}
      <CredentialsBar />

      {/* ===== Waarom Telesto ===== */}
      <section id="over" className="overflow-hidden bg-cream text-ink">
        <div className="grid items-stretch lg:grid-cols-[1fr_1fr]">

          {/* Left: label boven, full-bleed foto eronder (crème erboven) */}
          <div className="order-2 flex flex-col lg:order-1">
            {/* Label alleen op desktop hier (linksboven het beeld) */}
            <p
              className="animate-on-scroll hidden text-center text-lg font-semibold uppercase tracking-widest text-bronze lg:block lg:pl-16 lg:pr-10 lg:pt-16 lg:pb-10 xl:pl-20"
              data-delay="0s"
            >
              Over ons
            </p>
            <div className="relative min-h-[300px] w-full flex-1 lg:min-h-[440px] lg:[-webkit-mask-image:linear-gradient(to_right,#000_50%,transparent_100%)] lg:[mask-image:linear-gradient(to_right,#000_50%,transparent_100%)]">
              <Image
                src="/images/over-ons-home.jpg"
                alt="Telesto Motors, persoonlijk auto-advies"
                fill
                className="object-cover object-[50%_center]"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
          </div>

          {/* Right: titel bovenin, tekst eronder (zoals de referentie) */}
          <div className="relative z-10 order-1 flex flex-col justify-between gap-10 px-8 py-14 lg:order-2 lg:py-16 lg:pl-14 xl:pl-20 lg:pr-14 xl:pr-20">
            <div>
              {/* Label alleen op mobiel hier (boven de koptekst) */}
              <p className="animate-on-scroll mb-4 text-lg font-semibold uppercase tracking-widest text-bronze lg:hidden" data-delay="0s">
                Over ons
              </p>
              <SplitHeading
                lines={['Onafhankelijk advies', 'altijd zonder', 'eigenbelang.']}
                className="font-serif text-4xl font-light uppercase leading-[1.4] tracking-[0.12em] text-ink sm:text-5xl lg:max-w-[48rem] lg:text-[4rem] lg:leading-[1.35]"
              />
            </div>
            <div>
              <p className="animate-on-scroll text-lg leading-relaxed text-ink/65" data-delay="0.15s">
                Sinds 2008 helpen wij particulieren en bedrijven aan de juiste auto.
                Omdat we onafhankelijk zijn, kiezen we nooit voor een merk: alleen
                voor jou. Met ruime kennis van elektrische en hybride auto&apos;s
                denken we mee over vandaag én morgen.
              </p>
              <ul className="animate-on-scroll mt-8 space-y-4" data-delay="0.28s">
                {[
                  "Volledig onafhankelijk, geen merkbinding",
                  "Specialist in elektrisch en hybride rijden",
                  "Persoonlijk contact, van eerste gesprek tot aflevering",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-bronze/15 text-bronze">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-ink/80">{point}</span>
                  </li>
                ))}
              </ul>
              <div
                className="animate-on-scroll mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
                data-delay="0.4s"
              >
                <a
                  href="#contact"
                  className="btn-gold btn-label inline-flex w-fit items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold"
                >
                  Plan een kennismaking
                </a>
                <Link
                  href="/over-ons"
                  className="btn-label group inline-flex items-center gap-1.5 text-sm font-semibold text-bronze transition-colors hover:text-bronze-dark"
                >
                  Meer over ons
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ===== Social / Instagram ===== */}
      <SocialInstagram />

      {/* ===== Klantreviews ===== */}
      <ReviewsSpotlight />

      {/* ===== Contact ===== */}
      <section id="contact" className="relative bg-cream pt-24 pb-20">
        <div className="relative z-10 mx-auto max-w-container px-6">
          {/* Centered header */}
          <div className="mx-auto max-w-xl text-center">
            <p className="animate-on-scroll text-lg font-semibold uppercase tracking-widest text-bronze" data-delay="0s">
              Contact
            </p>
            <SplitHeading
              lines={['Laten we kennismaken']}
              className="mt-3 font-serif text-4xl font-light uppercase leading-tight sm:text-5xl"
            />
            <p className="animate-on-scroll mt-5 text-lg leading-relaxed text-ink/65" data-delay="0.15s">
              Vertel ons jouw wensen in een paar stappen. Wij nemen binnen een werkdag contact op.
            </p>
          </div>

          {/* Form card centered below */}
          <div className="animate-on-scroll mt-12 w-full" data-delay="0.28s">
            <ContactTabs />
          </div>
        </div>
      </section>

      <ScrollAnimator />
    </main>
  );
}
