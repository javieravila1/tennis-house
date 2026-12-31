interface TennisHouseLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  inverted?: boolean;
}

export function TennisHouseLogo({
  size = "md",
  showTagline = false,
  inverted = false,
}: TennisHouseLogoProps) {
  const iconDim = size === "sm" ? 28 : size === "lg" ? 44 : 34;
  const wordmarkClass =
    size === "sm"
      ? "text-lg tracking-[0.02em]"
      : size === "lg"
        ? "text-3xl sm:text-4xl tracking-[0.01em]"
        : "text-xl sm:text-2xl tracking-[0.02em]";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={inverted ? "#F8F7F4" : "#143B29"}
        />
        <rect
          x="5.5"
          y="5.5"
          width="25"
          height="25"
          rx="6"
          stroke={inverted ? "#143B29" : "#F8F7F4"}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle
          cx="18"
          cy="18"
          r="8.25"
          stroke={inverted ? "#143B29" : "#F8F7F4"}
          strokeWidth="1.45"
        />
        <path
          d="M11.7 12.6C14.8 14.9 14.8 21.1 11.7 23.4"
          stroke="#CFE83B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M24.3 12.6C21.2 14.9 21.2 21.1 24.3 23.4"
          stroke="#CFE83B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold ${wordmarkClass} ${
            inverted ? "text-chalk" : "text-ink"
          }`}
        >
          Tennis <span className="italic font-medium">House</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
              inverted ? "text-chalk/70" : "text-muted"
            }`}
          >
            Equipamiento &amp; Club
          </span>
        )}
      </div>
    </div>
  );
}
