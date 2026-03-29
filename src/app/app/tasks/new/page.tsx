import { createTaskAction } from "@/actions/app";
import { requireUser } from "@/lib/auth";

export default async function NewTaskPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const memberships = (user.memberships ?? []) as Array<{
    groupId: string;
    group: { name: string };
  }>;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-slate-500">Quick capture</p>
        <h2 className="font-heading text-3xl font-black text-slate-900">Add a task or assignment</h2>
      </div>

      <form action={createTaskAction} className="card-glass space-y-4 rounded-[30px] p-5">
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Title</span>
          <input name="title" className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" placeholder="Financial accounting worksheet" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700">Description</span>
          <textarea name="description" className="min-h-28 w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" placeholder="What needs to be done?" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Due date</span>
            <input name="dueDate" type="datetime-local" className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Priority</span>
            <select name="priority" className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" defaultValue="MEDIUM">
              <option>LOW</option>
              <option>MEDIUM</option>
              <option>HIGH</option>
              <option>URGENT</option>
            </select>
          </label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Type</span>
            <select name="type" className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4">
              <option value="ASSIGNMENT">Assignment</option>
              <option value="TASK">Task</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Group</span>
            <select name="groupId" className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4">
              <option value="">Solo</option>
              {memberships.map((membership) => (
                <option key={membership.groupId} value={membership.groupId}>
                  {membership.group.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        {params.error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{params.error}</p> : null}
        <button type="submit" className="w-full rounded-[22px] bg-[#193C52] px-5 py-4 font-heading text-sm font-black text-white">
          Add to dashboard
        </button>
      </form>
    </div>
  );
}
