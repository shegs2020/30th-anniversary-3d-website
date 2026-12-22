"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MEDIA } from "@/lib/media";

const STORAGE_KEY = "dunamis-invite-nudge";

export default function InviteNudge() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname === "/invite" || pathname === "/social-card") {
      setVisible(false);
      return;
    }

    if (sessionStorage.getItem(STORAGE_KEY) === "dismissed") {
      return;
    }

    let elapsed = Number(sessionStorage.getItem(`${STORAGE_KEY}-sec`) || "0");
    if (elapsed >= 25) {
      setVisible(true);
      return;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      elapsed += 1;
      sessionStorage.setItem(`${STORAGE_KEY}-sec`, String(elapsed));
      if (elapsed >= 25) {
        setVisible(true);
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [pathname]);

  if (!visible) return null;

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, "dismissed");
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-[350px] animate-[heroCrestPop_0.45s_ease-out]">
      <div className="shine-sweep relative overflow-hidden rounded-2xl border border-[#e8ab36]/60 bg-gradient-to-br from-[#fffaf0] via-[#faeacc] to-[#f2d699] p-4 text-[#1c160b] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close invitation prompt"
          className="absolute right-3 top-3 rounded-full p-1 text-[#5c4b2c]/70 hover:bg-black/5 hover:text-[#1c160b] cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        <div className="flex items-center gap-3.5 pr-4">
          <img
            src={MEDIA.textures.envelope}
            alt="Dunamis at 30 black invitation envelope"
            className="h-14 w-16 shrink-0 rounded-md object-contain drop-shadow-md"
            style={{ animation: "nudgeWobble 3.2s ease-in-out infinite" }}
          />
          <div>
            <p className="text-[13px] font-semibold leading-tight text-[#141008]">
              Invite someone to Dunamis at 30
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#4e3f24]">
              Put your name on an invitation and send it to a friend.
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              <Link
                href="/invite"
                onClick={dismiss}
                className="inline-flex items-center rounded-md bg-[#e8ab36] px-3 py-1.5 text-[11px] font-semibold text-[#080808] shadow-sm hover:bg-[#f0b949] transition"
              >
                Invite someone
              </Link>
              <button
                type="button"
                onClick={dismiss}
                className="text-[11px] font-medium text-[#5c4b2c] hover:text-[#141008] cursor-pointer"
              >
                Not now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
