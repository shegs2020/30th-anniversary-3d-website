import AmbientBackdrop from "@/components/AmbientBackdrop";
import { MEDIA } from "@/lib/media";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#080808] pt-32 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-8">
      <AmbientBackdrop showFlare />

      {/* Left & Right 3D Refractive Glass Tubes */}
      <img
        src={MEDIA.sprites.glassTube}
        alt=""
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -left-24 top-16 w-[250px] -rotate-12 opacity-85 drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
      />
      <img
        src={MEDIA.sprites.glassTube}
        alt=""
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -right-24 top-12 w-[250px] rotate-45 opacity-85 drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
      />

      <div className="relative z-10 mx-auto max-w-[780px] text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-3.5 py-1 text-xs text-white/85">
          <span className="text-[#e8ab36]" aria-hidden="true">✦</span>
          <span>{eyebrow}</span>
        </span>
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/65">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
