import Link from "next/link";
import { MEDIA } from "@/lib/media";

export default function FourPillarsBento() {
  return (
    <section className="relative bg-[#080808] py-16 sm:py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-end">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-white lg:col-span-6">
            Thirty years of
            <br />
            God&apos;s faithfulness
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white/65 lg:col-span-6">
            In 1996, a young couple held on to one instruction from God and started a
            church in Abuja. Thirty years on, we want to say thank you, and we&apos;d
            love you to be there when we do.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Pillar 1 */}
          <div className="bg-ticks relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-8 lg:col-span-5 min-h-[255px]">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-[#171717] px-3 py-1 text-xs text-white/80">
              <span aria-hidden="true">✦</span> Since 1996
            </span>
            <div className="mt-12">
              <h3 className="text-lg font-semibold text-white">It started with a fast</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Three days on a mountain near Jos, and a clear word from God: go to
                Abuja.
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-ticks relative grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-8 lg:col-span-7 min-h-[255px]">
            <div className="relative z-10 flex flex-col justify-between sm:col-span-7">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-[#171717] px-3 py-1 text-xs text-white/80">
                <span aria-hidden="true">✦</span> Our home
              </span>
              <div className="mt-10">
                <h3 className="text-lg font-semibold text-white">The Glory Dome</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  A 100,000-capacity sanctuary, dedicated in 2018 and built without debt.
                </p>
              </div>
            </div>
            <div className="relative flex items-center justify-center sm:col-span-5">
              <img
                src={MEDIA.sprites.glassPillar}
                alt="Refractive 3D Glass Pillar"
                className="h-[220px] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
              />
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-ticks relative grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-8 lg:col-span-7 min-h-[255px]">
            <div className="relative z-10 flex flex-col justify-between sm:col-span-7">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-[#171717] px-3 py-1 text-xs text-white/80">
                <span aria-hidden="true">✦</span> Our mandate
              </span>
              <div className="mt-10">
                <h3 className="text-lg font-semibold text-white">Why we exist</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Restoring human destinies through the power of the Word, worship,
                  and the Holy Spirit.
                </p>
              </div>
            </div>
            <div className="relative flex items-center justify-center sm:col-span-5">
              <img
                src={MEDIA.sprites.glassFlame}
                alt="Refractive 3D Glass Flame"
                className="h-[205px] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
              />
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="bg-ticks relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-8 lg:col-span-5 min-h-[255px]">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-[#171717] px-3 py-1 text-xs text-white/80">
              <span aria-hidden="true">✦</span> Our reach
            </span>
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-white">
                Branches all over Nigeria and around the world
              </h3>
              <Link
                href="/our-story"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#e8ab36] hover:text-[#f6c453] transition"
              >
                <span>Read our story</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
