"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import GoldCard from "@/components/GoldCard";

const FAQS = [
  {
    q: "When and where is the anniversary?",
    a: "23 to 29 November 2026, at the Glory Dome, Lord's Garden, Airport Road, Abuja.",
  },
  {
    q: "Do I need to register?",
    a: "Attendance at all services is free. However, international delegates needing airport pickup or accommodation support can submit the travel assistance form.",
  },
  {
    q: "I'm coming from outside Nigeria. Can you help with pickup or accommodation?",
    a: "Yes. Visit the International Guests page to share your flight details and hotel preferences ahead of arrival in Abuja.",
  },
  {
    q: "What is Kingdom Power & Glory?",
    a: "Kingdom Power & Glory is Dunamis International Gospel Centre's annual global convocation celebrating God's faithfulness, Word, miracles, and apostolic impartation.",
  },
  {
    q: "How do I share my testimony or my story?",
    a: "You can submit written testimonies or Sons of the Prophet stories directly on the Testimonies and Sons of the Prophet pages.",
  },
];

const TARGET_MS = new Date("2026-11-23T09:30:00+01:00").getTime();

function SplitDigitCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center overflow-hidden rounded-xl border border-[#e8ab36]/35 bg-[#121212] text-3xl sm:text-4xl font-bold tracking-tight text-[#f6c453] shadow-[0_14px_35px_rgba(0,0,0,0.75)]"
        style={{ perspective: "500px" }}
      >
        <span>{value}</span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/75"
        />
      </div>
      <span className="mt-2 text-[11px] uppercase tracking-widest text-white/50">
        {label}
      </span>
    </div>
  );
}

export default function FaqCountdownClosing() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [previewClock, setPreviewClock] = useState(false);

  useEffect(() => {
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = nowMs !== null ? Math.max(0, TARGET_MS - nowMs) : 0;
  const started = nowMs !== null && remaining === 0 && !previewClock;

  const displayMs = previewClock ? 12 * 86400000 + 7 * 3600000 + (60 - ((nowMs ?? 0) % 60000)) : remaining;
  const days = String(Math.floor(displayMs / 86400000)).padStart(2, "0");
  const hours = String(Math.floor((displayMs / 3600000) % 24)).padStart(2, "0");
  const mins = String(Math.floor((displayMs / 60000) % 60)).padStart(2, "0");
  const secs = String(Math.floor((displayMs / 1000) % 60)).padStart(2, "0");

  return (
    <div className="bg-[#080808]">
      {/* Scene 12A: FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <h2 className="text-center text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Questions people ask
          </h2>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-white/10 bg-[#111111]/90 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-white">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-9 w-12 shrink-0 items-center justify-center rounded-lg text-lg font-semibold transition ${
                        isOpen
                          ? "bg-[#e8ab36] text-[#080808]"
                          : "bg-[#1a1a1a] text-white/80 hover:bg-[#222]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-white/65">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scene 12B: Live Split-Flap Countdown & Closing GoldCard Medallion */}
      <section className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8 text-center">
        <div className="mx-auto max-w-[920px]">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Kingdom Power &amp; Glory
          </h2>
          <p className="mt-2 text-sm text-white/60">
            23 November at 9:30am, The Glory Dome, Abuja
          </p>

          {started ? (
            <div className="mt-8">
              <p className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#e8ab36]">
                It has started
              </p>
            </div>
          ) : (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              <SplitDigitCard value={days} label="Days" />
              <SplitDigitCard value={hours} label="Hours" />
              <SplitDigitCard value={mins} label="Minutes" />
              <SplitDigitCard value={secs} label="Seconds" />
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/impact"
              className="inline-flex items-center rounded-xl bg-[#e8ab36] px-6 py-3 text-sm font-semibold text-[#080808] transition hover:bg-[#f6c453]"
            >
              See the programme
            </Link>
            <button
              type="button"
              onClick={() => setPreviewClock((v) => !v)}
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-medium text-white/75 hover:border-[#e8ab36]/60 hover:text-white cursor-pointer"
            >
              {previewClock ? "Show Live Status" : "Preview Split-Flap Clock"}
            </button>
          </div>
        </div>

        {/* Dotted Arc + Closing GoldCard Medallion */}
        <div className="relative mx-auto mt-16 flex max-w-[1160px] justify-center pt-6 pb-8">
          <svg
            viewBox="0 0 1160 260"
            className="pointer-events-none absolute inset-x-0 top-12 h-[220px] w-full"
            fill="none"
          >
            <path
              d="M 40 240 Q 580 -40 1120 240"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
              strokeDasharray="3 6"
            />
          </svg>
          <div className="relative z-10 w-[205px] sm:w-[240px]">
            <GoldCard />
          </div>
        </div>
      </section>
    </div>
  );
}
