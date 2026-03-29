import { cn } from "@/lib/utils";

export function BadgePill({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "accent" | "danger" | "calm";
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-[11px] font-semibold",
        tone === "accent" && "bg-[#FD9A4A]/16 text-[#a95714]",
        tone === "danger" && "bg-[#fff0ef] text-[#bf4d4d]",
        tone === "calm" && "bg-[#9DC1C5]/24 text-[#285e66]",
        tone === "default" && "bg-[#193C52]/7 text-[#193C52]/72"
      )}
    >
      {children}
    </span>
  );
}
