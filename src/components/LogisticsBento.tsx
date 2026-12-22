import Link from "next/link";
import { MEDIA } from "@/lib/media";

export default function LogisticsBento() {
  return (
    <section className="relative bg-[#080808] py-16 sm:py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Coming from the 23rd to the 29th?
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Tall Social Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-8 lg:col-span-5 lg:row-span-2 min-h-[440px]">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Tell people you&apos;re coming
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/65 max-w-xs">
                Take a photo, add your name and you&apos;ll get your own card to post.
              </p>
              <Link
                href="/social-card"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#e8ab36] transition"
              >
                <span>Make my card</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>

            <div className="relative mt-8 flex justify-center">
              <div className="flare-dots pointer-events-none absolute inset-0 opacity-45" />
              <img
                src={MEDIA.textures.sampleCard}
                alt="Sample I Am Attending Social Card"
                className="relative z-10 w-[210px] sm:w-[230px] -rotate-3 rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:rotate-0"
              />
            </div>
          </div>

          {/* Card 2: Glory Dome Location */}
          <div className="grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-3xl border border-white/10 bg-[#111111] lg:col-span-7">
            <div className="flex flex-col justify-between p-7 sm:p-8 sm:col-span-6">
              <div>
                <h3 className="text-xl font-semibold text-white">Where to find us</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  The Glory Dome, Lord&apos;s Garden, Airport Road, Abuja. We start on 23
                  November at 9:30am.
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=The+Glory+Dome+Abuja"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center rounded-xl bg-[#e8ab36] px-5 py-2.5 text-sm font-semibold text-[#080808] transition hover:bg-[#f6c453]"
              >
                Get directions
              </a>
            </div>
            <div className="sm:col-span-6 min-h-[220px]">
              <img
                src={MEDIA.scenePhotos.domeExterior}
                alt="The Glory Dome Exterior, Abuja"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Card 3: International Guests */}
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-8 lg:col-span-7">
            <div className="relative z-10 max-w-sm">
              <h3 className="text-xl font-semibold text-white">
                Coming from outside Nigeria?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                Fill one short form and tell us if you need airport pickup or somewhere
                to stay.
              </p>
              <Link
                href="/international"
                className="mt-6 inline-flex items-center rounded-xl border border-[#e8ab36]/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#e8ab36] hover:text-[#e8ab36]"
              >
                Fill the form
              </Link>
            </div>

            <div className="relative flex justify-center sm:justify-end">
              <div className="flare-dots pointer-events-none absolute inset-0 opacity-45" />
              <img
                src={MEDIA.sprites.plane}
                alt="3D Airplane Icon"
                className="relative z-10 w-[140px] sm:w-[165px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.75)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
