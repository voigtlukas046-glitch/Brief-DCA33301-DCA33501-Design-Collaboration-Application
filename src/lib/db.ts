import "server-only";

import { existsSync, mkdirSync } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { DatabaseSync } from "node:sqlite";
import bcrypt from "bcryptjs";
import { addDays, subDays } from "date-fns";

const dbDir = path.join(process.cwd(), ".data");
const dbFile = path.join(dbDir, "lastmin.db");
mkdirSync(dbDir, { recursive: true });
const db = new DatabaseSync(dbFile);

export type UserRecord = {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  avatar_url: string | null;
  bio: string | null;
  total_points: number;
  streak_count: number;
  longest_streak: number;
  last_active_at: string | null;
  created_at: string;
  updated_at: string;
};

function now() {
  return new Date().toISOString();
}

function id() {
  return randomUUID().replace(/-/g, "");
}

function one<T>(sql: string, ...params: unknown[]) {
  return db.prepare(sql).get(...params) as T | undefined;
}

function many<T>(sql: string, ...params: unknown[]) {
  return db.prepare(sql).all(...params) as T[];
}

function run(sql: string, ...params: unknown[]) {
  return db.prepare(sql).run(...params);
}

function init() {
  const dbAlreadyExists = existsSync(dbFile);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      avatar_url TEXT,
      bio TEXT,
      total_points INTEGER DEFAULT 0,
      streak_count INTEGER DEFAULT 0,
      longest_streak INTEGER DEFAULT 0,
      last_active_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS goals (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE NOT NULL,
      target_streak INTEGER DEFAULT 7,
      weekly_assignments_goal INTEGER DEFAULT 5,
      weekly_study_hours_goal INTEGER DEFAULT 12,
      focus_label TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS groups_app (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      course TEXT NOT NULL,
      invite_code TEXT UNIQUE NOT NULL,
      description TEXT,
      hero_color TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS group_members (
      id TEXT PRIMARY KEY,
      group_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      role TEXT NOT NULL,
      created_at TEXT NOT NULL,
      UNIQUE(group_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      due_date TEXT NOT NULL,
      priority TEXT NOT NULL,
      type TEXT NOT NULL,
      status TEXT NOT NULL,
      points_value INTEGER NOT NULL,
      bonus_points INTEGER NOT NULL,
      created_by_id TEXT NOT NULL,
      group_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      task_id TEXT NOT NULL,
      submitted_by_id TEXT NOT NULL,
      group_id TEXT,
      file_url TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_type TEXT NOT NULL,
      caption TEXT,
      status TEXT NOT NULL,
      required_verifications INTEGER NOT NULL,
      points_awarded INTEGER NOT NULL,
      verified_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS verifications (
      id TEXT PRIMARY KEY,
      submission_id TEXT NOT NULL,
      verified_by_id TEXT NOT NULL,
      is_approved INTEGER NOT NULL,
      comment TEXT,
      reaction TEXT,
      created_at TEXT NOT NULL,
      UNIQUE(submission_id, verified_by_id)
    );

    CREATE TABLE IF NOT EXISTS reactions (
      id TEXT PRIMARY KEY,
      submission_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      emoji TEXT NOT NULL,
      created_at TEXT NOT NULL,
      UNIQUE(submission_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS rewards (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      partner TEXT NOT NULL,
      points_cost INTEGER NOT NULL,
      discount_label TEXT NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT,
      featured INTEGER NOT NULL,
      stock INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS redemptions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      reward_id TEXT NOT NULL,
      code TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);

  const existing = one<{ count: number }>("SELECT COUNT(*) as count FROM users");
  if ((existing?.count ?? 0) > 0) return;
  if (dbAlreadyExists) return;

  try {
    seed();
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (!message.includes("UNIQUE constraint failed")) {
      throw error;
    }
  }
}

function seed() {
  const timestamp = now();
  const passwordHash = bcrypt.hashSync("demo12345", 10);
  const mayaId = "demo-maya";
  const niaId = "demo-nia";
  const liamId = "demo-liam";
  const ayandaId = "demo-ayanda";
  const groupId = "group-macro-hustle";
  const task1 = "task-policy-brief";
  const task2 = "task-stats-review";
  const task3 = "task-methods-reflection";
  const submissionId = "submission-methods-reflection";

  const insertUser = db.prepare(`
    INSERT INTO users (id, email, password_hash, name, avatar_url, bio, total_points, streak_count, longest_streak, last_active_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertUser.run(mayaId, "maya@lastmin.app", passwordHash, "Maya Daniels", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80", "BCom student chasing cleaner streaks and calmer deadlines.", 410, 6, 14, timestamp, timestamp, timestamp);
  insertUser.run(niaId, "nia@lastmin.app", passwordHash, "Nia Jacobs", "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80", null, 520, 8, 16, timestamp, timestamp, timestamp);
  insertUser.run(liamId, "liam@lastmin.app", passwordHash, "Liam Molefe", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80", null, 378, 4, 11, subDays(new Date(), 1).toISOString(), timestamp, timestamp);
  insertUser.run(ayandaId, "ayanda@lastmin.app", passwordHash, "Ayanda Mokoena", "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80", null, 350, 5, 12, timestamp, timestamp, timestamp);

  run(
    "INSERT INTO goals (id, user_id, target_streak, weekly_assignments_goal, weekly_study_hours_goal, focus_label, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    id(),
    mayaId,
    10,
    6,
    14,
    "Ship work before panic mode starts",
    timestamp,
    timestamp
  );

  run(
    "INSERT INTO groups_app (id, name, course, invite_code, description, hero_color, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    groupId,
    "Macro Hustle",
    "Economics 2A",
    "LASTMIN22",
    "A focused accountability pod for economics problem sets and essays.",
    "#193C52",
    timestamp,
    timestamp
  );

  for (const [userId, role] of [[mayaId, "captain"], [niaId, "member"], [liamId, "member"], [ayandaId, "member"]] as const) {
    run("INSERT INTO group_members (id, group_id, user_id, role, created_at) VALUES (?, ?, ?, ?, ?)", id(), groupId, userId, role, timestamp);
  }

  run("INSERT INTO tasks (id, title, description, due_date, priority, type, status, points_value, bonus_points, created_by_id, group_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", task1, "Macroeconomics policy brief", "Submit final policy brief with references and appendix.", addDays(new Date(), 1).toISOString(), "URGENT", "ASSIGNMENT", "IN_PROGRESS", 60, 18, mayaId, groupId, timestamp, timestamp);
  run("INSERT INTO tasks (id, title, description, due_date, priority, type, status, points_value, bonus_points, created_by_id, group_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", task2, "Stats practice quiz review", "Complete corrections and annotate mistakes from quiz 4.", addDays(new Date(), 3).toISOString(), "HIGH", "TASK", "TODO", 25, 8, mayaId, null, timestamp, timestamp);
  run("INSERT INTO tasks (id, title, description, due_date, priority, type, status, points_value, bonus_points, created_by_id, group_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", task3, "Research methods reflection", "Upload signed reflection worksheet before tutorial.", subDays(new Date(), 1).toISOString(), "MEDIUM", "ASSIGNMENT", "VERIFIED", 35, 10, mayaId, groupId, timestamp, timestamp);

  run("INSERT INTO submissions (id, task_id, submitted_by_id, group_id, file_url, file_name, file_type, caption, status, required_verifications, points_awarded, verified_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", submissionId, task3, mayaId, groupId, "/uploads/demo-reflection.pdf", "research-methods-reflection.pdf", "application/pdf", "Included my corrected worksheet and signature page.", "VERIFIED", 2, 45, timestamp, timestamp, timestamp);

  run("INSERT INTO verifications (id, submission_id, verified_by_id, is_approved, comment, reaction, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)", id(), submissionId, niaId, 1, "Looks complete. Signature page is included.", "Respect", timestamp);
  run("INSERT INTO verifications (id, submission_id, verified_by_id, is_approved, comment, reaction, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)", id(), submissionId, liamId, 1, "Everything checks out.", "Locked in", timestamp);
  run("INSERT INTO reactions (id, submission_id, user_id, emoji, created_at) VALUES (?, ?, ?, ?, ?)", id(), submissionId, ayandaId, "🔥", timestamp);

  for (const reward of [
    ["2-for-1 Burger Night", "Redeem for any Tuesday burger special after 6pm.", "Yard Social", 120, "2-for-1 meal", "Food", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", 1, 12],
    ["Coffee + Notes Combo", "Get a flat white and print bundle for study week.", "Campus Press Club", 80, "Free coffee", "Study", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80", 0, 20],
    ["Friday Mocktail Pitcher", "Perfect for a post-deadline reset with friends.", "Sunset Taproom", 180, "25% off", "Nightlife", "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80", 1, 8],
  ] as const) {
    run("INSERT INTO rewards (id, title, description, partner, points_cost, discount_label, category, image_url, featured, stock, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", id(), ...reward, timestamp);
  }

  for (const note of [
    ["DUE_TODAY", "Policy brief due tomorrow", "Upload proof early to claim the bonus streak points."],
    ["GROUP_VERIFICATION", "2 peers verified your reflection", "45 points landed in your balance."],
    ["STREAK", "6-day streak active", "One more verified task unlocks your momentum badge."],
  ] as const) {
    run("INSERT INTO notifications (id, user_id, type, title, body, read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)", id(), mayaId, ...note, timestamp);
  }
}

init();

export function getUserByEmail(email: string) {
  return one<UserRecord>("SELECT * FROM users WHERE email = ?", email);
}

export function getUserById(idValue: string) {
  const user = one<UserRecord>("SELECT * FROM users WHERE id = ?", idValue);
  if (!user) return null;
  const goal = one("SELECT * FROM goals WHERE user_id = ?", idValue);
  const memberships = many<Record<string, unknown>>(
    `SELECT gm.id, gm.group_id as groupId, gm.user_id as userId, gm.role, g.name as groupName, g.course, g.invite_code as inviteCode, g.description
     FROM group_members gm JOIN groups_app g ON g.id = gm.group_id WHERE gm.user_id = ?`,
    idValue
  ).map((row: Record<string, unknown>) => ({
    id: row.id,
    groupId: row.groupId,
    userId: row.userId,
    role: row.role,
    group: {
      id: row.groupId,
      name: row.groupName,
      course: row.course,
      inviteCode: row.inviteCode,
      description: row.description,
    },
  }));

  return {
    ...user,
    goal: goal
      ? {
          targetStreak: Number((goal as Record<string, unknown>).target_streak),
          weeklyAssignmentsGoal: Number((goal as Record<string, unknown>).weekly_assignments_goal),
          weeklyStudyHoursGoal: Number((goal as Record<string, unknown>).weekly_study_hours_goal),
          focusLabel: String((goal as Record<string, unknown>).focus_label ?? ""),
        }
      : null,
    memberships,
    totalPoints: user.total_points,
    streakCount: user.streak_count,
    longestStreak: user.longest_streak,
    avatarUrl: user.avatar_url,
  };
}

export function touchUser(idValue: string) {
  run("UPDATE users SET last_active_at = ?, updated_at = ? WHERE id = ?", now(), now(), idValue);
}

export function createUserAccount(input: { name: string; email: string; passwordHash: string }) {
  const userId = id();
  const timestamp = now();
  run(
    "INSERT INTO users (id, email, password_hash, name, total_points, streak_count, longest_streak, last_active_at, created_at, updated_at) VALUES (?, ?, ?, ?, 0, 1, 1, ?, ?, ?)",
    userId,
    input.email,
    input.passwordHash,
    input.name,
    timestamp,
    timestamp,
    timestamp
  );
  run(
    "INSERT INTO goals (id, user_id, target_streak, weekly_assignments_goal, weekly_study_hours_goal, focus_label, created_at, updated_at) VALUES (?, ?, 7, 5, 10, ?, ?, ?)",
    id(),
    userId,
    "Stay consistent and submit before the rush",
    timestamp,
    timestamp
  );
  return getUserById(userId);
}

export function getNotifications(userId: string, limit = 5) {
  return many("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT ?", userId, limit);
}

function mapTask(task: Record<string, unknown>) {
  return {
    id: String(task.id),
    title: String(task.title),
    description: task.description ? String(task.description) : "",
    dueDate: new Date(String(task.due_date)),
    priority: String(task.priority),
    type: String(task.type),
    status: String(task.status),
    pointsValue: Number(task.points_value),
    bonusPoints: Number(task.bonus_points),
    createdById: String(task.created_by_id),
    groupId: task.group_id ? String(task.group_id) : null,
    group: task.group_name
      ? {
          id: String(task.group_id),
          name: String(task.group_name),
        }
      : null,
  };
}

export function getTasksForUser(userId: string) {
  const tasks = many<Record<string, unknown>>(
    `SELECT t.*, g.name as group_name
     FROM tasks t LEFT JOIN groups_app g ON g.id = t.group_id
     WHERE t.created_by_id = ?
     ORDER BY t.due_date ASC`,
    userId
  );

  return tasks.map((task) => ({
    ...mapTask(task),
    submissions: many("SELECT id, status FROM submissions WHERE task_id = ? ORDER BY created_at DESC", task.id),
  }));
}

export function createTask(input: {
  title: string;
  description: string;
  dueDate: Date;
  priority: string;
  type: string;
  createdById: string;
  groupId: string | null;
}) {
  const taskId = id();
  const timestamp = now();
  run(
    "INSERT INTO tasks (id, title, description, due_date, priority, type, status, points_value, bonus_points, created_by_id, group_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'TODO', ?, ?, ?, ?, ?, ?)",
    taskId,
    input.title,
    input.description,
    input.dueDate.toISOString(),
    input.priority,
    input.type,
    input.type === "ASSIGNMENT" ? 40 : 20,
    input.type === "ASSIGNMENT" ? 15 : 6,
    input.createdById,
    input.groupId,
    timestamp,
    timestamp
  );
  return taskId;
}

export function createNotification(userId: string, type: string, title: string, body: string) {
  run("INSERT INTO notifications (id, user_id, type, title, body, read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)", id(), userId, type, title, body, now());
}

export function createNotificationMany(items: Array<{ userId: string; type: string; title: string; body: string }>) {
  const stmt = db.prepare("INSERT INTO notifications (id, user_id, type, title, body, read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)");
  for (const item of items) {
    stmt.run(id(), item.userId, item.type, item.title, item.body, now());
  }
}

export function getTaskDetail(taskId: string, userId: string) {
  const task = one<Record<string, unknown>>(
    `SELECT t.*, g.name as group_name
     FROM tasks t LEFT JOIN groups_app g ON g.id = t.group_id
     WHERE t.id = ? AND t.created_by_id = ?`,
    taskId,
    userId
  );
  if (!task) return null;

  const memberships = task.group_id
    ? many<Record<string, unknown>>(
        `SELECT gm.id, gm.role, u.id as user_id, u.name
         FROM group_members gm JOIN users u ON u.id = gm.user_id
         WHERE gm.group_id = ?`,
        task.group_id
      ).map((row) => ({
        id: String(row.id),
        role: String(row.role),
        user: { id: String(row.user_id), name: String(row.name) },
      }))
    : [];

  const submissions = getSubmissionsForTask(String(task.id));

  return {
    ...mapTask(task),
    group: task.group_id ? { id: String(task.group_id), name: String(task.group_name), memberships } : null,
    submissions,
  };
}

export function getSubmissionsForTask(taskId: string) {
  const submissions = many<Record<string, unknown>>(
    `SELECT s.*, u.name as submitted_by_name
     FROM submissions s JOIN users u ON u.id = s.submitted_by_id
     WHERE s.task_id = ?
     ORDER BY s.created_at DESC`,
    taskId
  );

  return submissions.map((submission) => ({
    id: String(submission.id),
    fileUrl: String(submission.file_url),
    fileName: String(submission.file_name),
    caption: submission.caption ? String(submission.caption) : "",
    status: String(submission.status),
    verifications: getVerifications(String(submission.id)),
    reactions: getReactions(String(submission.id)),
    submittedBy: { name: String(submission.submitted_by_name) },
  }));
}

function getVerifications(submissionId: string) {
  return many<Record<string, unknown>>(
    `SELECT v.*, u.name as verified_by_name
     FROM verifications v JOIN users u ON u.id = v.verified_by_id
     WHERE v.submission_id = ?
     ORDER BY v.created_at ASC`,
    submissionId
  ).map((row) => ({
    id: String(row.id),
    comment: row.comment ? String(row.comment) : "",
    reaction: row.reaction ? String(row.reaction) : "",
    verifiedBy: { name: String(row.verified_by_name) },
  }));
}

function getReactions(submissionId: string) {
  return many<Record<string, unknown>>(
    `SELECT r.*, u.name
     FROM reactions r JOIN users u ON u.id = r.user_id
     WHERE r.submission_id = ?`,
    submissionId
  ).map((row) => ({
    id: String(row.id),
    emoji: String(row.emoji),
    user: { name: String(row.name) },
  }));
}

export function createSubmission(input: {
  taskId: string;
  submittedById: string;
  groupId: string | null;
  fileUrl: string;
  fileName: string;
  fileType: string;
  caption: string;
}) {
  const submissionId = id();
  const timestamp = now();
  run(
    "INSERT INTO submissions (id, task_id, submitted_by_id, group_id, file_url, file_name, file_type, caption, status, required_verifications, points_awarded, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', 2, 0, ?, ?)",
    submissionId,
    input.taskId,
    input.submittedById,
    input.groupId,
    input.fileUrl,
    input.fileName,
    input.fileType,
    input.caption,
    timestamp,
    timestamp
  );
  run("UPDATE tasks SET status = 'SUBMITTED', updated_at = ? WHERE id = ?", timestamp, input.taskId);
  return submissionId;
}

export function getGroupPeerIds(groupId: string, excludeUserId: string) {
  return many<{ user_id: string }>("SELECT user_id FROM group_members WHERE group_id = ? AND user_id != ?", groupId, excludeUserId).map((row) => row.user_id);
}

export function getVerificationFeed(userId: string) {
  const memberships = many<{ group_id: string }>("SELECT group_id FROM group_members WHERE user_id = ?", userId);
  if (!memberships.length) return [];
  const ids = memberships.map((m) => `'${m.group_id}'`).join(",");
  const rows = many<Record<string, unknown>>(
    `SELECT s.*, t.title as task_title, u.name as submitted_by_name
     FROM submissions s
     JOIN tasks t ON t.id = s.task_id
     JOIN users u ON u.id = s.submitted_by_id
     WHERE s.status = 'PENDING' AND s.submitted_by_id != ? AND s.group_id IN (${ids})
     ORDER BY s.created_at DESC`,
    userId
  );
  return rows.map((row) => ({
    id: String(row.id),
    fileName: String(row.file_name),
    requiredVerifications: Number(row.required_verifications),
    verifications: getVerifications(String(row.id)),
    task: { title: String(row.task_title) },
    submittedBy: { name: String(row.submitted_by_name) },
  }));
}

export function getSubmissionDetail(submissionId: string) {
  const row = one<Record<string, unknown>>(
    `SELECT s.*, t.title as task_title, u.name as submitted_by_name
     FROM submissions s
     JOIN tasks t ON t.id = s.task_id
     JOIN users u ON u.id = s.submitted_by_id
     WHERE s.id = ?`,
    submissionId
  );
  if (!row) return null;
  const memberships = row.group_id
    ? many<{ user_id: string }>("SELECT user_id FROM group_members WHERE group_id = ?", row.group_id)
    : [];
  return {
    id: String(row.id),
    status: String(row.status),
    fileUrl: String(row.file_url),
    fileName: String(row.file_name),
    caption: row.caption ? String(row.caption) : "",
    requiredVerifications: Number(row.required_verifications),
    submittedById: String(row.submitted_by_id),
    task: { title: String(row.task_title) },
    submittedBy: { name: String(row.submitted_by_name) },
    group: row.group_id ? { memberships } : null,
    verifications: getVerifications(String(row.id)),
    reactions: getReactions(String(row.id)),
  };
}

export function verifySubmission(submissionId: string, verifiedById: string, comment: string, reaction: string) {
  run(
    `INSERT INTO verifications (id, submission_id, verified_by_id, is_approved, comment, reaction, created_at)
     VALUES (?, ?, ?, 1, ?, ?, ?)
     ON CONFLICT(submission_id, verified_by_id) DO UPDATE SET comment=excluded.comment, reaction=excluded.reaction, is_approved=1`,
    id(),
    submissionId,
    verifiedById,
    comment,
    reaction,
    now()
  );

  const submission = one<Record<string, unknown>>(
    `SELECT s.*, t.points_value, t.bonus_points, t.due_date, u.streak_count, u.longest_streak
     FROM submissions s
     JOIN tasks t ON t.id = s.task_id
     JOIN users u ON u.id = s.submitted_by_id
     WHERE s.id = ?`,
    submissionId
  );

  const approvalCount = one<{ count: number }>("SELECT COUNT(*) as count FROM verifications WHERE submission_id = ? AND is_approved = 1", submissionId)?.count ?? 0;
  if (!submission || approvalCount < Number(submission.required_verifications) || String(submission.status) === "VERIFIED") return;

  const points = Number(submission.points_value) + (new Date(String(submission.due_date)).getTime() > Date.now() ? Number(submission.bonus_points) : 0);
  const nextStreak = Number(submission.streak_count) + 1;
  const timestamp = now();

  run("UPDATE submissions SET status='VERIFIED', verified_at=?, points_awarded=?, updated_at=? WHERE id=?", timestamp, points, timestamp, submissionId);
  run("UPDATE tasks SET status='VERIFIED', updated_at=? WHERE id=?", timestamp, submission.task_id);
  run("UPDATE users SET total_points = total_points + ?, streak_count = ?, longest_streak = ?, last_active_at = ?, updated_at = ? WHERE id = ?", points, nextStreak, Math.max(nextStreak, Number(submission.longest_streak)), timestamp, timestamp, submission.submitted_by_id);
  createNotification(String(submission.submitted_by_id), "GROUP_VERIFICATION", "Your submission was cleared", `${points} points landed after peer verification.`);
}

export function saveReaction(submissionId: string, userId: string, emoji: string) {
  run(
    `INSERT INTO reactions (id, submission_id, user_id, emoji, created_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(submission_id, user_id) DO UPDATE SET emoji=excluded.emoji`,
    id(),
    submissionId,
    userId,
    emoji,
    now()
  );
}

export function getRewards() {
  return many<Record<string, unknown>>("SELECT * FROM rewards ORDER BY featured DESC, points_cost ASC").map((row) => ({
    id: String(row.id),
    title: String(row.title),
    description: String(row.description),
    partner: String(row.partner),
    pointsCost: Number(row.points_cost),
    discountLabel: String(row.discount_label),
    category: String(row.category),
    imageUrl: row.image_url ? String(row.image_url) : "",
    stock: Number(row.stock),
  }));
}

export function getRedemptions(userId: string) {
  return many<Record<string, unknown>>(
    `SELECT r.code, rw.title, rw.partner
     FROM redemptions r JOIN rewards rw ON rw.id = r.reward_id
     WHERE r.user_id = ?
     ORDER BY r.created_at DESC`,
    userId
  ).map((row) => ({
    code: String(row.code),
    reward: { title: String(row.title), partner: String(row.partner) },
  }));
}

export function redeemReward(userId: string, rewardId: string) {
  const reward = one<Record<string, unknown>>("SELECT * FROM rewards WHERE id = ?", rewardId);
  const user = one<Record<string, unknown>>("SELECT total_points FROM users WHERE id = ?", userId);
  if (!reward || !user) return false;
  if (Number(reward.stock) < 1 || Number(user.total_points) < Number(reward.points_cost)) return false;
  run("UPDATE users SET total_points = total_points - ?, updated_at = ? WHERE id = ?", reward.points_cost, now(), userId);
  run("UPDATE rewards SET stock = stock - 1 WHERE id = ?", rewardId);
  run("INSERT INTO redemptions (id, user_id, reward_id, code, created_at) VALUES (?, ?, ?, ?, ?)", id(), userId, rewardId, `LM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, now());
  createNotification(userId, "REWARD", "Reward redeemed", `${reward.title} is ready in your redemptions.`);
  return true;
}

export function getLeaderboard(limit = 10) {
  return many<Record<string, unknown>>("SELECT id, name, total_points, streak_count FROM users ORDER BY total_points DESC, streak_count DESC LIMIT ?", limit).map((row) => ({
    id: String(row.id),
    name: String(row.name),
    totalPoints: Number(row.total_points),
    streakCount: Number(row.streak_count),
  }));
}

export function countVerifiedSubmissions(userId: string) {
  return one<{ count: number }>("SELECT COUNT(*) as count FROM submissions WHERE submitted_by_id = ? AND status = 'VERIFIED'", userId)?.count ?? 0;
}

export function countRedemptions(userId: string) {
  return one<{ count: number }>("SELECT COUNT(*) as count FROM redemptions WHERE user_id = ?", userId)?.count ?? 0;
}

export function updateGoals(userId: string, goal: { targetStreak: number; weeklyAssignmentsGoal: number; weeklyStudyHoursGoal: number; focusLabel: string }) {
  run(
    `INSERT INTO goals (id, user_id, target_streak, weekly_assignments_goal, weekly_study_hours_goal, focus_label, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET target_streak=excluded.target_streak, weekly_assignments_goal=excluded.weekly_assignments_goal, weekly_study_hours_goal=excluded.weekly_study_hours_goal, focus_label=excluded.focus_label, updated_at=excluded.updated_at`,
    id(),
    userId,
    goal.targetStreak,
    goal.weeklyAssignmentsGoal,
    goal.weeklyStudyHoursGoal,
    goal.focusLabel,
    now(),
    now()
  );
}
