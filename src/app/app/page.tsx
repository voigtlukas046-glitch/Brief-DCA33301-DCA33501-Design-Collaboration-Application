import Link from "next/link";
import { CalendarDays, ChevronRight, Siren, Sparkles, Trophy, UploadCloud } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { PointsChart } from "@/components/points-chart";
import { ProgressRing } from "@/components/progress-ring";
import { requireUser } from "@/lib/auth";
import { getDashboardData } from "@/lib/data";
import { formatDeadline } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const data = await getDashboardData(user.id);
  const completionTarget = data.summary.weeklyGoal;
  const latestNotification = data.notifications[0] as { title?: string } | undefined;

  return (
    <div className="space-y-5">
      <section className="rounded-[30px] bg-[#193C52] p-5 text-white shadow-soft">
        <p className="text-sm text-white/70">Today&apos;s focus</p>
        <h2 className="font-heading text-3xl font-black">Stay ahead of the proof queue.</h2>
        <p className="mt-2 max-w-xs text-sm leading-6 text-white/75">
          You have {data.summary.tasksToday} priority items in motion and {data.pendingSubmissionCount} peer checks waiting in your group.
        </p>
        <div className="mt-5 flex items-center justify-between rounded-[24px] bg-white/10 px-4 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Weekly progress</p>
            <p className="font-heading text-2xl font-black">
              {data.summary.completedThisWeek}/{completionTarget}
            </p>
            <p className="text-xs text-white/65">{data.summary.focusWindow}</p>
          </div>
          <ProgressRing
            value={data.summary.completedThisWeek}
            total={completionTarget}
            label="goal hit"
            sublabel="verified"
          />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Link href="/app/tasks/new" className="card-glass rounded-[28px] p-4">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[18px] bg-[#FD9A4A]/15 text-[#FD9A4A]">
            <UploadCloud className="h-5 w-5" />
          </div>
          <h3 className="font-heading text-lg font-black text-slate-900">Add work</h3>
          <p className="text-sm text-slate-500">Create a task or assignment in seconds.</p>
        </Link>
        <Link href="/app/groups" className="card-glass rounded-[28px] p-4">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[18px] bg-[#9DC1C5]/20 text-[#285e66]">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="font-heading text-lg font-black text-slate-900">Verify peers</h3>
          <p className="text-sm text-slate-500">Open uploads, react, and clear points.</p>
        </Link>
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">Points flow</p>
            <h3 className="font-heading text-xl font-black text-slate-900">Momentum this week</h3>
          </div>
          <Link href="/app/leaderboard" className="text-sm font-bold text-slate-900">
            Leaderboard
          </Link>
        </div>
        <PointsChart data={data.calendarItems} />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-xl font-black text-slate-900">Upcoming deadlines</h3>
          <Link href="/app/calendar" className="text-sm font-bold text-slate-500">
            View calendar
          </Link>
        </div>
        {data.upcoming.map((task) => (
          <Link key={task.id} href={`/app/tasks/${task.id}`} className="card-glass flex items-center justify-between rounded-[28px] p-4">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <BadgePill tone={task.state.tone === "warning" ? "accent" : task.state.tone === "danger" ? "danger" : task.state.tone === "accent" ? "accent" : "calm"}>
                  {task.state.label}
                </BadgePill>
                <BadgePill>{task.priority}</BadgePill>
              </div>
              <h4 className="font-heading text-lg font-bold text-slate-900">{task.title}</h4>
              <p className="text-sm text-slate-500">{formatDeadline(task.deadline)}</p>
              {task.groupName ? <p className="text-xs text-slate-400">{task.groupName}</p> : null}
            </div>
            <ChevronRight className="h-5 w-5 text-slate-400" />
          </Link>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Link href="/app/rewards" className="rounded-[28px] bg-[#FD9A4A] p-4 text-slate-950 shadow-soft">
          <Trophy className="mb-3 h-5 w-5" />
          <h3 className="font-heading text-lg font-black">Rewards</h3>
          <p className="text-sm">You can already redeem one campus deal.</p>
        </Link>
        <div className="rounded-[28px] bg-white p-4 shadow-soft">
          <Siren className="mb-3 h-5 w-5 text-rose-500" />
          <h3 className="font-heading text-lg font-black text-slate-900">Reminders</h3>
          <p className="text-sm text-slate-500">{latestNotification?.title ?? "No reminders yet"}</p>
        </div>
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-[#FD9A4A]" />
          <h3 className="font-heading text-xl font-black text-slate-900">Streak lane</h3>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {data.streakProjection.map((day) => (
            <div
              key={day.label}
              className={`rounded-[22px] px-2 py-4 text-center text-xs font-bold ${
                day.active ? "bg-[#193C52] text-white" : "bg-slate-100 text-slate-400"
              }`}
            >
              {day.label}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
