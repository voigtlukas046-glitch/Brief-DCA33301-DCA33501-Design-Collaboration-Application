import { cn } from "@/lib/utils";

export function BrandLogo({
  animated = false,
  compact = false,
  tone = "light",
  withTagline = false,
  className,
}: {
  animated?: boolean;
  compact?: boolean;
  tone?: "light" | "dark";
  withTagline?: boolean;
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div
        className={cn(
          "brand-halo relative overflow-hidden rounded-[26px] border px-3 py-2",
          dark
            ? "border-[rgba(255,255,255,0.18)] bg-[#193C52] text-white"
            : "border-[rgba(25,60,82,0.08)] bg-white text-[#193C52]",
          animated && "brand-animate"
        )}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(253,154,74,0.22),transparent_42%,rgba(157,193,197,0.2))]" />
        <div className="relative flex items-center gap-3">
          <div className={cn("shrink-0", compact ? "h-11 w-11" : "h-12 w-12")}>
            <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
              <path
                d="M11 13C11 11.3 12.3 10 14 10H31V15H16V30H11V13Z"
                fill={dark ? "#FFFFFF" : "#0B0B0B"}
              />
              <path
                d="M11 51C11 52.7 12.3 54 14 54H30V49H16V34H11V51Z"
                fill={dark ? "#FFFFFF" : "#0B0B0B"}
              />
              <path
                d="M29 10C40.6 10 50 19.4 50 31C50 42.6 40.6 52 29 52V46C37.3 46 44 39.3 44 31C44 22.7 37.3 16 29 16V10Z"
                fill={dark ? "#FFFFFF" : "#0B0B0B"}
              />
              <path d="M28.5 21C29.9 21 31 22.1 31 23.5V30H37.5C38.9 30 40 31.1 40 32.5C40 33.9 38.9 35 37.5 35H28.5C27.1 35 26 33.9 26 32.5V23.5C26 22.1 27.1 21 28.5 21Z" fill={dark ? "#FFFFFF" : "#0B0B0B"} />
            </svg>
          </div>
          <div className="leading-none">
            <div
              className={cn(
                "brand-wordmark font-heading font-black uppercase",
                compact ? "text-[1.9rem]" : "text-[2.5rem]",
                dark ? "text-white" : "text-[#0B0B0B]"
              )}
            >
              LAST MIN<span className={dark ? "text-white" : "text-[#0B0B0B]"}>.</span>
            </div>
            {withTagline ? (
              <p className={cn("mt-1 text-[11px] font-semibold uppercase tracking-[0.28em]", dark ? "text-white/62" : "text-[#193C52]/55")}>
                proof. verify. reward.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
