"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import { MEDIA } from "@/lib/media";

const INNER_COINS = [
  { src: MEDIA.sprites.thirty, alt: "Thirty Years coin", size: 78, angle: -90, radius: 196, scatterX: 0.05, scatterY: -0.75 },
  { src: MEDIA.sprites.dove, alt: "His Presence dove coin", size: 68, angle: -56, radius: 204, scatterX: 0.55, scatterY: -0.65 },
  { src: MEDIA.sprites.crown, alt: "Lifting Power crown coin", size: 66, angle: -24, radius: 190, scatterX: 0.72, scatterY: -0.35 },
  { src: MEDIA.sprites.chain, alt: "Delivering Power chain coin", size: 62, angle: 16, radius: 202, scatterX: 0.85, scatterY: 0.1 },
  { src: MEDIA.sprites.globe, alt: "The Nations globe coin", size: 64, angle: 50, radius: 202, scatterX: 0.65, scatterY: 0.55 },
  { src: MEDIA.sprites.mountain, alt: "High Places mountain coin", size: 58, angle: 76, radius: 198, scatterX: 0.25, scatterY: 0.8 },
  { src: MEDIA.sprites.dome, alt: "The Glory Dome coin", size: 76, angle: 108, radius: 206, scatterX: -0.1, scatterY: 0.85 },
  { src: MEDIA.sprites.cross, alt: "Saving Power cross coin", size: 76, angle: 138, radius: 206, scatterX: -0.6, scatterY: 0.68 },
  { src: MEDIA.sprites.heartAlt, alt: "Healing Power heart coin", size: 66, angle: 168, radius: 194, scatterX: -0.82, scatterY: 0.25 },
  { src: MEDIA.sprites.flameAlt, alt: "Dunamis Flame coin", size: 68, angle: 198, radius: 196, scatterX: -0.85, scatterY: -0.2 },
  { src: MEDIA.sprites.bibleAlt, alt: "The Word bible coin", size: 64, angle: 232, radius: 196, scatterX: -0.45, scatterY: -0.62 },
];

const OUTER_COINS = [
  { src: MEDIA.sprites.crossAlt, alt: "Gold cross coin", size: 48, angle: -30 },
  { src: MEDIA.sprites.doveAlt, alt: "Gold dove coin", size: 52, angle: 12 },
  { src: MEDIA.sprites.thirtyAlt, alt: "Gold thirty coin", size: 48, angle: 48 },
  { src: MEDIA.sprites.crownGold, alt: "Gold crown coin", size: 44, angle: 102 },
  { src: MEDIA.sprites.flame, alt: "Gold flame coin", size: 46, angle: 142 },
  { src: MEDIA.sprites.domeAlt, alt: "Glory Dome gold coin", size: 52, angle: 176 },
  { src: MEDIA.sprites.heart, alt: "Heart coin", size: 46, angle: 214 },
  { src: MEDIA.sprites.bible, alt: "Word coin", size: 44, angle: 256 },
];

