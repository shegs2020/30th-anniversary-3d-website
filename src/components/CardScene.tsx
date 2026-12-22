"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import GoldCard from "@/components/GoldCard";
import { MEDIA } from "@/lib/media";

const IMPACT_STORIES = [
  {
    title: "Lives changed",
    copy: "Thirty years of people being healed and given a fresh start.",
    src: MEDIA.scenePhotos.destiniesRaised,
    alt: "Dr. Paul Enenche praying for a child",
    position: "lg:col-start-1 lg:row-start-1 lg:justify-self-start",
  },
  {
    title: "Ministering the Word",
    copy: "Dr. Becky Paul-Enenche, ministering the Word with joy.",
    src: MEDIA.scenePhotos.pastorBeckyBurgundy,
    alt: "Dr. Becky Paul-Enenche ministering with a microphone",
    position: "lg:col-start-3 lg:row-start-1 lg:justify-self-end",
  },
  {
    title: "Reaching out",
    copy: "Food for families, homes for orphans, scholarships for students.",
    src: MEDIA.scenePhotos.welfare,
    alt: "Welfare distribution to community families",
    position: "lg:col-start-1 lg:row-start-2 lg:justify-self-end lg:mt-4",
  },
  {
    title: "The nations come",
    copy: "People from 109 countries visited the Glory Dome in 2025.",
    src: MEDIA.scenePhotos.nationsCrowd,
    alt: "International delegates holding flags at the Glory Dome",
    position: "lg:col-start-3 lg:row-start-2 lg:justify-self-start lg:mt-4",
  },
];

