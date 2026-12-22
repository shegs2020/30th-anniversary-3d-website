import Link from "next/link";
import { MEDIA } from "@/lib/media";

export default function SiteFooter() {
  const marqueeSlides = [...MEDIA.crusades.slice(0, 12), ...MEDIA.crusades.slice(0, 12)];

  return (
    <footer className="relative border-t border-white/10 bg-[#080808] pt-16 pb-12">
      {/* Infinite Photo Marquee */}
      <div className="px-4 sm:px-8">
        <p className="mx-auto max-w-[1160px] text-xs font-medium uppercase tracking-widest text-white/45">
          Photographs from the crusades
        </p>
      </div>

      <div className="mt-5 overflow-hidden">
        <div className="marquee-track gap-4 px-2">
          {marqueeSlides.map((slide, i) => (
            <div
              key={`${slide.city}-${i}`}
              className="h-32 w-52 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#111]"
            >
              <img
                src={slide.src}
                alt={slide.city}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Footer Navigation Grid */}
      <div className="mx-auto mt-16 grid max-w-[1160px] grid-cols-1 gap-10 px-4 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <img
            src={MEDIA.textures.lockupWhite}
            alt="Dunamis International Gospel Centre — 30th Anniversary"
            className="h-10 w-auto object-contain"
          />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Dunamis International Gospel Centre · Celebrating 30 Years of God&apos;s
            Faithfulness (1996 – 2026) at The Glory Dome, Abuja.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:col-span-7 text-sm">
          <div>
            <p className="font-semibold text-white">Explore</p>
            <ul className="mt-3 space-y-2 text-white/60">
              <li><Link href="/our-story" className="hover:text-[#e8ab36]">Our Story</Link></li>
              <li><Link href="/senior-pastor" className="hover:text-[#e8ab36]">Senior Pastor</Link></li>
              <li><Link href="/impact" className="hover:text-[#e8ab36]">30 Years of Impact</Link></li>
              <li><Link href="/gallery" className="hover:text-[#e8ab36]">Media Gallery</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white">Participate</p>
            <ul className="mt-3 space-y-2 text-white/60">
              <li><Link href="/invite" className="hover:text-[#e8ab36]">Send 3D Invite</Link></li>
              <li><Link href="/social-card" className="hover:text-[#e8ab36]">I Am Attending Card</Link></li>
              <li><Link href="/testimonies" className="hover:text-[#e8ab36]">Testimonies</Link></li>
              <li><Link href="/sons-of-the-prophet" className="hover:text-[#e8ab36]">Sons of the Prophet</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white">Visit</p>
            <ul className="mt-3 space-y-2 text-white/60">
              <li><Link href="/international" className="hover:text-[#e8ab36]">International Guests</Link></li>
              <li><Link href="/#kpg" className="hover:text-[#e8ab36]">KPG 2026</Link></li>
              <li><Link href="/#faq" className="hover:text-[#e8ab36]">FAQ</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1160px] flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 px-4 sm:px-8 pt-6 text-xs text-white/45">
        <p>© 2026 Dunamis International Gospel Centre · Dunamis@30</p>
        <p>Same Mission. Greater Impact.</p>
      </div>
    </footer>
  );
}
