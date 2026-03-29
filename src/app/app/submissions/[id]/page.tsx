import { notFound } from "next/navigation";
import { reactToSubmissionAction, verifySubmissionAction } from "@/actions/app";
import { BadgePill } from "@/components/badge-pill";
import { requireUser } from "@/lib/auth";
import { getSubmissionDetail } from "@/lib/db";

const reactions = ["🔥", "✅", "👏", "Locked in"];

export default async function SubmissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const submission = getSubmissionDetail(id);

  if (!submission) {
    notFound();
  }

  const canVerify =
    submission.submittedById !== user.id &&
    submission.group?.memberships.some((membership) => membership.user_id === user.id);

  return (
    <div className="space-y-4">
      <section className="rounded-[30px] bg-[#193C52] p-5 text-white shadow-soft">
        <p className="text-sm text-white/65">Submission review</p>
        <h2 className="font-heading text-3xl font-black">{submission.task.title}</h2>
        <p className="mt-2 text-sm text-white/75">Uploaded by {submission.submittedBy.name}</p>
        <div className="mt-4 flex gap-2">
          <BadgePill tone="accent">{submission.status}</BadgePill>
          <BadgePill>{submission.verifications.length}/{submission.requiredVerifications} verified</BadgePill>
        </div>
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <p className="mb-3 text-sm font-semibold text-slate-500">Proof file</p>
        <a
          href={submission.fileUrl}
          target="_blank"
          rel="noreferrer"
          className="block rounded-[24px] bg-slate-50 px-4 py-4 text-sm font-bold text-slate-800"
        >
          Open {submission.fileName}
        </a>
        {submission.caption ? <p className="mt-4 text-sm text-slate-500">{submission.caption}</p> : null}
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <p className="mb-3 text-sm font-semibold text-slate-500">Reactions</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {submission.reactions.map((reaction) => (
            <div key={reaction.id} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700">
              {reaction.emoji} {reaction.user.name.split(" ")[0]}
            </div>
          ))}
        </div>
        <form action={reactToSubmissionAction} className="flex flex-wrap gap-2">
          <input type="hidden" name="submissionId" value={submission.id} />
          {reactions.map((emoji) => (
            <button key={emoji} name="emoji" value={emoji} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-soft">
              {emoji}
            </button>
          ))}
        </form>
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <p className="mb-3 text-sm font-semibold text-slate-500">Peer comments</p>
        <div className="space-y-3">
          {submission.verifications.map((verification) => (
            <div key={verification.id} className="rounded-[22px] bg-white px-4 py-4 shadow-soft">
              <p className="font-bold text-slate-900">{verification.verifiedBy.name}</p>
              <p className="mt-1 text-sm text-slate-500">{verification.comment}</p>
            </div>
          ))}
          {submission.verifications.length === 0 ? (
            <p className="rounded-[22px] bg-slate-50 px-4 py-4 text-sm text-slate-500">No peer comments yet.</p>
          ) : null}
        </div>
      </section>

      {canVerify ? (
        <section className="card-glass rounded-[30px] p-5">
          <h3 className="font-heading text-xl font-black text-slate-900">Verify this submission</h3>
          <p className="mt-1 text-sm text-slate-500">Open the proof first, then leave a note before clearing the points.</p>
          <form action={verifySubmissionAction} className="mt-4 space-y-3">
            <input type="hidden" name="submissionId" value={submission.id} />
            <textarea name="comment" className="min-h-24 w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4" placeholder="Looks complete because..." />
            <select name="reaction" className="w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4">
              <option value="Locked in">Locked in</option>
              <option value="Respect">Respect</option>
              <option value="Solid proof">Solid proof</option>
            </select>
            <button type="submit" className="w-full rounded-[22px] bg-[#FD9A4A] px-5 py-4 font-heading text-sm font-black text-slate-950">
              Verify and award points
            </button>
          </form>
        </section>
      ) : null}
    </div>
  );
}