export default function CardScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // 3D gold card tilt-to-flat descent
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          {
            rotateZ: -6,
            rotateY: -18,
            scale: 0.86,
            transformPerspective: 1400,
          },
          {
            rotateZ: 0,
            rotateY: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.9,
            },
          }
        );
      }

      // Floating 3D glass & gold props drifting upward on scroll
      section.querySelectorAll<HTMLElement>("[data-passing-prop]").forEach((el) => {
        const yTo = Number(el.dataset.y || "-180");
        const rotTo = Number(el.dataset.rot || "18");
        gsap.to(el, {
          y: yTo,
          rotation: rotTo,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });

      // SVG connector arc & lines reveal when docking at stage
      if (arcRef.current && stageRef.current) {
        gsap.fromTo(
          arcRef.current,
          { strokeDashoffset: 1200 },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          stageRef.current.querySelectorAll("[data-story-card]"),
          { opacity: 0, y: 28, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.14,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 68%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#080808] pt-10 pb-24"
    >
      <AmbientBackdrop showFlare />

      {/* Top Runway with Sleeve & Floating 3D Glass Props */}
      <div className="relative mx-auto flex min-h-[125svh] max-w-[1280px] flex-col items-center px-4">
        {/* Top Brushed-Metal Notched Sleeve */}
        <div className="relative z-20 flex flex-col items-center">
          <div className="relative h-[300px] w-[225px] sm:h-[330px] sm:w-[248px]">
            {/* Peeking Card preview behind sleeve notch */}
            <div className="pointer-events-none absolute inset-x-3 bottom-1 z-0 flex justify-center">
              <div className="w-[168px]">
                <GoldCard compact />
              </div>
            </div>

            {/* Brushed dark sleeve with radial semicircular thumb notch */}
            <div
              className="relative z-10 h-full w-full rounded-[18px] border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
              style={{
                background:
                  "repeating-conic-gradient(from 180deg at 50% 100%, rgba(255,255,255,0.035) 0deg 2deg, rgba(0,0,0,0.22) 2deg 5deg), linear-gradient(145deg, #272729 0%, #141416 55%, #0c0c0e 100%)",
                maskImage:
                  "radial-gradient(circle 48px at 50% 100%, transparent 98%, black 100%)",
                WebkitMaskImage:
                  "radial-gradient(circle 48px at 50% 100%, transparent 98%, black 100%)",
              }}
            >
              <div className="flex flex-col items-start gap-3 p-4">
                <img
                  src={MEDIA.textures.emblemOfficial}
                  alt="Dunamis Emblem"
                  className="h-8 w-8 object-contain"
                />
                <span
                  className="text-lg font-semibold tracking-wider text-white/90"
                  style={{ writingMode: "vertical-rl" }}
                >
                  Dunamis
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky 3D Gold Card sliding down */}
        <div className="pointer-events-none sticky top-[22vh] z-20 mt-14 mb-24 flex justify-center">
          <div ref={cardRef} className="w-[190px] sm:w-[228px]">
            <GoldCard />
          </div>
        </div>

        {/* Floating 3D Glass & Coin Props */}
        <img
          src={MEDIA.sprites.glassTube}
          alt=""
          aria-hidden="true"
          data-passing-prop=""
          data-y="-220"
          data-rot="-16"
          className="pointer-events-none absolute -left-14 top-[14%] z-10 w-[180px] sm:w-[260px] opacity-90 drop-shadow-[0_24px_45px_rgba(0,0,0,0.7)]"
        />
        <img
          src={MEDIA.sprites.glassFlame}
          alt=""
          aria-hidden="true"
          data-passing-prop=""
          data-y="-260"
          data-rot="14"
          className="pointer-events-none absolute -right-10 top-[24%] z-10 w-[150px] sm:w-[230px] opacity-90 drop-shadow-[0_24px_45px_rgba(0,0,0,0.7)]"
        />
        <img
          src={MEDIA.sprites.glassCrown}
          alt=""
          aria-hidden="true"
          data-passing-prop=""
          data-y="-190"
          data-rot="-10"
          className="pointer-events-none absolute left-4 sm:left-16 top-[56%] z-10 w-[135px] sm:w-[200px] opacity-90 drop-shadow-[0_24px_45px_rgba(0,0,0,0.7)]"
        />
        <img
          src={MEDIA.sprites.glassTube}
          alt=""
          aria-hidden="true"
          data-passing-prop=""
          data-y="-240"
          data-rot="22"
          className="pointer-events-none absolute -right-12 top-[65%] z-10 w-[160px] sm:w-[220px] rotate-45 opacity-85"
        />
        <img
          src={MEDIA.sprites.coinFlame}
          alt=""
          aria-hidden="true"
          data-passing-prop=""
          data-y="-150"
          data-rot="25"
          className="pointer-events-none hidden sm:block absolute right-[20%] top-[18%] z-10 w-24 opacity-95"
        />
        <img
          src={MEDIA.sprites.coinCrossGold}
          alt=""
          aria-hidden="true"
          data-passing-prop=""
          data-y="-180"
          data-rot="-22"
          className="pointer-events-none hidden sm:block absolute left-[18%] top-[42%] z-10 w-24 opacity-95"
        />
      </div>

      {/* Wired Impact Story Stage */}
      <div
        ref={stageRef}
        className="relative z-20 mx-auto -mt-20 max-w-[1140px] px-4 sm:px-8 pt-10"
      >
        {/* Desktop SVG Arc & Branch Connectors */}
        <svg
          viewBox="0 0 1140 560"
          preserveAspectRatio="none"
          className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full"
          fill="none"
        >
          <path
            ref={arcRef}
            d="M 395 110 C 395 290, 480 355, 570 355 C 660 355, 745 290, 745 110 M 395 110 H 292 M 745 110 H 848 M 482 332 H 345 M 658 332 H 795"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1.25"
            strokeDasharray="1400"
          />
          <circle cx="395" cy="110" r="4" fill="#ffffff" />
          <circle cx="745" cy="110" r="4" fill="#ffffff" />
          <circle cx="482" cy="332" r="4" fill="#ffffff" />
          <circle cx="658" cy="332" r="4" fill="#ffffff" />
        </svg>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10 items-start">
          {IMPACT_STORIES.map((story) => (
            <article
              key={story.title}
              data-story-card=""
              className={`max-w-[290px] mx-auto lg:mx-0 ${story.position}`}
            >
              <div className="overflow-hidden rounded-xl border border-white/12 bg-[#111] shadow-2xl">
                <img
                  src={story.src}
                  alt={story.alt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-base font-semibold text-white">
                {story.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                {story.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
