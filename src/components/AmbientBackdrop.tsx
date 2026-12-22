export default function AmbientBackdrop({
  showFlare = false,
  className = "",
}: {
  showFlare?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="bg-ticks absolute inset-0 opacity-90" />
      {showFlare && (
        <>
          <div className="amber-glow absolute inset-0" />
          <div className="flare-dots absolute inset-0" />
        </>
      )}
      <span className="falling-line left-[12.5%]" style={{ animationDelay: "0s" }} />
      <span className="falling-line left-[37.5%]" style={{ animationDelay: "2.1s" }} />
      <span className="falling-line left-[62.5%]" style={{ animationDelay: "4.3s" }} />
      <span className="falling-line left-[87.5%]" style={{ animationDelay: "1.2s" }} />
    </div>
  );
}