export default function HeroRing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Fine-pointer desktop 3D parallax lean
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      let onMove: ((e: PointerEvent) => void) | null = null;
      if (finePointer) {
        const cx = gsap.quickTo(centerRef.current, "x", { duration: 0.6, ease: "power3.out" });
        const cy = gsap.quickTo(centerRef.current, "y", { duration: 0.6, ease: "power3.out" });
        const ix = gsap.quickTo(innerRef.current, "x", { duration: 0.7, ease: "power3.out" });
        const iy = gsap.quickTo(innerRef.current, "y", { duration: 0.7, ease: "power3.out" });
        const ox = gsap.quickTo(outerRef.current, "x", { duration: 0.85, ease: "power3.out" });
        const oy = gsap.quickTo(outerRef.current, "y", { duration: 0.85, ease: "power3.out" });

        onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          cx(nx * -12);
          cy(ny * -10);
          ix(nx * 24);
          iy(ny * 18);
          ox(nx * 44);
          oy(ny * 30);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
      }

      // Scroll-scrubbed coin scatter & seal shrink
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=125%",
          scrub: 0.85,
        },
      });

      tl.to(headlineRef.current, { y: -70, opacity: 0, ease: "power1.in" }, 0);
      tl.to(centerRef.current, { scale: 0.74, opacity: 0.15, ease: "power1.in" }, 0);
      tl.to(outerRef.current, { scale: 1.28, opacity: 0, y: 120, ease: "power1.in" }, 0);

      const coinNodes = section.querySelectorAll<HTMLElement>("[data-hero-coin]");
      coinNodes.forEach((node) => {
        const sx = Number(node.dataset.sx || "0");
        const sy = Number(node.dataset.sy || "0.5");
        tl.to(
          node,
          {
            x: () => sx * Math.max(window.innerWidth, window.innerHeight) * 0.52,
            y: () => (sy + 0.35) * window.innerHeight * 0.65,
            scale: 1.45,
            opacity: 0,
            ease: "power1.in",
          },
          0
        );
      });

      return () => {
        if (onMove) window.removeEventListener("pointermove", onMove);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-4 pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      <AmbientBackdrop showFlare />

      {/* Top Typography */}
      <div ref={headlineRef} className="relative z-20 text-center">
        <p className="text-[13px] sm:text-sm font-medium tracking-wide text-[#e8ab36]">
          23 to 29 November 2026 · The Glory Dome, Abuja
        </p>
        <h1 className="mt-2.5 text-[34px] sm:text-[54px] lg:text-[62px] font-semibold leading-[1.08] tracking-tight text-white">
          Same Mission. Greater Impact.
        </h1>
      </div>

      {/* Center 3D Orbital Stage */}
      <div className="relative z-10 my-auto flex h-[430px] sm:h-[490px] w-full max-w-[1160px] items-center justify-center">
        {/* Outer Elliptical Track (Desktop lg+) */}
        <div
          ref={outerRef}
          className="pointer-events-none absolute hidden lg:flex items-center justify-center"
        >
          <div
            className="relative h-[370px] w-[370px]"
            style={{ transform: "scaleX(2.22)" }}
          >
            <div className="absolute inset-0 rounded-full border border-dashed border-[#e8ab36]/18" />
            <div
              className="absolute inset-0"
              style={{ animation: "heroOrbitOuter 52s linear infinite" }}
            >
              {OUTER_COINS.map((coin, i) => {
                const rad = (coin.angle * Math.PI) / 180;
                const x = (Math.cos(rad) * 185).toFixed(2);
                const y = (Math.sin(rad) * 185).toFixed(2);
                return (
                  <div
                    key={coin.alt}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                    }}
                  >
                    <div style={{ animation: "heroCounterOuter 52s linear infinite" }}>
                      <div style={{ transform: "scaleX(0.45)" }}>
                        <img
                          src={coin.src}
                          alt={coin.alt}
                          width={coin.size}
                          height={coin.size}
                          className="object-contain opacity-85 drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)]"
                          style={{
                            animation: `heroCoinDance ${4.4 + (i % 3) * 0.7}s ease-in-out ${i * 0.3}s infinite`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center Medallion + SVG Seal Text + Rays */}
        <div
          ref={centerRef}
          className="relative flex items-center justify-center"
        >
          <img
            src={MEDIA.textures.rays}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute h-[380px] w-[380px] sm:h-[460px] sm:w-[460px] max-w-none object-contain opacity-45 mix-blend-screen"
            style={{ animation: "heroRaysSpin 90s linear infinite" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[240px] w-[240px] rounded-full bg-[#e8ab36]/20 blur-[48px]"
            style={{ animation: "heroHaloPulse 3.6s ease-in-out infinite" }}
          />

          {/* Dashed circle & Circular Text */}
          <svg
            viewBox="0 0 280 280"
            className="pointer-events-none relative h-[250px] w-[250px] sm:h-[290px] sm:w-[290px]"
            style={{ animation: "heroSealSpin 26s linear infinite" }}
          >
            <defs>
              <path
                id="heroSealCircle"
                d="M 140, 140 m -108, 0 a 108,108 0 1,1 216,0 a 108,108 0 1,1 -216,0"
              />
            </defs>
            <circle
              cx="140"
              cy="140"
              r="128"
              fill="none"
              stroke="rgba(232,171,54,0.28)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <text
              fill="#e7d2a4"
              fontSize="10.2"
              fontWeight="600"
              letterSpacing="2.45"
            >
              <textPath href="#heroSealCircle" startOffset="0%">
                THIRTY YEARS OF GOD&apos;S FAITHFULNESS · SINCE 1996 · SAME MISSION · GREATER IMPACT ·
              </textPath>
            </text>
          </svg>

          <img
            src={MEDIA.textures.crestOfficial}
            alt="Dunamis 30th Anniversary Crest"
            className="absolute h-[145px] w-[145px] sm:h-[172px] sm:w-[172px] object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
            style={{ animation: "heroCrestPop 1.1s cubic-bezier(0.22,1,0.36,1) forwards" }}
          />
        </div>

        {/* Inner Ring of 11 Coins */}
        <div
          ref={innerRef}
          className="pointer-events-none absolute flex items-center justify-center"
        >
          <div className="relative h-[330px] w-[330px] sm:h-[400px] sm:w-[400px]">
            <div className="absolute inset-4 rounded-full border border-dashed border-[#e8ab36]/15" />
            <div
              className="absolute inset-0"
              style={{ animation: "heroOrbitInner 30s linear infinite" }}
            >
              {INNER_COINS.map((coin, idx) => {
                const rad = (coin.angle * Math.PI) / 180;
                const r = coin.radius;
                const x = (Math.cos(rad) * r).toFixed(2);
                const y = (Math.sin(rad) * r).toFixed(2);
                return (
                  <div
                    key={coin.alt}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                    }}
                  >
                    <div
                      data-hero-coin=""
                      data-sx={coin.scatterX}
                      data-sy={coin.scatterY}
                    >
                      <div style={{ animation: "heroCounterInner 30s linear infinite" }}>
                        <img
                          src={coin.src}
                          alt={coin.alt}
                          style={{
                            width: `clamp(${Math.round(coin.size * 0.65)}px, 6vw, ${coin.size}px)`,
                            height: `clamp(${Math.round(coin.size * 0.65)}px, 6vw, ${coin.size}px)`,
                            animation: `heroCoinDance ${3.6 + (idx % 4) * 0.55}s ease-in-out ${idx * 0.25}s infinite`,
                          }}
                          className="object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.85)]"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Primary Hero CTA */}
      <div className="relative z-20 flex items-center justify-center gap-3.5">
        <Link
          href="/social-card"
          className="inline-flex items-center rounded-xl bg-[#e8ab36] px-7 py-3.5 text-sm font-semibold text-[#080808] shadow-[0_12px_32px_rgba(232,171,54,0.3)] transition hover:bg-[#f6c453] hover:scale-[1.02]"
        >
          I Am Attending
        </Link>

        <div className="hidden sm:flex items-center gap-2 text-xs text-white/80">
          <svg className="h-5 w-5 text-[#e8ab36]" viewBox="0 0 24 24" fill="none">
            <path
              d="M19 6C13 6 8.5 9 6 15M6 15l4-1M6 15l-.5-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="leading-tight text-left">
            Get your social
            <br />
            card here
          </span>
        </div>
      </div>
    </section>
  );
}
