import { Ticket } from "lucide-react";
import { redeemRewardAction } from "@/actions/app";
import { requireUser } from "@/lib/auth";
import { getRedemptions, getRewards } from "@/lib/db";

export default async function RewardsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const rewards = getRewards();
  const redemptions = getRedemptions(user.id);

  return (
    <div className="space-y-4">
      <section className="rounded-[30px] bg-[#FD9A4A] p-5 text-slate-950 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-800/70">Reward exchange</p>
        <h2 className="font-heading text-3xl font-black">Turn discipline into campus perks.</h2>
        <p className="mt-2 text-sm leading-6 text-slate-800/80">
          Your balance is <span className="font-black">{user.totalPoints} points</span>. Redeem for curated food, coffee, and varsity-vibe offers.
        </p>
      </section>

      {params.error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{params.error}</p> : null}

      <section className="space-y-3">
        {rewards.map((reward) => (
          <div key={reward.id} className="card-glass overflow-hidden rounded-[30px]">
            {reward.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={reward.imageUrl} alt={reward.title} className="h-40 w-full object-cover" />
            ) : null}
            <div className="p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {reward.category}
                </span>
                <span className="text-sm font-black text-slate-900">{reward.pointsCost} pts</span>
              </div>
              <h3 className="font-heading text-xl font-black text-slate-900">{reward.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{reward.partner}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{reward.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900">{reward.discountLabel}</p>
                  <p className="text-xs text-slate-400">{reward.stock} left</p>
                </div>
                <form action={redeemRewardAction}>
                  <input type="hidden" name="rewardId" value={reward.id} />
                  <button
                    type="submit"
                    disabled={user.totalPoints < reward.pointsCost || reward.stock < 1}
                    className="rounded-[20px] bg-[#193C52] px-4 py-3 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Redeem
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <div className="mb-4 flex items-center gap-3">
          <Ticket className="h-5 w-5 text-[#FD9A4A]" />
          <h3 className="font-heading text-xl font-black text-slate-900">Recent redemptions</h3>
        </div>
        <div className="space-y-3">
          {redemptions.map((redemption) => (
            <div key={redemption.code} className="rounded-[22px] bg-white px-4 py-4 shadow-soft">
              <p className="font-bold text-slate-900">{redemption.reward.title}</p>
              <p className="text-sm text-slate-500">{redemption.reward.partner}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{redemption.code}</p>
            </div>
          ))}
          {redemptions.length === 0 ? <p className="text-sm text-slate-500">No redemptions yet. Stack some proof-backed points first.</p> : null}
        </div>
      </section>
    </div>
  );
}
