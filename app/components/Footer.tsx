import { DEFAULT_NAV } from './nav'
import CookieSettingsButton from './CookieSettingsButton'
import { SERVICES } from '../diensten/services'

export default function Footer() {
  return (
    <footer className="-mt-px bg-footer pt-16 pb-8 text-white/80">
      <div className="mx-auto grid max-w-container gap-10 px-6 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* width/height = verhouding van de SVG (3240 × 2786), zodat er geen
              verspringing is; lazy omdat de footer nooit bij binnenkomst in beeld is. */}
          <img
            src="/images/telesto-logo-color.svg"
            alt="Telesto Motors"
            width={93}
            height={80}
            loading="lazy"
            decoding="async"
            className="h-20 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm text-white/60">
            De onafhankelijke autoadviseur die luistert naar jouw wensen.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white">
            Menu
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {DEFAULT_NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white">
            Diensten
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <a href={`/diensten/${service.slug}`} className="transition-colors hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/60">
            <li><a href="mailto:info@telestomotors.nl" className="transition-colors hover:text-white">info@telestomotors.nl</a></li>
            <li><a href="tel:+31620779977" className="transition-colors hover:text-white">+31 (0)6 20 77 99 77</a></li>
            <li>Nederland</li>
            <li>KvK: 94648042</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white">
            Openingstijden
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/60">
            <li>Ma t/m vr: 09.00 - 22.00 (op afspraak)</li>
            <li>Za: 09.30 - 16.00 (op afspraak)</li>
            <li>Zo: op afspraak</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-container flex flex-col items-center gap-2 border-t border-white/10 px-6 pt-6 text-xs text-white/55 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Telesto Motors</span>
        <div className="flex items-center gap-4">
          <a href="/privacybeleid" className="transition-colors hover:text-white/70">
            Privacybeleid
          </a>
          <span className="text-white/20">·</span>
          <a href="/cookiebeleid" className="transition-colors hover:text-white/70">
            Cookiebeleid
          </a>
          <span className="text-white/20">·</span>
          <CookieSettingsButton />
        </div>
      </div>

      <p className="mx-auto mt-4 max-w-container px-6 text-center text-xs text-white/40">
        Gebouwd door{' '}
        <a
          href="https://bluestardevelopment.nl/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/55 transition-colors hover:text-white/80"
        >
          BlueStar Development
        </a>
      </p>
    </footer>
  )
}
