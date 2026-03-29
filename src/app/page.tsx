import Link from "next/link";
import { ArrowRight, Flame, Gift, ShieldCheck, Users } from "lucide-react";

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
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-md flex-col justify-between rounded-[40px] border border-white/70 bg-white/65 p-6 shadow-[0_32px_120px_rgba(25,60,82,0.18)] backdrop-blur-xl">
        <div>
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Student accountability</p>
              <h1 className="font-heading text-4xl font-black tracking-tight text-slate-900">LAST MIN.</h1>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-[22px] bg-[#193C52] text-white">
              <Flame className="h-7 w-7 text-[#FD9A4A]" />
            </div>
          </div>

          <section className="mb-8 rounded-[32px] bg-[#193C52] p-6 text-white shadow-soft">
            <p className="mb-3 max-w-xs text-sm font-semibold uppercase tracking-[0.25em] text-white/65">
              Productivity x campus energy
            </p>
            <h2 className="font-heading text-3xl font-black leading-tight">
              Finish the work. Prove it. Get rewarded.
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/78">
              A premium mobile-first space for deadlines, peer verification, streaks, and varsity-vibe deals.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-[24px] bg-white/12 px-3 py-4">
                <p className="text-2xl font-black text-[#FD9A4A]">410</p>
                <p className="text-xs text-white/65">Live demo points</p>
              </div>
              <div className="rounded-[24px] bg-white/12 px-3 py-4">
                <p className="text-2xl font-black text-[#FD9A4A]">6</p>
                <p className="text-xs text-white/65">Day streak</p>
              </div>
              <div className="rounded-[24px] bg-white/12 px-3 py-4">
                <p className="text-2xl font-black text-[#FD9A4A]">3</p>
                <p className="text-xs text-white/65">Partner deals</p>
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
            className="flex items-center justify-center gap-2 rounded-[24px] bg-[#FD9A4A] px-5 py-4 font-heading text-sm font-black text-slate-950 shadow-soft"
          >
            Create account
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="flex items-center justify-center rounded-[24px] border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-700"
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
