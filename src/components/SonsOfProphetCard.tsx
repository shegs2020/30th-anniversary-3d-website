import Link from "next/link";
import { MEDIA } from "@/lib/media";

export default function SonsOfProphetCard() {
  return (
    <section className="relative bg-[#080808] py-16 sm:py-24 px-4 sm:px-8">
      <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-8 sm:p-12 lg:grid-cols-12">
        <div className="flare-dots pointer-events-none absolute inset-0 opacity-35" />

        <div className="relative z-10 flex justify-center lg:col-span-5">
          <img
            src={MEDIA.sprites.glassCrown}
            alt="3D Refractive Glass Crown"
            className="h-[220px] sm:h-[260px] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
          />
        </div>

        <div className="relative z-10 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/80">
            <span className="text-[#e8ab36]" aria-hidden="true">✦</span>
            <span>Sons of the Prophet</span>
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Did you grow up in this house?
          </h2>
          <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-white/65">
            Thirty years means children dedicated here are now serving, preaching,
            building families, and carrying the same fire across nations.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/sons-of-the-prophet"
              className="inline-flex items-center rounded-xl bg-[#e8ab36] px-5 py-2.5 text-sm font-semibold text-[#080808] transition hover:bg-[#f6c453]"
            >
              Share your story
            </Link>
            <Link
              href="/sons-of-the-prophet"
              className="inline-flex items-center rounded-xl border border-[#e8ab36]/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#e8ab36] hover:text-[#e8ab36]"
            >
              Read the stories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
