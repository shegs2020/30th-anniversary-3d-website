import PageHeader from "@/components/PageHeader";
import { MEDIA } from "@/lib/media";

export default function SeniorPastorPage() {
  return (
    <div className="bg-[#080808] pb-20">
      <PageHeader
        eyebrow="Senior Pastors"
        title="Dr. Paul & Dr. Becky Paul-Enenche"
        subtitle="Called from medical practice to pastoral ministry in 1996, carrying a mantle of fire, integrity, worship, and healing to the nations."
      />

      <section className="mx-auto max-w-[1140px] space-y-8 px-4 sm:px-8">
        {/* Card 1: Dr. Paul */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl lg:col-span-5">
            <img
              src="/media/crusade-gallery-photos/pastor-paul-portrait.0-ekt0pk0yc5u.webp"
              alt="Dr. Paul Enenche"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <img src={MEDIA.sprites.crown} alt="" aria-hidden="true" className="h-10 w-10 object-contain" />
              <span className="text-xs uppercase tracking-widest text-[#e8ab36]">Founder &amp; Senior Pastor</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold text-white">Dr. Paul Enenche</h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70">
              A medical doctor by training who left active clinical practice at the instruction
              of God in 1996. Today his teachings, prophetic worship songs, and crusade
              gatherings have reached millions across Nigeria and over 109 nations.
            </p>
          </div>
        </div>

        {/* Card 2: Dr. Becky */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="flex items-center gap-3">
              <img src={MEDIA.sprites.heart} alt="" aria-hidden="true" className="h-10 w-10 object-contain" />
              <span className="text-xs uppercase tracking-widest text-[#e8ab36]">Senior Pastor</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold text-white">Dr. Becky Paul-Enenche</h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70">
              Co-laborer from day one, Dr. Becky Enenche leads impactful women&apos;s ministries,
              educational initiatives, hospital outreach, and joyful teaching of the Word
              alongside her husband.
            </p>
          </div>
          <div className="order-1 overflow-hidden rounded-2xl lg:order-2 lg:col-span-5">
            <img
              src="/media/crusade-gallery-photos/pastor-becky-portrait.3qobr3grz0jt4.webp"
              alt="Dr. Becky Paul-Enenche"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Combined Feature Photo */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111]">
          <img
            src="/media/crusade-gallery-photos/senior-pastors.198wur3bcbnsq.webp"
            alt="Dr. Paul and Dr. Becky Paul-Enenche together"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
