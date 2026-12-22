import PageHeader from "@/components/PageHeader";
import { MEDIA } from "@/lib/media";

const PILLARS = [
  { title: "Human Dignity", copy: "Restoring worth and purpose to broken lives.", icon: MEDIA.sprites.person },
  { title: "The Undiluted Word", copy: "Preaching Scripture with boldness, clarity, and signs following.", icon: MEDIA.sprites.bible },
  { title: "His Tangible Presence", copy: "Cultivating atmospheres of worship where God dwells.", icon: MEDIA.sprites.dove },
  { title: "Apostolic Fire", copy: "Equipping a generation with revival passion across the earth.", icon: MEDIA.sprites.flame },
];

const TIMELINE = [
  { year: "1996", title: "Three Days on the Mountain", copy: "A divine mandate in Jos led Dr. Paul & Dr. Becky to resign from medical practice and launch Dunamis in Abuja on 10 November 1996.", sprite: MEDIA.sprites.mountain },
  { year: "1997", title: "Canopy & Early Services", copy: "Worshippers gathered under humble canopies as salvations, healings, and explosive growth marked every service.", sprite: MEDIA.sprites.canopy },
  { year: "1999", title: "Area 1 Headquarters", copy: "The ministry established its Abuja headquarters at Area 1, rapidly expanding into overflow tents.", sprite: MEDIA.sprites.church },
  { year: "2014", title: "Nations Outreach Acceleration", copy: "International healing crusades multiplied across Africa, Europe, Asia, and the Americas.", sprite: MEDIA.sprites.cross },
  { year: "2018", title: "The Glory Dome Dedicated", copy: "The 100,000-capacity Glory Dome at Lord's Garden was dedicated to God completely debt-free.", sprite: MEDIA.sprites.dome },
  { year: "2023", title: "Expanding Global Campuses", copy: "Hundreds of branches worldwide preaching one undiluted message.", sprite: MEDIA.sprites.flag },
  { year: "2025", title: "109 Nations Gathered", copy: "Delegates from over 109 countries converged in Abuja for Kingdom Power & Glory.", sprite: MEDIA.sprites.plane },
  { year: "2026", title: "Compassion & Healing Missions", copy: "Mobile medical missions, orphanages, and educational scholarships transforming communities.", sprite: MEDIA.sprites.medical },
  { year: "Nov 2026", title: "30 Years — Same Mission. Greater Impact.", copy: "Celebrating three decades of God's faithfulness and stepping into an even greater harvest.", sprite: MEDIA.sprites.thirty },
];

export default function OurStoryPage() {
  return (
    <div className="bg-[#080808] pb-20">
      <PageHeader
        eyebrow="Our Story"
        title="30 Years of God's Faithfulness"
        subtitle="From a mountain instruction in 1996 and one rented room in Abuja to a 100,000-capacity sanctuary touching every continent."
      />

      {/* Glass Flame Spotlight */}
      <section className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[#111111] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-widest text-[#e8ab36]">10 November 1996</span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-semibold text-white">
              One Instruction. Unstoppable Harvest.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/65">
              Dunamis International Gospel Centre began after three days of fasting on a
              mountain near Jos. Leaving medicine behind, Dr. Paul and Dr. Becky obeyed God
              to raise a people of destiny, power, and holiness in Abuja.
            </p>
          </div>
          <div className="flex justify-center lg:col-span-5">
            <img
              src={MEDIA.sprites.glassFlame}
              alt="3D Refractive Glass Flame"
              className="h-[230px] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
            />
          </div>
        </div>
      </section>

      {/* 4 Mission Icons Grid */}
      <section className="mx-auto mt-16 max-w-[1160px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-[#111111] p-6"
            >
              <img src={p.icon} alt={p.title} className="h-14 w-14 object-contain" />
              <h3 className="mt-4 text-base font-semibold text-white">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/65">{p.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stacked Historical Timeline */}
      <section className="mx-auto mt-20 max-w-[920px] px-4 sm:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-semibold text-white">
          Milestones Through the Decades
        </h2>
        <div className="mt-10 space-y-5">
          {TIMELINE.map((item) => (
            <div
              key={item.year + item.title}
              className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-8"
            >
              <div>
                <span className="inline-block rounded-full bg-[#e8ab36]/15 px-3 py-1 text-xs font-semibold text-[#e8ab36]">
                  {item.year}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">
                  {item.copy}
                </p>
              </div>
              <img
                src={item.sprite}
                alt={item.title}
                className="h-24 w-24 shrink-0 object-contain drop-shadow-xl"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Crusade Highlights Grid */}
      <section className="mx-auto mt-20 max-w-[1160px] px-4 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-white">
          Global Gospel Crusades
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MEDIA.crusades.slice(0, 9).map((c) => (
            <div key={c.city} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <img src={c.src} alt={c.city} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
