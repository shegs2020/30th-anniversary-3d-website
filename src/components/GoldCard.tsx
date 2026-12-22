import { MEDIA } from "@/lib/media";

export default function GoldCard({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`shine-sweep relative aspect-[302/479] overflow-hidden rounded-[18px] border border-[#f8d77f]/55 shadow-[0_24px_65px_rgba(232,171,54,0.28)] select-none ${className}`}
      style={{
        background:
          "radial-gradient(120% 80% at 15% 10%, #ffe699 0%, #e8ab36 38%, #c98014 78%, #985a08 100%)",
      }}
    >
      {/* Subtle crosshatch SVG texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8 4v8M4 8h8' stroke='%23ffffff' stroke-width='1.1' stroke-linecap='round'/%3E%3C/svg%3E")`,
          backgroundSize: "14px 14px",
        }}
      />

      {/* Top white specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/40 via-white/10 to-transparent"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-between px-4 py-6 sm:py-8">
        <div className="mt-2 sm:mt-4 flex flex-1 items-center justify-center">
          <img
            src={MEDIA.textures.crestOfficial}
            alt="Dunamis 30th Anniversary Crest"
            className={`${compact ? "w-[68%]" : "w-[74%]"} h-auto object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)]`}
          />
        </div>

        <p
          className={`font-bold tracking-tight text-[#141008] ${
            compact ? "text-base sm:text-xl" : "text-xl sm:text-2xl"
          }`}
        >
          Dunamis@30
        </p>
      </div>
    </div>
  );
}
