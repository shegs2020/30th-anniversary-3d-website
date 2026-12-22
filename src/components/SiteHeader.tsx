"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MEDIA } from "@/lib/media";

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/senior-pastor", label: "Senior Pastor" },
  { href: "/testimonies", label: "Testimonies" },
  { href: "/sons-of-the-prophet", label: "Sons of the Prophet" },
  { href: "/gallery", label: "Media Gallery" },
];

const MORE_LINKS = [
  { href: "/impact", label: "30 Years of Impact" },
  { href: "/international", label: "International Guests" },
  { href: "/#kpg", label: "KPG 2026 Programme" },
  { href: "/#faq", label: "FAQ" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto relative flex w-full max-w-[1180px] items-center justify-between gap-3 rounded-2xl border px-3.5 py-2 transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? "border-white/15 bg-[#0f0f0f]/80 shadow-[0_14px_45px_rgba(0,0,0,0.65)]"
            : "border-white/10 bg-[#0f0f0f]/45 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
        }`}
      >
        <Link href="/" className="flex items-center shrink-0">
          <img
            src={MEDIA.textures.lockupWhite}
            alt="Dunamis International Gospel Centre — 30 Years"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-white/80">
          {PRIMARY_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors whitespace-nowrap hover:text-[#e8ab36] ${
                  active ? "text-white font-semibold" : "text-white/75"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className="flex items-center gap-1 text-white/75 hover:text-[#e8ab36] transition-colors cursor-pointer"
              aria-expanded={moreOpen}
            >
              <span>More</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-3 w-52 rounded-xl border border-white/12 bg-[#111111]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                {MORE_LINKS.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="block rounded-lg px-3 py-2 text-[13px] text-white/80 hover:bg-white/8 hover:text-[#e8ab36] transition-colors"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <Link
            href="/invite"
            className="shine-sweep relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg border border-[#e8ab36]/60 bg-[#14110b]/90 px-3.5 py-2 text-[13px] font-medium text-[#f5e7c4] shadow-[0_0_18px_rgba(232,171,54,0.18)] transition hover:border-[#f6c453] hover:text-white"
          >
            <svg className="w-3.5 h-3.5 text-[#e8ab36]" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
              <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <span>Invite</span>
          </Link>

          <Link
            href="/social-card"
            className="inline-flex items-center rounded-lg bg-[#e8ab36] px-4 py-2 text-[13px] font-semibold text-[#080808] shadow-[0_4px_18px_rgba(232,171,54,0.3)] transition hover:bg-[#f6c453]"
          >
            I Am Attending
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2 text-white/85"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden absolute top-[62px] inset-x-3 rounded-2xl border border-white/12 bg-[#111111]/95 p-4 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col gap-1">
            {[...PRIMARY_LINKS, ...MORE_LINKS].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-white/85 hover:bg-white/8 hover:text-[#e8ab36]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            <Link
              href="/invite"
              className="flex items-center justify-center rounded-lg border border-[#e8ab36]/60 py-2 text-xs font-medium text-[#f5e7c4]"
            >
              Invite
            </Link>
            <Link
              href="/social-card"
              className="flex items-center justify-center rounded-lg bg-[#e8ab36] py-2 text-xs font-semibold text-[#080808]"
            >
              I Am Attending
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
