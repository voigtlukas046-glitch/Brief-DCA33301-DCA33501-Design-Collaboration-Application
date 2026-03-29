import "server-only";

import { cache } from "react";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserById } from "@/lib/db";

const SESSION_COOKIE = "lastmin_session";
export const DEMO_EMAIL = "maya@lastmin.app";
export const DEMO_PASSWORD = "demo12345";
export const DEMO_USER_ID = "demo-maya";
const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET ?? "last-min-dev-secret-change-me"
);

type SessionPayload = {
  userId: string;
  email: string;
};

export function isDemoCredentials(email: string, password: string) {
  return email === DEMO_EMAIL && password === DEMO_PASSWORD;
}

function getDemoUserFallback() {
  return {
    id: DEMO_USER_ID,
    email: DEMO_EMAIL,
    name: "Maya Daniels",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    bio: "BCom student chasing cleaner streaks and calmer deadlines.",
    totalPoints: 410,
    streakCount: 6,
    longestStreak: 14,
    memberships: [],
    goal: {
      targetStreak: 10,
      weeklyAssignmentsGoal: 6,
      weeklyStudyHoursGoal: 14,
      focusLabel: "Ship work before panic mode starts",
    },
  };
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSession(payload: SessionPayload) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

async function readSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify<SessionPayload>(token, secret);
    return payload;
  } catch {
    return null;
  }
}

export const getCurrentUser = cache(async () => {
  const session = await readSession();

  if (!session?.userId) {
    return null;
  }

  if (session.userId === DEMO_USER_ID && session.email === DEMO_EMAIL) {
    return getUserById(DEMO_USER_ID) ?? getDemoUserFallback();
  }

  return getUserById(session.userId);
});

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}
