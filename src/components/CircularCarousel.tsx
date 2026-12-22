"use client";

import { useEffect, useRef, useState } from "react";
import { MEDIA } from "@/lib/media";

const STRIPS = 7;

export default function CircularCarousel() {
  const ringRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);
  const velRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const tiltRef = useRef({ rx: -5, ry: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  const count = MEDIA.moments.length;
  const stepDeg = 360 / count;
  const radius = 530;
  const cardWidth = 265;
  const cardHeight = 310;

  useEffect(() => {
    let rafId = 0;
    let prevTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prevTs) / 1000);
      prevTs = now;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!draggingRef.current) {
        if (targetAngleRef.current !== null) {
          const diff = targetAngleRef.current - angleRef.current;
          const force = diff * 118 - velRef.current * 21.7;
          velRef.current += force * dt;
          angleRef.current += velRef.current * dt;
          if (Math.abs(diff) < 0.08 && Math.abs(velRef.current) < 0.15) {
            angleRef.current = targetAngleRef.current;
            velRef.current = 0;
            targetAngleRef.current = null;
          }
        } else if (!reduced) {
          angleRef.current -= 7.5 * dt;
        }
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${angleRef.current.toFixed(2)}deg)`;
      }

      if (stageRef.current) {
        stageRef.current.style.transform = `rotateX(${tiltRef.current.rx.toFixed(2)}deg) rotateY(${tiltRef.current.ry.toFixed(2)}deg)`;
      }

      // Compute front-most card for caption and shading
      const norm = ((-angleRef.current % 360) + 360) % 360;
      const idx = Math.round(norm / stepDeg) % count;
      setActiveIndex((prev) => (prev === idx ? prev : idx));

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, stepDeg, radius]);

  const snapToNearest = () => {
    const nearest = Math.round(angleRef.current / stepDeg) * stepDeg;
    targetAngleRef.current = nearest;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    targetAngleRef.current = null;
    velRef.current = 0;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltRef.current = { rx: -5 - ny * 5, ry: nx * 6 };

    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    const now = performance.now();
    const dt = Math.max(0.008, (now - lastTimeRef.current) / 1000);
    angleRef.current += dx * 0.22;
    velRef.current = (dx * 0.22) / dt;
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const onPointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    angleRef.current += velRef.current * 0.14;
    snapToNearest();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      targetAngleRef.current = Math.round(angleRef.current / stepDeg) * stepDeg + stepDeg;
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      targetAngleRef.current = Math.round(angleRef.current / stepDeg) * stepDeg - stepDeg;
    }
  };

  const activeMoment = MEDIA.moments[activeIndex];

  return (
    <section className="relative bg-[#080808] py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Some moments we love
        </h2>
        <p className="mt-2.5 text-sm text-white/60">
          Drag or use arrow keys to explore the 3D gallery cylinder
        </p>
      </div>

      {/* 3D Cylinder Viewport */}
      <div
        role="region"
        tabIndex={0}
        aria-label="Moments 3D Photo Cylinder"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => {
          tiltRef.current = { rx: -5, ry: 0 };
        }}
        className="cc-viewport relative mx-auto mt-10 flex h-[390px] sm:h-[430px] w-full max-w-[1380px] items-center justify-center cursor-grab active:cursor-grabbing outline-none"
      >
        <div ref={stageRef} className="cc-stage relative h-full w-full flex items-center justify-center">
          <div ref={ringRef} className="cc-ring h-[310px] w-[265px]">
            {MEDIA.moments.map((item, idx) => {
              const cardAngle = idx * stepDeg;
              const stripW = cardWidth / STRIPS;
              const isFront = idx === activeIndex;

              return (
                <div
                  key={item.title}
                  className="cc-card"
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    marginLeft: `${-cardWidth / 2}px`,
                    marginTop: `${-cardHeight / 2}px`,
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                  }}
                >
                  {/* 7 Curved Cylindrical Image Strips */}
                  {Array.from({ length: STRIPS }, (_, s) => {
                    const mid = (STRIPS - 1) / 2;
                    const offset = s - mid;
                    const stripRot = (offset * 2.2).toFixed(2);
                    const stripZ = (-Math.pow(Math.abs(offset), 1.6) * 2.5).toFixed(2);
                    const bgPosX = ((s / (STRIPS - 1)) * 100).toFixed(2);

                    return (
                      <div
                        key={s}
                        className="cc-strip"
                        style={{
                          left: `${(s * stripW).toFixed(2)}px`,
                          width: `${(stripW + 1.4).toFixed(2)}px`,
                          backgroundImage: `url("${item.src}")`,
                          backgroundSize: `${cardWidth}px ${cardHeight}px`,
                          backgroundPosition: `${bgPosX}% 50%`,
                          borderTopLeftRadius: s === 0 ? "14px" : "0px",
                          borderBottomLeftRadius: s === 0 ? "14px" : "0px",
                          borderTopRightRadius: s === STRIPS - 1 ? "14px" : "0px",
                          borderBottomRightRadius: s === STRIPS - 1 ? "14px" : "0px",
                          filter: isFront ? "brightness(1)" : "brightness(0.72)",
                          transform: `rotateY(${stripRot}deg) translateZ(${stripZ}px)`,
                        }}
                      />
                    );
                  })}

                  {/* Matte Dark Interior Backface */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[14px] bg-[#0e0e0e] border border-white/8"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Caption */}
      <div className="mt-6 text-center px-4">
        <p className="text-sm font-semibold text-white">{activeMoment.title}</p>
        <p className="mt-0.5 text-xs text-white/50">Moments across 30 years</p>
      </div>
    </section>
  );
}
