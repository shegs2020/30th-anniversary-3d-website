"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GoldCard from "@/components/GoldCard";

const CARD_COUNT = 20;
const HERO_CARD_INDEX = 10;

export default function YearStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const deck = deckRef.current;
    if (!section || !deck) return;

    const ctx = gsap.context(() => {
      const cards = deck.querySelectorAll<HTMLElement>("[data-stack-card]");
      const heroCard = deck.querySelector<HTMLElement>("[data-stack-hero]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 40%",
          end: "bottom 85%",
          scrub: 0.9,
        },
      });

      tl.fromTo(
        cards,
        { yPercent: 85, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.035,
          duration: 0.65,
          ease: "power2.out",
        },
        0
      );

      if (heroCard) {
        tl.fromTo(
          heroCard,
          { rotateY: 50, yPercent: 0 },
          {
            rotateY: 0,
            yPercent: -28,
            scale: 1.08,
            duration: 0.5,
            ease: "power2.out",
          },
          0.42
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#080808] min-h-[210svh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden px-4 sm:px-8 pt-24 pb-8">
        {/* Header & CTAs */}
        <div className="mx-auto w-full max-w-[1160px]">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Every year has a testimony
          </h2>
          <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-white/65">
            Healings, babies after years of waiting, jobs, exam results. If God has
            done something for you through this ministry, we&apos;d love to hear about it.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/testimonies"
              className="inline-flex items-center rounded-xl bg-[#e8ab36] px-5 py-2.5 text-sm font-semibold text-[#080808] transition hover:bg-[#f6c453]"
            >
              Share your testimony
            </Link>
            <Link
              href="/testimonies"
              className="inline-flex items-center rounded-xl border border-[#e8ab36]/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#e8ab36] hover:text-[#e8ab36]"
            >
              Read testimonies
            </Link>
          </div>
        </div>

        {/* 20-Card 3D Fanned Deck */}
        <div
          ref={deckRef}
          className="relative mx-auto mt-auto h-[360px] sm:h-[420px] w-full max-w-[1220px]"
          style={{ perspective: "2000px" }}
        >
          {Array.from({ length: CARD_COUNT }, (_, t) => {
            const frac = t / (CARD_COUNT - 1);
            const leftPct = (frac * 78 + 2).toFixed(2);
            const topPct = ((1 - frac) * 42 + 6).toFixed(2);
            const isHero = t === HERO_CARD_INDEX;

            return (
              <div
                key={t}
                data-stack-card=""
                data-stack-hero={isHero ? "1" : undefined}
                className="absolute w-[150px] sm:w-[205px]"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  zIndex: isHero ? 30 : CARD_COUNT - t,
                  transform: isHero
                    ? "rotateY(50deg)"
                    : "rotateY(18deg) rotateX(4deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                {isHero ? (
                  <GoldCard compact className="shadow-[0_28px_70px_rgba(232,171,54,0.42)]" />
                ) : (
                  <div className="aspect-[302/479] rounded-[16px] border border-white/10 bg-[#121212] shadow-[0_18px_40px_rgba(0,0,0,0.8)]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
