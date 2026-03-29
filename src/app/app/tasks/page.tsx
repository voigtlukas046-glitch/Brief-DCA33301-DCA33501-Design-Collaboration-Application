import Link from "next/link";
import { CalendarRange, CircleAlert, Plus } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { requireUser } from "@/lib/auth";
import { getTasksForUser } from "@/lib/db";
import { formatDeadline, taskState } from "@/lib/utils";

export default async function TasksPage() {
  const user = await requireUser();
  const tasks = getTasksForUser(user.id);

  return (
    <div className="space-y-4">
      <section className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Assignments and daily work</p>
          <h2 className="font-heading text-3xl font-black text-slate-900">Your task flow</h2>
        </div>
        <Link href="/app/tasks/new" className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[#FD9A4A] text-slate-950 shadow-soft">
          <Plus className="h-5 w-5" />
        </Link>
      </section>

      {tasks.map((task) => {
        const state = taskState(task.dueDate);
        const submission = task.submissions[0] as { status?: string } | undefined;
        return (
          <Link key={task.id} href={`/app/tasks/${task.id}`} className="card-glass block rounded-[28px] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex gap-2">
                <BadgePill tone={state.tone === "danger" ? "danger" : state.tone === "warning" ? "accent" : "calm"}>
                  {state.label}
                </BadgePill>
                <BadgePill>{task.priority}</BadgePill>
              </div>
              <span className="text-xs font-semibold text-slate-400">{task.type}</span>
            </div>
            <h3 className="font-heading text-xl font-black text-slate-900">{task.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{task.description}</p>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CalendarRange className="h-4 w-4 text-[#9DC1C5]" />
                {formatDeadline(task.dueDate)}
              </span>
              <span className="font-bold text-slate-900">{task.pointsValue} pts</span>
            </div>
            {submission ? (
              <div className="mt-4 rounded-[20px] bg-slate-50 px-3 py-3 text-sm text-slate-600">
                Submission status: <span className="font-bold text-slate-900">{submission.status}</span>
              </div>
            ) : null}
            {task.group?.name ? (
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                <CircleAlert className="h-4 w-4" />
                Shared with {task.group.name}
              </div>
            ) : null}
          </Link>
        );
      })}
    </div>
  );
}
