import Link from "next/link";
import { Rocket } from "lucide-react";
import { signUpAction } from "@/actions/auth";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#fffefb_0%,#ecf4f6_100%)] px-5 py-10">
      <div className="w-full max-w-md rounded-[38px] border border-white/70 bg-white/80 p-6 shadow-[0_28px_90px_rgba(25,60,82,0.14)] backdrop-blur-xl">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-[22px] bg-[#FD9A4A]">
            <Rocket className="h-7 w-7 text-slate-950" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Get started</p>
            <h1 className="font-heading text-3xl font-black text-slate-900">Create your accountability space</h1>
          </div>
        </div>

        <form action={signUpAction} className="space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Full name</span>
            <input name="name" className="w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-4" placeholder="Maya Daniels" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Email</span>
            <input name="email" type="email" className="w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-4" placeholder="you@campusmail.com" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Password</span>
            <input name="password" type="password" className="w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-4" placeholder="At least 8 characters" required />
          </label>
          {params.error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{params.error}</p> : null}
          <button type="submit" className="w-full rounded-[22px] bg-[#FD9A4A] px-5 py-4 font-heading text-sm font-black text-slate-950">
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already inside? <Link href="/login" className="font-bold text-slate-900">Log in</Link>
        </p>
      </div>
    </main>
  );
}
