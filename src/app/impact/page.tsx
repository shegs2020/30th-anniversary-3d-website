import PageHeader from "@/components/PageHeader";
import { MEDIA } from "@/lib/media";

const METRICS = [
  { label: "Sanctuary", metric: "100,000+ Seats", desc: "The Glory Dome dedicated debt-free in 2018.", icon: MEDIA.sprites.dome },
  { label: "Outreach", metric: "Food & Shelter", desc: "Homes for orphans and weekly community welfare.", icon: MEDIA.sprites.house },
  { label: "The Word", metric: "24/7 Broadcast", desc: "Reaching millions across Dunamis TV & radio.", icon: MEDIA.sprites.mic },
  { label: "Global Reach", metric: "109+ Nations", desc: "Annual international delegates gathered at KPG.", icon: MEDIA.sprites.world },
  { label: "Missions", metric: "6 Continents", desc: "Healing & deliverance crusades in major world capitals.", icon: MEDIA.sprites.plane },
  { label: "Longevity", metric: "30 Years", desc: "Unbroken revival fire from 1996 to 2026.", icon: MEDIA.sprites.thirty },
  { label: "Growth", metric: "Thousands of Plants", desc: "Thriving branches across Nigeria and the diaspora.", icon: MEDIA.sprites.sprout },
  { label: "Education", metric: "Scholarships", desc: "Funding tuition and books for thousands of youths.", icon: MEDIA.sprites.cap },
  { label: "Media Archive", metric: "Decades of Sermons", desc: "Free teachings, songs, and prophetic decrees.", icon: MEDIA.sprites.play },
];

const PROGRAMME = [
  { day: "Mon 23 Nov", title: "Opening Night: Open Heavens", time: "9:30 AM & 5:00 PM WAT" },
  { day: "Tue 24 Nov", title: "Word, Worship & Healing", time: "8:00 AM & 5:00 PM WAT" },
  { day: "Wed 25 Nov", title: "Ministers & Leaders Summit", time: "8:00 AM & 5:00 PM WAT" },
  { day: "Thu 26 Nov", title: "Night of Destiny & Prophetic Impartation", time: "8:00 AM & 5:00 PM WAT" },
  { day: "Fri 27 Nov", title: "30th Anniversary Miracle Night", time: "8:00 AM & 6:00 PM WAT" },
  { day: "Sat 28 Nov", title: "Youth, Music & Destiny Empowerment", time: "9:00 AM WAT" },
  { day: "Sun 29 Nov", title: "Grand Thanksgiving & Covenant Service", time: "7:30 AM WAT" },
];

export default function ImpactPage() {
  return (
    <div className="bg-[#080808] pb-20">
      <PageHeader
        eyebrow="30 Years of Impact"
        title="Lives Transformed Across Nations"
        subtitle="Three decades of salvation, healing, humanitarian welfare, and global crusades — plus the full Kingdom Power & Glory 2026 schedule."
      />

      {/* 9-Card 3D Sprite Bento Grid */}
      <section className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111111] p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#e8ab36]">{m.label}</span>
                  <h2 className="mt-2 text-2xl font-semibold text-white">{m.metric}</h2>
                </div>
                <img src={m.icon} alt={m.label} className="h-16 w-16 shrink-0 object-contain" />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/65">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KPG 2026 Programme Schedule */}
      <section className="mx-auto mt-20 max-w-[920px] px-4 sm:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-semibold text-white">
          Kingdom Power &amp; Glory 2026 Schedule
        </h2>
        <p className="mt-2 text-center text-sm text-white/60">
          23 to 29 November 2026 · The Glory Dome, Lord&apos;s Garden, Airport Road, Abuja
        </p>

        <div className="mt-8 space-y-3">
          {PROGRAMME.map((item) => (
            <div
              key={item.day}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#111111] px-6 py-4"
            >
              <div>
                <span className="text-xs font-semibold text-[#e8ab36]">{item.day}</span>
                <p className="text-base font-medium text-white">{item.title}</p>
              </div>
              <span className="text-xs font-medium text-white/65">{item.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
