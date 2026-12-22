"use client";

import { useRef, useState } from "react";
import { MEDIA } from "@/lib/media";

export default function CrusadesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const nextIdx = Math.round(ratio * (MEDIA.crusades.length - 1));
    setActiveIndex(nextIdx);
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(MEDIA.crusades.length - 1, idx));
    const maxScroll = el.scrollWidth - el.clientWidth;
    const targetLeft = (clamped / (MEDIA.crusades.length - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
    setActiveIndex(clamped);
  };

  return (
    <section className="relative bg-[#080808] py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto flex max-w-[1160px] flex-col sm:flex-row sm:items-end justify-between gap-6 px-4 sm:px-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-white">
            Taking the gospel
            <br />
            to the nations
          </h2>
          <p className="mt-3 max-w-md text-sm text-white/65 leading-relaxed">
            Dr. Paul and Dr. Becky have held crusades from Manila to Miami,
            from Paris to Kampala and from Riga to Lusaka.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label="Previous crusade"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121212] text-white/75 transition hover:border-[#e8ab36] hover:text-[#e8ab36] cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label="Next crusade"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121212] text-white/75 transition hover:border-[#e8ab36] hover:text-[#e8ab36] cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal Snap Carousel */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-[max(2rem,calc((100vw-1160px)/2+2rem))] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {MEDIA.crusades.map((item) => (
          <article
            key={item.city}
            className="snap-start shrink-0 w-[82vw] sm:w-[460px] lg:w-[500px] overflow-hidden rounded-2xl border border-white/10 bg-[#111]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={item.src}
                alt={`${item.city} — ${item.caption}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <span className="sr-only">{item.city}</span>
          </article>
        ))}
      </div>

      {/* 25 Pagination Dots */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 px-4">
        {MEDIA.crusades.map((item, idx) => (
          <button
            key={item.city}
            type="button"
            aria-label={`View ${item.city}`}
            onClick={() => scrollToSlide(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === activeIndex
                ? "w-4 bg-[#e8ab36]"
                : "w-1.5 bg-white/25 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
