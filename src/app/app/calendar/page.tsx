import { format } from "date-fns";
import { BadgePill } from "@/components/badge-pill";
import { requireUser } from "@/lib/auth";
import { getTasksForUser } from "@/lib/db";
import { taskState } from "@/lib/utils";

export default async function CalendarPage() {
  const user = await requireUser();
  const tasks = getTasksForUser(user.id);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-slate-500">Deadline view</p>
        <h2 className="font-heading text-3xl font-black text-slate-900">Calendar</h2>
      </div>
      <section className="soft-grid rounded-[30px] border border-white/60 bg-white p-5 shadow-soft">
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {tasks.map((task) => {
            const state = taskState(task.dueDate);
            return (
              <div key={task.id} className="rounded-[24px] bg-white/90 px-4 py-4 shadow-soft">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-heading text-lg font-black text-slate-900">{task.title}</h3>
                  <BadgePill tone={state.tone === "danger" ? "danger" : state.tone === "warning" ? "accent" : "calm"}>
                    {state.label}
                  </BadgePill>
                </div>
                <p className="text-sm text-slate-500">{format(task.dueDate, "EEEE, d MMM 'at' HH:mm")}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
