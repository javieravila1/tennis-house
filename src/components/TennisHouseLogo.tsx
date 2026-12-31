interface TennisHouseLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  inverted?: boolean;
}

export function TennisHouseLogo({
  size = "md",
  showTagline = false,
  inverted = true,
}: TennisHouseLogoProps) {
  const iconDim = size === "sm" ? 32 : size === "lg" ? 46 : 38;
  const wordmarkClass =
    size === "sm"
      ? "text-2xl tracking-[0.03em]"
      : size === "lg"
        ? "text-4xl sm:text-5xl tracking-[0.03em]"
        : "text-3xl tracking-[0.03em]";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Technical Court + Optic Ball Crest */}
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="7"
          fill={inverted ? "#0B1F16" : "#07140E"}
          stroke="#D4FF00"
          strokeWidth="2"
        />
        {/* Inner Court Service Box Blueprint */}
        <rect
          x="5.5"
          y="5.5"
          width="29"
          height="29"
          rx="3"
          stroke="#FFFFFF"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        <line
          x1="5.5"
          y1="20"
          x2="34.5"
          y2="20"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <line
          x1="20"
          y1="5.5"
          x2="20"
          y2="34.5"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        {/* Optic Volt Tennis Ball */}
        <circle cx="20" cy="20" r="8.5" fill="#D4FF00" />
        <path
          d="M14 14.8C17.1 17 17.1 23 14 25.2"
          stroke="#07140E"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M26 14.8C22.9 17 22.9 23 26 25.2"
          stroke="#07140E"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-black uppercase italic ${wordmarkClass} ${
            inverted ? "text-white" : "text-ink"
          }`}
        >
          TENNIS{" "}
          <span className={inverted ? "text-volt" : "text-court"}>HOUSE</span>
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.22em] ${
              inverted ? "text-volt/80" : "text-muted"
            }`}
          >
            PRO SHOP // CANCHA &amp; GEAR
          </span>
        )}
      </div>
    </div>
  );
}
