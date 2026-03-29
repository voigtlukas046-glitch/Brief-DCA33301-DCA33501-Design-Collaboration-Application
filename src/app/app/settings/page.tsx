import { updateGoalsAction } from "@/actions/app";
import { requireUser } from "@/lib/auth";

export default async function SettingsPage() {
  const user = await requireUser();

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-slate-500">Goals and reminders</p>
        <h2 className="font-heading text-3xl font-black text-slate-900">Settings</h2>
      </div>

      <form action={updateGoalsAction} className="card-glass space-y-4 rounded-[30px] p-5">
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Target streak</span>
          <input name="targetStreak" type="number" min="1" defaultValue={user.goal?.targetStreak ?? 7} className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Assignments per week</span>
          <input name="weeklyAssignmentsGoal" type="number" min="1" defaultValue={user.goal?.weeklyAssignmentsGoal ?? 5} className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Study hours goal</span>
          <input name="weeklyStudyHoursGoal" type="number" min="1" defaultValue={user.goal?.weeklyStudyHoursGoal ?? 12} className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Focus statement</span>
          <textarea name="focusLabel" defaultValue={user.goal?.focusLabel ?? "Stay consistent"} className="min-h-28 w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" />
        </label>
        <button type="submit" className="w-full rounded-[22px] bg-[#193C52] px-5 py-4 font-heading text-sm font-black text-white">
          Save goals
        </button>
      </form>

      <section className="card-glass rounded-[30px] p-5">
        <h3 className="font-heading text-xl font-black text-slate-900">Reminder logic</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="rounded-[22px] bg-white px-4 py-4 shadow-soft">Assignment due reminders stay pinned on the home screen.</div>
          <div className="rounded-[22px] bg-white px-4 py-4 shadow-soft">Overdue work is visually escalated so it never hides in the stack.</div>
          <div className="rounded-[22px] bg-white px-4 py-4 shadow-soft">Streak reminders keep nudging you toward the next verified check-in.</div>
        </div>
      </section>
    </div>
  );
}
