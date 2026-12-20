"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { InstagramPost, InstagramProfile } from "../lib/instagram";
import SplitHeading from "./SplitHeading";
import { useInView } from "./useInView";

import { InstagramGlyph } from "./SocialIcons";
import { INSTAGRAM_HREF as IG_URL } from "./nav";

const formatCount = new Intl.NumberFormat("nl-NL");

export default function InstagramSlider({ posts, profile }: { posts: InstagramPost[]; profile?: InstagramProfile }) {
  const base = posts.length;
  // Drie sets achter elkaar zodat de slider naadloos kan doorlopen (oneindig).
  const loop = [...posts, ...posts, ...posts];

  // ----- Oneindige slider -----
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(base); // start in de middelste set
  const [slideW, setSlideW] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string>();
  const avatarUrl = profile?.profilePictureUrl;
  const profilePicture = avatarUrl?.startsWith("https://") && avatarUrl !== failedAvatarUrl ? avatarUrl : undefined;

  // Breedte van één slide meten (incl. tussenruimte) — robuust bij elke breakpoint.
  useEffect(() => {
    const measure = () => {
      const first = trackRef.current?.children[0] as HTMLElement | undefined;
      if (first) {
        setSlideW(first.getBoundingClientRect().width);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const next = useCallback(() => setIndex((i) => i + 1), []);
  const prev = useCallback(() => setIndex((i) => i - 1), []);

  // Naadloze wrap: na de overgang terugspringen naar de gelijkwaardige echte set.
  const onTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (index >= base * 2 || index < base) {
      setAnimate(false);
      setIndex(base + (((index - base) % base) + base) % base);
    }
  };

  // Overgang weer inschakelen nadat de (onzichtbare) sprong is gezet.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setAnimate(true)),
    );
    return () => cancelAnimationFrame(id);
  }, [animate]);

  // Autoplay — geeft de "oneindige" beweging; pauzeert bij hover, verborgen tab
  // en wanneer de sectie buiten beeld staat (scheelt een re-render per 3,5s).
  useEffect(() => {
    if (paused || reduced || slideW === 0 || !inView) return;
    const id = setInterval(next, 2000);
    return () => clearInterval(id);
  }, [paused, reduced, slideW, inView, next]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Swipe op touch.
  const swipeX = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    swipeX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#14181E] py-8 sm:py-10 lg:py-12">
      {/* Titel boven de beelden */}
      <div className="mb-5 px-6 text-center sm:mb-6">
        <p
          className="animate-on-scroll text-lg font-semibold uppercase tracking-widest text-bronze"
          data-delay="0s"
        >
          Instagram
        </p>
        <SplitHeading
          lines={['Bekijk onze socials']}
          className="mt-2 font-serif text-3xl font-light uppercase leading-tight text-white sm:text-4xl lg:text-5xl"
        />
        <div className="animate-on-scroll mx-auto mt-5 flex w-fit flex-wrap items-center justify-center gap-x-6 gap-y-3" data-delay="0.18s">
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow flex items-center gap-3 text-left transition-colors hover:text-white"
          >
            {/* Instagram-ring: kleurverloop, dunne donkere rand, dan de avatar. */}
            <span className="shrink-0 rounded-full bg-[linear-gradient(45deg,#f9ce34_0%,#ee2a7b_55%,#6228d7_100%)] p-[2.5px]">
              <span className="block rounded-full bg-[#14181E] p-[2px]">
                <span className="relative block h-12 w-12 overflow-hidden rounded-full bg-[#20242B]">
                  <Image
                    src={profilePicture ?? "/images/telesto-logo-color.svg"}
                    alt=""
                    fill
                    unoptimized
                    onError={profilePicture ? () => setFailedAvatarUrl(profilePicture) : undefined}
                    className={profilePicture ? "object-cover" : "object-contain p-1.5"}
                  />
                </span>
              </span>
            </span>
            <span>
              <span className="block text-sm text-white/75">Telesto Motors</span>
              <span className="block text-base font-medium text-bronze">@{profile?.username || "telesto.motors"}</span>
            </span>
          </a>
          {(typeof profile?.followersCount === "number" || typeof profile?.followsCount === "number") && (
            <dl className="flex gap-5 text-left text-xs text-white/65">
              {typeof profile.followersCount === "number" && (
                <div className="flex flex-col-reverse">
                  <dt>Volgers</dt>
                  <dd className="text-base font-medium text-white">{formatCount.format(profile.followersCount)}</dd>
                </div>
              )}
              {typeof profile.followsCount === "number" && (
                <div className="flex flex-col-reverse">
                  <dt>Volgend</dt>
                  <dd className="text-base font-medium text-white">{formatCount.format(profile.followsCount)}</dd>
                </div>
              )}
            </dl>
          )}
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Volg Telesto Motors op Instagram"
            className="btn-gold btn-label inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
          >
            <InstagramGlyph className="h-4 w-4" />
            Volgen
          </a>
        </div>
      </div>

      {/* Full-bleed Instagram-kaarten */}
      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div
          className="overflow-hidden"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <div
            ref={trackRef}
            onTransitionEnd={onTransitionEnd}
            className="flex py-4"
            style={{
              transform: `translate3d(-${index * slideW}px, 0, 0)`,
              transition: animate
                ? "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
            }}
          >
            {loop.map((post, i) => {
              const clone = i < base || i >= base * 2;
              return (
                <div
                  key={i}
                  className="w-[68%] shrink-0 px-2 sm:w-1/3 sm:px-2.5 lg:w-1/5"
                  aria-hidden={clone}
                >
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={post.alt || "Bekijk onze Instagram"}
                    tabIndex={clone ? -1 : 0}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#20242B] ring-1 ring-inset ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                    draggable={false}
                  >
                    {/* Ook de Behold-URL's gaan door de Next-optimizer (host
                        staat in next.config) — dat scheelt ruim 100 KB per post
                        tegenover de originele JPEG's. */}
                    <Image
                      src={post.src}
                      alt={post.alt}
                      fill
                      className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 68vw"
                      draggable={false}
                    />
                    {post.isAlbum && (
                      <span className="absolute right-3 top-3 rounded-md bg-black/50 p-1.5 text-white" title="Meerdere foto's" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-4 w-4">
                          <rect x="3" y="3" width="13" height="13" rx="2" />
                          <path d="M8 20h10a2 2 0 0 0 2-2V8" />
                        </svg>
                      </span>
                    )}
                    <div className="absolute inset-0 flex flex-col justify-end gap-3 bg-gradient-to-t from-[#101418] via-[#101418]/80 to-[#101418]/35 p-4 text-left text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none xl:p-5">
                      {(typeof post.likeCount === "number" || typeof post.commentsCount === "number") && (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#e2c99f]">
                          {typeof post.likeCount === "number" && <span>{formatCount.format(post.likeCount)} likes</span>}
                          {typeof post.commentsCount === "number" && <span>{formatCount.format(post.commentsCount)} reacties</span>}
                        </div>
                      )}
                      <p className="line-clamp-5 whitespace-pre-line break-words text-sm leading-snug text-white/90">{post.caption || post.alt}</p>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Knop onder de beelden */}
      <div className="mt-5 px-6 text-center sm:mt-6">
        <a
          href={IG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold btn-label animate-on-scroll inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold shadow-lg transition-all duration-200 active:scale-[0.98]"
          data-delay="0.25s"
        >
          <InstagramGlyph className="h-5 w-5" />
          Ga naar onze Instagram
        </a>
      </div>
    </section>
  );
}
