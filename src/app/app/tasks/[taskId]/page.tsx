import Link from "next/link";
import { FileUp, MessageSquareMore, UploadCloud } from "lucide-react";
import { submitProofAction } from "@/actions/app";
import { BadgePill } from "@/components/badge-pill";
import { requireUser } from "@/lib/auth";
import { getTaskDetail } from "@/lib/data";
import { formatDeadline, taskState } from "@/lib/utils";

export default async function TaskDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ taskId: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await requireUser();
  const { taskId } = await params;
  const query = await searchParams;
  const task = await getTaskDetail(taskId, user.id);

  if (!task) {
    return <div className="rounded-[28px] bg-white p-5 shadow-soft">Task not found.</div>;
  }

  const state = taskState(task.dueDate);
  const latestSubmission = task.submissions[0];

  return (
    <div className="space-y-4">
      <section className="rounded-[30px] bg-[#193C52] p-5 text-white shadow-soft">
        <div className="mb-3 flex gap-2">
          <BadgePill tone="accent">{state.label}</BadgePill>
          <BadgePill>{task.priority}</BadgePill>
        </div>
        <h2 className="font-heading text-3xl font-black">{task.title}</h2>
        <p className="mt-2 text-sm leading-6 text-white/75">{task.description}</p>
        <p className="mt-4 text-sm text-white/70">Deadline: {formatDeadline(task.dueDate)}</p>
        <p className="text-sm text-white/70">Worth {task.pointsValue + task.bonusPoints} points with bonus</p>
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[#FD9A4A]/15 text-[#FD9A4A]">
            <UploadCloud className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-black text-slate-900">Upload proof</h3>
            <p className="text-sm text-slate-500">Peers can open the file, react, and verify your work.</p>
          </div>
        </div>
        <form action={submitProofAction} className="space-y-4">
          <input type="hidden" name="taskId" value={task.id} />
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Proof file</span>
            <input name="proof" type="file" className="w-full rounded-[18px] border border-dashed border-slate-300 bg-slate-50 px-4 py-4" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Caption</span>
            <textarea name="caption" className="min-h-24 w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" placeholder="Tell your group what is included in the upload." />
          </label>
          {query.error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{query.error}</p> : null}
          <button type="submit" className="w-full rounded-[22px] bg-[#FD9A4A] px-5 py-4 font-heading text-sm font-black text-slate-950">
            Submit for verification
          </button>
        </form>
      </section>

      {latestSubmission ? (
        <section className="card-glass rounded-[30px] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Latest submission</p>
              <h3 className="font-heading text-xl font-black text-slate-900">{latestSubmission.status}</h3>
            </div>
            <Link href={`/app/submissions/${latestSubmission.id}`} className="text-sm font-bold text-slate-900">
              Open proof
            </Link>
          </div>
          <a
            href={latestSubmission.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-[22px] bg-slate-50 px-4 py-4 text-sm font-bold text-slate-700"
          >
            <FileUp className="h-5 w-5 text-[#9DC1C5]" />
            {latestSubmission.fileName}
          </a>
          <p className="mt-3 text-sm text-slate-500">{latestSubmission.caption}</p>
          <div className="mt-4 space-y-3">
            {latestSubmission.verifications.map((verification) => (
              <div key={verification.id} className="rounded-[22px] bg-white px-4 py-4 shadow-soft">
                <p className="font-bold text-slate-900">{verification.verifiedBy.name}</p>
                <p className="mt-1 text-sm text-slate-500">{verification.comment || "Peer cleared the submission."}</p>
                {verification.reaction ? (
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{verification.reaction}</p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {task.group ? (
        <section className="card-glass rounded-[30px] p-5">
          <div className="mb-4 flex items-center gap-3">
            <MessageSquareMore className="h-5 w-5 text-[#FD9A4A]" />
            <h3 className="font-heading text-xl font-black text-slate-900">Verification circle</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {task.group.memberships.map((member) => (
              <div key={member.id} className="rounded-[22px] bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
                {member.user.name}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
