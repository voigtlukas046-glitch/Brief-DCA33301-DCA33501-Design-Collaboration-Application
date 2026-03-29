import Link from "next/link";
import { ArrowRight, Gift, ShieldCheck, Users } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

const highlights = [
  {
    title: "Proof-first progress",
    copy: "Assignments only pay out once your crew verifies the upload.",
    icon: ShieldCheck,
  },
  {
    title: "Momentum that feels social",
    copy: "Build streaks, compare leaderboards, and stay locked in with groups.",
    icon: Users,
  },
  {
    title: "Points into real deals",
    copy: "Swap your focus for student-friendly food, coffee, and nightlife rewards.",
    icon: Gift,
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(253,154,74,0.28),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(157,193,197,0.35),_transparent_34%),linear-gradient(180deg,#fffefb_0%,#f4f8fa_100%)] px-5 py-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-md flex-col justify-between rounded-[40px] border border-white/70 bg-white/70 p-6 shadow-[0_32px_120px_rgba(25,60,82,0.18)] backdrop-blur-xl">
        <div>
          <div className="mb-8 flex justify-center">
            <BrandLogo animated withTagline className="w-full justify-center" />
          </div>

          <section className="lux-gradient mb-8 overflow-hidden rounded-[34px] border border-white/80 p-6 text-[#193C52] shadow-soft">
            <div className="mb-4 inline-flex rounded-full bg-white/78 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#193C52]/60">
              Productivity x campus energy
            </div>
            <h2 className="font-heading text-3xl font-black leading-tight">
              Finish the work. Prove it. Get rewarded.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#193C52]/72">
              A premium mobile-first space for deadlines, peer verification, streaks, and varsity-vibe deals.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-[24px] bg-white/80 px-3 py-4">
                <p className="text-2xl font-black text-[#FD9A4A]">410</p>
                <p className="text-xs text-[#193C52]/55">Live demo points</p>
              </div>
              <div className="rounded-[24px] bg-[#193C52] px-3 py-4">
                <p className="text-2xl font-black text-white">6</p>
                <p className="text-xs text-white/65">Day streak</p>
              </div>
              <div className="rounded-[24px] bg-white/80 px-3 py-4">
                <p className="text-2xl font-black text-[#FD9A4A]">3</p>
                <p className="text-xs text-[#193C52]/55">Partner deals</p>
              </div>
            </div>
          </section>

          <div className="space-y-3">
            {highlights.map(({ title, copy, icon: Icon }) => (
              <div key={title} className="card-glass flex items-start gap-3 rounded-[28px] p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[#FD9A4A]/15 text-[#FD9A4A]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900">{title}</h3>
                  <p className="text-sm leading-6 text-slate-500">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Link
            href="/signup"
            className="flex items-center justify-center gap-2 rounded-[24px] bg-[#FD9A4A] px-5 py-4 font-heading text-sm font-black text-slate-950 shadow-[0_16px_34px_rgba(253,154,74,0.34)]"
          >
            Create account
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="flex items-center justify-center rounded-[24px] border border-[rgba(25,60,82,0.08)] bg-white px-5 py-4 text-sm font-bold text-slate-700"
          >
            Log into demo
          </Link>
          <p className="text-center text-xs text-slate-500">
            Demo login: <span className="font-bold">maya@lastmin.app</span> / <span className="font-bold">demo12345</span>
          </p>
        </div>
      </div>
    </main>
  );
}
