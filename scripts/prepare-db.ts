import { existsSync, mkdirSync } from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { addDays, subDays } from "date-fns";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { DatabaseSync } = require("node:sqlite");

const dbDir = path.join(process.cwd(), ".data");
const dbFile = path.join(dbDir, "lastmin.db");

mkdirSync(dbDir, { recursive: true });

if (!existsSync(dbFile)) {
  const db = new DatabaseSync(dbFile);
  const timestamp = new Date().toISOString();
  const passwordHash = bcrypt.hashSync("demo12345", 10);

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

  const run = db.prepare.bind(db);
  run("INSERT INTO users (id, email, password_hash, name, avatar_url, bio, total_points, streak_count, longest_streak, last_active_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("demo-maya", "maya@lastmin.app", passwordHash, "Maya Daniels", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80", "BCom student chasing cleaner streaks and calmer deadlines.", 410, 6, 14, timestamp, timestamp, timestamp);
  run("INSERT INTO users (id, email, password_hash, name, avatar_url, bio, total_points, streak_count, longest_streak, last_active_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("demo-nia", "nia@lastmin.app", passwordHash, "Nia Jacobs", "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80", null, 520, 8, 16, timestamp, timestamp, timestamp);
  run("INSERT INTO users (id, email, password_hash, name, avatar_url, bio, total_points, streak_count, longest_streak, last_active_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("demo-liam", "liam@lastmin.app", passwordHash, "Liam Molefe", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80", null, 378, 4, 11, subDays(new Date(), 1).toISOString(), timestamp, timestamp);
  run("INSERT INTO users (id, email, password_hash, name, avatar_url, bio, total_points, streak_count, longest_streak, last_active_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("demo-ayanda", "ayanda@lastmin.app", passwordHash, "Ayanda Mokoena", "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80", null, 350, 5, 12, timestamp, timestamp, timestamp);

  run("INSERT INTO goals (id, user_id, target_streak, weekly_assignments_goal, weekly_study_hours_goal, focus_label, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run("goal-demo-maya", "demo-maya", 10, 6, 14, "Ship work before panic mode starts", timestamp, timestamp);

  run("INSERT INTO groups_app (id, name, course, invite_code, description, hero_color, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run("group-macro-hustle", "Macro Hustle", "Economics 2A", "LASTMIN22", "A focused accountability pod for economics problem sets and essays.", "#193C52", timestamp, timestamp);

  [
    ["member-demo-maya", "group-macro-hustle", "demo-maya", "captain"],
    ["member-demo-nia", "group-macro-hustle", "demo-nia", "member"],
    ["member-demo-liam", "group-macro-hustle", "demo-liam", "member"],
    ["member-demo-ayanda", "group-macro-hustle", "demo-ayanda", "member"],
  ].forEach(([id, groupId, userId, role]) => {
    run("INSERT INTO group_members (id, group_id, user_id, role, created_at) VALUES (?, ?, ?, ?, ?)")
      .run(id, groupId, userId, role, timestamp);
  });

  run("INSERT INTO tasks (id, title, description, due_date, priority, type, status, points_value, bonus_points, created_by_id, group_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("task-policy-brief", "Macroeconomics policy brief", "Submit final policy brief with references and appendix.", addDays(new Date(), 1).toISOString(), "URGENT", "ASSIGNMENT", "IN_PROGRESS", 60, 18, "demo-maya", "group-macro-hustle", timestamp, timestamp);
  run("INSERT INTO tasks (id, title, description, due_date, priority, type, status, points_value, bonus_points, created_by_id, group_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("task-stats-review", "Stats practice quiz review", "Complete corrections and annotate mistakes from quiz 4.", addDays(new Date(), 3).toISOString(), "HIGH", "TASK", "TODO", 25, 8, "demo-maya", null, timestamp, timestamp);
  run("INSERT INTO tasks (id, title, description, due_date, priority, type, status, points_value, bonus_points, created_by_id, group_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("task-methods-reflection", "Research methods reflection", "Upload signed reflection worksheet before tutorial.", subDays(new Date(), 1).toISOString(), "MEDIUM", "ASSIGNMENT", "VERIFIED", 35, 10, "demo-maya", "group-macro-hustle", timestamp, timestamp);

  run("INSERT INTO submissions (id, task_id, submitted_by_id, group_id, file_url, file_name, file_type, caption, status, required_verifications, points_awarded, verified_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run("submission-methods-reflection", "task-methods-reflection", "demo-maya", "group-macro-hustle", "/uploads/demo-reflection.pdf", "research-methods-reflection.pdf", "application/pdf", "Included my corrected worksheet and signature page.", "VERIFIED", 2, 45, timestamp, timestamp, timestamp);

  run("INSERT INTO verifications (id, submission_id, verified_by_id, is_approved, comment, reaction, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run("verification-demo-nia", "submission-methods-reflection", "demo-nia", 1, "Looks complete. Signature page is included.", "Respect", timestamp);
  run("INSERT INTO verifications (id, submission_id, verified_by_id, is_approved, comment, reaction, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run("verification-demo-liam", "submission-methods-reflection", "demo-liam", 1, "Everything checks out.", "Locked in", timestamp);
  run("INSERT INTO reactions (id, submission_id, user_id, emoji, created_at) VALUES (?, ?, ?, ?, ?)")
    .run("reaction-demo-ayanda", "submission-methods-reflection", "demo-ayanda", "🔥", timestamp);

  [
    ["reward-burger", "2-for-1 Burger Night", "Redeem for any Tuesday burger special after 6pm.", "Yard Social", 120, "2-for-1 meal", "Food", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", 1, 12],
    ["reward-coffee", "Coffee + Notes Combo", "Get a flat white and print bundle for study week.", "Campus Press Club", 80, "Free coffee", "Study", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80", 0, 20],
    ["reward-mocktail", "Friday Mocktail Pitcher", "Perfect for a post-deadline reset with friends.", "Sunset Taproom", 180, "25% off", "Nightlife", "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80", 1, 8],
  ].forEach(([id, title, description, partner, pointsCost, discountLabel, category, imageUrl, featured, stock]) => {
    run("INSERT INTO rewards (id, title, description, partner, points_cost, discount_label, category, image_url, featured, stock, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .run(id, title, description, partner, pointsCost, discountLabel, category, imageUrl, featured, stock, timestamp);
  });

  [
    ["note-1", "DUE_TODAY", "Policy brief due tomorrow", "Upload proof early to claim the bonus streak points."],
    ["note-2", "GROUP_VERIFICATION", "2 peers verified your reflection", "45 points landed in your balance."],
    ["note-3", "STREAK", "6-day streak active", "One more verified task unlocks your momentum badge."],
  ].forEach(([id, type, title, body]) => {
    run("INSERT INTO notifications (id, user_id, type, title, body, read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)")
      .run(id, "demo-maya", type, title, body, timestamp);
  });

  console.log("LAST MIN. demo database ready");
} else {
  console.log("LAST MIN. demo database already exists");
}
