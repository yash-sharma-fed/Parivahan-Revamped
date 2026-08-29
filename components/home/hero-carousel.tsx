"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type Banner = {
  id: string;
  tag: string;
  title: string;
  copy: string;
  href: string;
  cta: string;
  image: string;
  alt: string;
  /** Which corner the artwork leaves empty, so the caption never covers the subject. */
  tone: "light" | "dark";
};

const banners: Banner[] = [
  {
    id: "learner",
    tag: "Now contactless",
    title: "Take the learner’s test from home",
    copy: "Identity checks, the ₹200 fee, and a 10-question test in one sitting. The digital license issues as soon as you pass.",
    href: "/licence/learner",
    cta: "Start a learner’s license",
    image: "/banners/learner-licence.webp",
    alt: "A young woman taking an online driving-theory test on a laptop at a sunlit desk at home",
    tone: "light",
  },
  {
    id: "rahat",
    tag: "Road accident cover",
    title: "Cashless care in the golden hour",
    copy: "Eligible road accident treatment is cashless up to ₹1.5 lakh for 7 days, if the first hospitalisation happens within 24 hours.",
    href: "/sos",
    cta: "Open the emergency card",
    image: "/banners/golden-hour.webp",
    alt: "An ambulance travelling a dusk highway toward a hospital while other traffic clears a lane",
    tone: "dark",
  },
  {
    id: "transfer",
    tag: "Before money changes hands",
    title: "Check a used vehicle in 30 seconds",
    copy: "Finance, challans, PUC, and interstate NOC in one verdict, with the realistic date the transfer can actually finish.",
    href: "/vehicle/lookup",
    cta: "Run a free check",
    image: "/banners/ownership-transfer.webp",
    alt: "A seller handing scooter keys to a buyer who is holding the vehicle documents",
    tone: "light",
  },
  {
    id: "puc",
    tag: "Needs a visit",
    title: "Find a PUC centre near you",
    copy: "Emission testing still needs a physical visit. We say so plainly, and most successful tests link to your record the same day.",
    href: "/vehicle/puc",
    cta: "Book a PUC check",
    image: "/banners/puc-check.webp",
    alt: "A technician taking an emission reading at a roadside pollution testing booth",
    tone: "light",
  },
];

const INTERVAL = 6500;

/**
 * Hero banner rotator, in the spirit of the notice carousels citizens already expect on
 * government portals, but each slide links to a service rather than a PDF. Captions are
 * real text over the artwork rather than baked into the image, so they stay translatable,
 * selectable, and readable to a screen reader.
 */
export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);

  const go = useCallback((next: number) => setIndex((next + banners.length) % banners.length), []);

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % banners.length), INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused]);

  const banner = banners[index]!;

  return <section
    className="relative overflow-hidden rounded-lg border border-white/20 bg-blue-90 shadow-3"
    aria-roledescription="carousel"
    aria-label="Transport service highlights"
    onMouseEnter={() => setPaused(true)}
    onMouseLeave={() => setPaused(false)}
    onFocusCapture={() => setPaused(true)}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
    onTouchStart={(event) => { startX.current = event.touches[0]?.clientX ?? null; }}
    onTouchEnd={(event) => {
      if (startX.current === null) return;
      const delta = (event.changedTouches[0]?.clientX ?? startX.current) - startX.current;
      if (Math.abs(delta) > 45) go(index + (delta < 0 ? 1 : -1));
      startX.current = null;
    }}
    onKeyDown={(event) => {
      if (event.key === "ArrowRight") { event.preventDefault(); go(index + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(index - 1); }
    }}
  >
    <div className="relative aspect-[4/3] w-full">
      {banners.map((item, itemIndex) => <div
        key={item.id}
        className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${itemIndex === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={itemIndex !== index}
      >
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 42vw"
          priority={itemIndex === 0}
          className="object-cover"
        />
      </div>)}

      {/* Scrim keeps the caption legible while leaving the upper artwork uncovered */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(6,42,84,.97) 0%, rgba(6,42,84,.93) 26%, rgba(6,42,84,.55) 48%, rgba(6,42,84,.12) 66%, rgba(6,42,84,0) 80%)" }}
      />

      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6" aria-live="polite">
        <span className="inline-flex rounded-full bg-saffron px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[.08em] text-white">{banner.tag}</span>
        <h2 className="mt-3 text-balance text-xl font-bold leading-tight sm:text-2xl">{banner.title}</h2>
        <p className="mt-2 max-w-prose text-pretty text-sm text-blue-10">{banner.copy}</p>
        <Link href={banner.href} className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-white px-4 font-semibold text-blue-80 no-underline hover:bg-blue-10">
          {banner.cta}<ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </div>

    <div className="flex items-center gap-1 border-t border-white/15 bg-blue-90 px-3 py-2">
      <button onClick={() => go(index - 1)} className="grid size-9 place-items-center rounded-sm text-white hover:bg-white/15" aria-label="Previous highlight">
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <ul className="flex items-center gap-0.5" role="tablist" aria-label="Choose a highlight">
        {banners.map((item, itemIndex) => <li key={item.id} role="presentation">
          <button
            role="tab"
            aria-selected={itemIndex === index}
            aria-label={`${itemIndex + 1} of ${banners.length}: ${item.title}`}
            onClick={() => go(itemIndex)}
            className="group grid size-7 place-items-center"
          >
            <span className={`block h-1.5 rounded-full transition-[width,background-color] ${itemIndex === index ? "w-6 bg-white" : "w-1.5 bg-white/45 group-hover:bg-white/80"}`} />
          </button>
        </li>)}
      </ul>
      <button onClick={() => setPaused((value) => !value)} aria-pressed={paused} className="ml-auto grid size-9 place-items-center rounded-sm text-white hover:bg-white/15" aria-label={paused ? "Resume highlights" : "Pause highlights"}>
        {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      </button>
      <button onClick={() => go(index + 1)} className="grid size-9 place-items-center rounded-sm text-white hover:bg-white/15" aria-label="Next highlight">
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>
    </div>
  </section>;
}
