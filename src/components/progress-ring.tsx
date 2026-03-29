"use client";

type ProgressRingProps = {
  value: number;
  total: number;
  label: string;
  sublabel?: string;
};

export function ProgressRing({ value, total, label, sublabel }: ProgressRingProps) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.min(100, Math.round((value / total) * 100));
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative flex h-32 w-32 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} stroke="#E7EEF1" strokeWidth="10" fill="none" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="url(#ringGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FD9A4A" />
            <stop offset="100%" stopColor="#193C52" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <p className="font-heading text-2xl font-black text-slate-900">{percent}%</p>
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        {sublabel ? <p className="text-[11px] text-slate-400">{sublabel}</p> : null}
      </div>
    </div>
  );
}
