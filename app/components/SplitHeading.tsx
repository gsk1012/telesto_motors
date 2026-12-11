'use client'

import { useEffect, useRef, useState } from 'react'

/*
 * Woord-voor-woord reveal (zoals morgeninternet.nl): elk woord komt van
 * onderin (translateY 100%) met een overshoot/veer-easing naar zijn plek,
 * licht na elkaar gestaggerd. `lines` renderen als losse blokregels zodat
 * bestaande handmatige <br/>-opmaak vervangen kan worden.
 */
interface SplitHeadingProps {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  lineClassName?: string
  /** Extra classes per regel (zelfde index als `lines`), bv. één regel in brons. */
  lineClassNames?: (string | undefined)[]
  /** Extern gestuurde zichtbaarheid (bv. één trigger voor een hele sectie met
   * meerdere koppen). Laat weg voor het standaardgedrag: eigen IntersectionObserver. */
  revealed?: boolean
  /** Reveal direct bij het laden, via pure CSS (standaard voor h1). Bedoeld voor
   * koppen die bij binnenkomst al in beeld staan: de tekst hoeft dan niet op
   * het laden en hydrateren van JavaScript te wachten voordat hij verschijnt. */
  eager?: boolean
  /** Woorden die een eigen class krijgen (bv. een goudverloop), exact zoals ze in `lines` staan. */
  highlightWords?: string[]
  highlightClassName?: string
}

export default function SplitHeading({ lines, as: Tag = 'h2', className = '', lineClassName = '', lineClassNames, revealed, eager = Tag === 'h1', highlightWords, highlightClassName = '' }: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [ownVisible, setOwnVisible] = useState(false)
  const visible = revealed ?? ownVisible
  // Zelfde beweging, maar als CSS-animatie (.split-word-in) die meteen afspeelt.
  const onLoad = eager && revealed === undefined

  useEffect(() => {
    if (onLoad || revealed !== undefined) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOwnVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [revealed, onLoad])

  let wordIndex = 0

  return (
    <Tag ref={ref} className={className}>
      {lines.map((rawLine, li) => {
        // Een regel die eindigt op een zacht afbreekstreepje (\u00AD) toont visueel een "-",
        // maar die komt via CSS (::after) en niet in de tekst: zo leest een zoekmachine
        // "Prijsonderhandeling" in plaats van "Prijs- onderhandeling".
        const joined = rawLine.endsWith('\u00AD')
        const line = joined ? rawLine.slice(0, -1) : rawLine
        return (
        <span key={li} className={`block ${lineClassName} ${lineClassNames?.[li] ?? ''}`}>
          {line.split(' ').map((word, wi) => {
            const i = wordIndex++
            return (
              <span
                key={wi}
                className={`inline-block ${onLoad ? 'split-word-in' : ''} ${highlightWords?.includes(word) ? highlightClassName : ''} ${joined && wi === line.split(' ').length - 1 ? "after:content-['-']" : ''}`}
                style={
                  onLoad
                    ? { animationDelay: `${(i * 0.05).toFixed(2)}s` }
                    : {
                        opacity: visible ? 1 : 0,
                        transform: visible ? 'translateY(0)' : 'translateY(100%)',
                        transition: `opacity 2s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.05}s, transform 2s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.05}s`,
                      }
                }
              >
                {word}
                {wi < line.split(' ').length - 1 ? '\u00A0' : li < lines.length - 1 && !joined ? ' ' : ''}
              </span>
            )
          })}
        </span>
        )
      })}
    </Tag>
  )
}
