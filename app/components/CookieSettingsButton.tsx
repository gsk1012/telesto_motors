'use client'

import { openCookieSettings } from './consent'

/** Footerknop die het cookievenster opent, ook als het zwevende icoon onderaan verdwijnt. */
export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="transition-colors hover:text-white/70"
    >
      Cookie-instellingen
    </button>
  )
}
