import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/auth";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <AppShell
      user={{
        name: user.name,
        avatarUrl: user.avatarUrl,
        totalPoints: user.totalPoints,
        streakCount: user.streakCount,
      }}
    >
      {children}
    </AppShell>
  );
}
