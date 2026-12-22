import Link from "next/link";
import { MEDIA } from "@/lib/media";

export default function PastorsSpotlight() {
  return (
    <section className="relative bg-[#080808] py-20 sm:py-28 px-4 sm:px-8">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-white">
            Dr. Paul and Dr.
            <br />
            Becky Paul-Enenche
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70 max-w-md">
            Both were working as doctors when the call came. They left their jobs,
            moved to Abuja and lived in one room for 13 months while the church
            took root.
          </p>
          <Link
            href="/senior-pastor"
            className="mt-7 inline-flex items-center rounded-xl bg-[#e8ab36] px-6 py-3 text-sm font-semibold text-[#080808] transition hover:bg-[#f6c453]"
          >
            Read their story
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#111111]/85 p-3">
            <div className="group relative overflow-hidden rounded-xl">
              <img
                src={MEDIA.scenePhotos.pastorPaulHome}
                alt="Dr. Paul Enenche — Founder and Senior Pastor"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                <p className="text-sm font-semibold text-white">Dr. Paul Enenche</p>
                <p className="text-xs text-white/65">Founder and Senior Pastor</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl">
              <img
                src={MEDIA.scenePhotos.pastorBeckyHome}
                alt="Dr. Becky Paul-Enenche — Senior Pastor"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                <p className="text-sm font-semibold text-white">Dr. Becky Paul-Enenche</p>
                <p className="text-xs text-white/65">Senior Pastor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
