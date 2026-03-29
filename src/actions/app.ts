"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createNotification, createNotificationMany, createSubmission, createTask, getGroupPeerIds, getRewards, getSubmissionDetail, getTaskDetail, redeemReward, saveReaction, updateGoals, verifySubmission } from "@/lib/db";

export async function logoutAction() {
  const { clearSession } = await import("@/lib/auth");
  await clearSession();
  redirect("/login");
}

export async function createTaskAction(formData: FormData) {
  const user = await requireUser();
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const dueDate = new Date(String(formData.get("dueDate") ?? ""));
  const priority = String(formData.get("priority") ?? "MEDIUM");
  const type = String(formData.get("type") ?? "ASSIGNMENT");
  const groupIdValue = String(formData.get("groupId") ?? "");

  if (!title || Number.isNaN(dueDate.getTime())) {
    redirect("/app/tasks/new?error=Missing required task details");
  }

  createTask({
    title,
    description,
    dueDate,
    priority,
    type,
    createdById: user.id,
    groupId: groupIdValue || null,
  });

  createNotification(user.id, "DUE_TODAY", "New task added", `${title} is now in your LAST MIN. flow.`);
  revalidatePath("/app");
  revalidatePath("/app/tasks");
  redirect("/app/tasks");
}

export async function submitProofAction(formData: FormData) {
  const user = await requireUser();
  const taskId = String(formData.get("taskId") ?? "");
  const caption = String(formData.get("caption") ?? "").trim();
  const file = formData.get("proof") as File | null;

  if (!taskId || !file || file.size === 0) {
    redirect(`/app/tasks/${taskId}?error=Upload a proof file before submitting`);
  }

  const task = getTaskDetail(taskId, user.id);
  if (!task) {
    redirect("/app/tasks");
  }

  const bytes = await file.arrayBuffer();
  const safeName = `${Date.now()}-${file.name.replaceAll(/\s+/g, "-")}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, safeName), Buffer.from(bytes));

  createSubmission({
    taskId,
    submittedById: user.id,
    groupId: task.groupId,
    fileUrl: `/uploads/${safeName}`,
    fileName: file.name,
    fileType: file.type || "application/octet-stream",
    caption,
  });

  if (task.groupId) {
    const peers = getGroupPeerIds(task.groupId, user.id);
    createNotificationMany(
      peers.map((peerId) => ({
        userId: peerId,
        type: "GROUP_VERIFICATION",
        title: "Verification needed",
        body: `${user.name} uploaded proof for ${task.title}.`,
      }))
    );
  }

  revalidatePath(`/app/tasks/${taskId}`);
  revalidatePath("/app/groups");
  redirect(`/app/tasks/${taskId}`);
}

export async function verifySubmissionAction(formData: FormData) {
  const user = await requireUser();
  const submissionId = String(formData.get("submissionId") ?? "");
  const comment = String(formData.get("comment") ?? "").trim();
  const reaction = String(formData.get("reaction") ?? "").trim();

  const submission = getSubmissionDetail(submissionId);
  if (!submission || submission.submittedById === user.id) {
    redirect("/app/groups");
  }

  const canVerify = submission.group?.memberships.some((membership) => membership.user_id === user.id);
  if (!canVerify) {
    redirect("/app/groups");
  }

  verifySubmission(submissionId, user.id, comment, reaction);
  revalidatePath("/app/groups");
  revalidatePath(`/app/submissions/${submissionId}`);
  redirect(`/app/submissions/${submissionId}`);
}

export async function reactToSubmissionAction(formData: FormData) {
  const user = await requireUser();
  const submissionId = String(formData.get("submissionId") ?? "");
  const emoji = String(formData.get("emoji") ?? "🔥");
  saveReaction(submissionId, user.id, emoji);
  revalidatePath(`/app/submissions/${submissionId}`);
  redirect(`/app/submissions/${submissionId}`);
}

export async function redeemRewardAction(formData: FormData) {
  const user = await requireUser();
  const rewardId = String(formData.get("rewardId") ?? "");

  if (!getRewards().some((reward) => reward.id === rewardId) || !redeemReward(user.id, rewardId)) {
    redirect("/app/rewards?error=Not enough points to redeem this reward");
  }

  revalidatePath("/app/rewards");
  revalidatePath("/app/profile");
  redirect("/app/rewards");
}

export async function updateGoalsAction(formData: FormData) {
  const user = await requireUser();
  updateGoals(user.id, {
    targetStreak: Number(formData.get("targetStreak") ?? 7),
    weeklyAssignmentsGoal: Number(formData.get("weeklyAssignmentsGoal") ?? 5),
    weeklyStudyHoursGoal: Number(formData.get("weeklyStudyHoursGoal") ?? 12),
    focusLabel: String(formData.get("focusLabel") ?? "Stay consistent"),
  });

  revalidatePath("/app/profile");
  revalidatePath("/app/settings");
  redirect("/app/settings");
}
