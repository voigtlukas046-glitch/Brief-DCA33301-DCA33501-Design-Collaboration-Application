import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Users } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { requireUser } from "@/lib/auth";
import { getVerificationFeed } from "@/lib/data";
import { getUserById } from "@/lib/db";

export default async function GroupsPage() {
  const user = await requireUser();
  const memberships = (getUserById(user.id)?.memberships ?? []) as Array<{
    id: string;
    group: {
      course: string;
      name: string;
      inviteCode: string;
      description: string;
    };
  }>;
  const feed = await getVerificationFeed(user.id);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-slate-500">Social accountability</p>
        <h2 className="font-heading text-3xl font-black text-slate-900">Groups and verification</h2>
      </div>

      {memberships.map((membership) => (
        <section key={membership.id} className="rounded-[30px] bg-[#193C52] p-5 text-white shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-white/65">{membership.group.course}</p>
              <h3 className="font-heading text-2xl font-black">{membership.group.name}</h3>
            </div>
            <BadgePill tone="accent">Invite {membership.group.inviteCode}</BadgePill>
          </div>
          <p className="text-sm text-white/75">{membership.group.description}</p>
        </section>
      ))}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-xl font-black text-slate-900">Pending verification queue</h3>
          <Link href="/app/leaderboard" className="text-sm font-bold text-slate-500">
            See ranks
          </Link>
        </div>
        {feed.map((submission) => (
          <Link key={submission.id} href={`/app/submissions/${submission.id}`} className="card-glass block rounded-[28px] p-4">
            <div className="mb-3 flex items-center justify-between">
              <BadgePill tone="accent">{submission.verifications.length}/{submission.requiredVerifications} cleared</BadgePill>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </div>
            <h4 className="font-heading text-lg font-black text-slate-900">{submission.task.title}</h4>
            <p className="mt-1 text-sm text-slate-500">{submission.submittedBy.name} uploaded {submission.fileName}</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-[#9DC1C5]" />
              Open file, react, and verify to release points
            </div>
          </Link>
        ))}
        {feed.length === 0 ? (
          <div className="card-glass rounded-[28px] p-4 text-sm text-slate-500">
            Your group is clear right now. New proof uploads will show up here.
          </div>
        ) : null}
      </section>

      <Link href="/app/leaderboard" className="card-glass flex items-center gap-3 rounded-[28px] p-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[#FD9A4A]/15 text-[#FD9A4A]">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-heading text-lg font-black text-slate-900">Friends leaderboard</h3>
          <p className="text-sm text-slate-500">Track who is stacking points this week.</p>
        </div>
      </Link>
    </div>
  );
}
