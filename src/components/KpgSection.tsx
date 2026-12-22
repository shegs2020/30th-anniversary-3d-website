import Link from "next/link";
import { MEDIA } from "@/lib/media";

const MINISTERS = [
  "Papa E.A. Adeboye",
  "Archbishop Margaret Idahosa",
  "Bishop David Oyedepo",
  "Dr. Paul & Dr. Becky Paul-Enenche",
];

export default function KpgSection() {
  return (
    <section id="kpg" className="relative bg-[#080808] py-16 sm:py-24 px-4 sm:px-8">
      <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 items-center overflow-hidden rounded-3xl border border-white/10 bg-[#111111]/95 lg:grid-cols-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-20 h-[420px] w-[420px] rounded-full bg-[#e8ab36]/15 blur-[95px]"
        />

        <div className="relative z-10 p-8 sm:p-12 lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-white">
            Join us for Kingdom
            <br />
            Power &amp; Glory
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70 max-w-md">
            Our yearly anniversary conference runs from 23 to 29 November. This
            year&apos;s theme is <strong className="font-semibold text-white">Open Heavens</strong>, and
            these are the guests joining our Senior Pastors.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-white/85">
            {MINISTERS.map((name) => (
              <li key={name} className="flex items-center gap-2.5">
                <span className="text-[#e8ab36]" aria-hidden="true">✦</span>
                <span>{name}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/impact"
            className="mt-8 inline-flex items-center rounded-xl bg-[#e8ab36] px-6 py-3 text-sm font-semibold text-[#080808] transition hover:bg-[#f6c453]"
          >
            See the programme
          </Link>
        </div>

        <div className="relative z-10 flex items-end justify-end self-end lg:col-span-6">
          <img
            src={MEDIA.scenePhotos.kpgGuests}
            alt="Kingdom Power and Glory 2026 Guest Ministers"
            className="w-full max-w-[560px] object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
