"use server";

import { redirect } from "next/navigation";
import { createSession, DEMO_EMAIL, DEMO_USER_ID, hashPassword, isDemoCredentials, verifyPassword } from "@/lib/auth";
import { createUserAccount, getUserByEmail, touchUser } from "@/lib/db";

export async function signUpAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || password.length < 8) {
    redirect("/signup?error=Please complete all fields with a stronger password");
  }

  const exists = getUserByEmail(email);
  if (exists) {
    redirect("/login?error=Account already exists. Log in instead.");
  }

  const user = createUserAccount({
    name,
    email,
    passwordHash: await hashPassword(password),
  });

  await createSession({ userId: user!.id, email: user!.email });
  redirect("/app");
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (isDemoCredentials(email, password)) {
    await createSession({ userId: DEMO_USER_ID, email: DEMO_EMAIL });
    redirect("/app");
  }

  const user = getUserByEmail(email);

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    redirect("/login?error=Incorrect email or password");
  }

  touchUser(user.id);

  await createSession({ userId: user.id, email: user.email });
  redirect("/app");
}
