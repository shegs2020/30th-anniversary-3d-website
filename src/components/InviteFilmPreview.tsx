"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MEDIA } from "@/lib/media";

export default function InviteFilmPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadSources, setLoadSources] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoadSources(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "600px" }
    );
    preloadObserver.observe(el);

    const playObserver = new IntersectionObserver(
      (entries) => {
        const video = videoRef.current;
        if (!video) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) return;

        if (entries[0]?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );
    playObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  return (
    <section className="relative bg-[#080808] py-16 sm:py-24 px-4 sm:px-8">
      <div
        ref={containerRef}
        className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-white/10 bg-[#111111]/90 p-7 sm:p-12 lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/80">
            <span className="text-[#e8ab36]" aria-hidden="true">✦</span>
            <span>Interactive 3D Invite</span>
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-white">
            Send an invitation
            <br />
            that feels personal
          </h2>
          <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-white/65">
            Engrave your name onto the sealed black-and-gold envelope, watch the crest
            open in 3D, or export a crisp vertical video to share on WhatsApp and
            Instagram.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/invite"
              className="inline-flex items-center rounded-xl bg-[#e8ab36] px-6 py-3 text-sm font-semibold text-[#080808] transition hover:bg-[#f6c453]"
            >
              Open 3D Invite Studio
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-6">
          <div className="relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/12 bg-black shadow-2xl">
            <video
              ref={videoRef}
              poster={MEDIA.films.invitationPoster}
              muted
              loop
              playsInline
              preload="metadata"
              className="aspect-[9/16] w-full object-cover"
            >
              {loadSources && (
                <>
                  <source src={MEDIA.films.invitationWebm} type="video/webm" />
                  <source src={MEDIA.films.invitationMp4} type="video/mp4" />
                </>
              )}
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
