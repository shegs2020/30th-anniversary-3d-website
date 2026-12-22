"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { MEDIA } from "@/lib/media";

interface GalleryItem {
  title: string;
  category: "Crusades" | "Glory Dome" | "Worship & Prayer" | "Compassion";
  src: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  ...MEDIA.crusades.slice(0, 12).map((c) => ({
    title: c.city,
    category: "Crusades" as const,
    src: c.src,
  })),
  { title: "Glory Dome Interior Panorama", category: "Glory Dome", src: "/media/crusade-gallery-photos/dome-interior-wide.0329hhjd71pnm.webp" },
  { title: "Glory Dome Grounds & Sanctuary", category: "Glory Dome", src: "/media/crusade-gallery-photos/dome-grounds.1ovw7-21bbko8.webp" },
  { title: "Overflow Crowd at the Dome", category: "Glory Dome", src: "/media/crusade-gallery-photos/dome-crowd.2j63fq07cju6d.webp" },
  { title: "Hands Lifted in Worship", category: "Worship & Prayer", src: "/media/crusade-gallery-photos/hands-raised.22fv7bqk67gbu.webp" },
  { title: "Prayer Line & Impartation", category: "Worship & Prayer", src: "/media/crusade-gallery-photos/prayer-line.2c_pnxt138umz.webp" },
  { title: "Surrender at the Altar", category: "Worship & Prayer", src: "/media/crusade-gallery-photos/surrender.0c7lo8gw44_y5.webp" },
  { title: "Free Medical Outreach Care", category: "Compassion", src: "/media/crusade-gallery-photos/medical-care.3vapf-ahjb7c3.webp" },
  { title: "Welfare Food Outreach", category: "Compassion", src: "/media/crusade-gallery-photos/welfare-food.17-pjdlpsjffw.webp" },
];

const CATEGORIES = ["All", "Crusades", "Glory Dome", "Worship & Prayer", "Compassion"] as const;

export default function GalleryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GALLERY_ITEMS.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const qOk = !q || item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  return (
    <div className="bg-[#080808] pb-24">
      <PageHeader
        eyebrow="Media Gallery"
        title="Moments Across 30 Years"
        subtitle="Browse curated photography from global gospel crusades, worship encounters at The Glory Dome, and humanitarian outreach."
      />

      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                  category === cat
                    ? "bg-[#e8ab36] text-[#080808]"
                    : "border border-white/15 bg-[#121212] text-white/75 hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or moment..."
            className="w-full sm:w-64 rounded-xl border border-white/15 bg-[#121212] px-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#e8ab36] focus:outline-none"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setLightbox(item)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111] text-left cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-4">
                <span className="text-[11px] uppercase tracking-wider text-[#e8ab36]">
                  {item.category}
                </span>
                <p className="mt-0.5 text-sm font-semibold text-white">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl border border-white/15 bg-[#111]"
          >
            <img src={lightbox.src} alt={lightbox.title} className="max-h-[75vh] w-full object-contain bg-black" />
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs text-[#e8ab36]">{lightbox.category}</p>
                <p className="text-base font-semibold text-white">{lightbox.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-lg border border-white/20 px-3 py-1.5 text-xs text-white hover:border-[#e8ab36] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
