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
        tone === "accent" && "bg-[#FD9A4A]/15 text-[#af5c17]",
        tone === "danger" && "bg-rose-100 text-rose-700",
        tone === "calm" && "bg-[#9DC1C5]/20 text-[#285e66]",
        tone === "default" && "bg-slate-100 text-slate-600"
      )}
    >
      {children}
    </span>
  );
}
