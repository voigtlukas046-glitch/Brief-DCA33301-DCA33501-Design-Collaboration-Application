import "server-only";

import { addDays, differenceInCalendarDays, endOfWeek, isWithinInterval, startOfWeek } from "date-fns";
import { getLeaderboard, getNotifications, getRewards, getSubmissionDetail, getTaskDetail as getTaskDetailFromDb, getTasksForUser, getUserById, getVerificationFeed as getVerificationFeedFromDb } from "@/lib/db";
import { taskState } from "@/lib/utils";

export async function getDashboardData(userId: string) {
  const user = getUserById(userId);
  const tasks = getTasksForUser(userId) as Array<{
    id: string;
    title: string;
    dueDate: Date;
    priority: string;
    status: string;
    pointsValue: number;
    group?: { name: string } | null;
    submissions: Array<{ status?: string }>;
  }>;
  const notifications = getNotifications(userId, 5);
  const rewards = getRewards().slice(0, 3);
  const leaderboard = getLeaderboard(5);
  const pendingSubmissionCount = getVerificationFeedFromDb(userId).length;

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });
  const todayTasks = tasks.filter((task) => differenceInCalendarDays(task.dueDate, new Date()) <= 1);
  const completedThisWeek = tasks.filter((task) =>
    task.submissions.some((submission) => submission.status === "VERIFIED" && isWithinInterval(new Date(), { start: weekStart, end: weekEnd }))
  ).length;
  const calendarItems = tasks.slice(0, 6).map((task) => ({
    day: task.dueDate.toLocaleDateString("en-US", { weekday: "short" }),
    points: task.status === "VERIFIED" ? task.pointsValue : Math.round(task.pointsValue / 2),
  }));

  return {
    user,
    tasks,
    notifications,
    rewards,
    leaderboard,
    pendingSubmissionCount,
    summary: {
      tasksToday: todayTasks.length,
      completedThisWeek,
      weeklyGoal: user?.goal?.weeklyAssignmentsGoal ?? 5,
      focusWindow: `${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${weekEnd.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`,
    },
    upcoming: tasks.slice(0, 4).map((task) => ({
      id: task.id,
      title: task.title,
      deadline: task.dueDate,
      state: taskState(task.dueDate),
      priority: task.priority,
      status: task.status,
      groupName: task.group?.name,
    })),
    streakProjection: Array.from({ length: 7 }).map((_, index) => {
      const date = addDays(new Date(), index);
      return {
        label: date.toLocaleDateString("en-US", { weekday: "short" }),
        active: index < (user?.streakCount ?? 0),
      };
    }),
    calendarItems,
  };
}

export async function getTaskDetail(taskId: string, userId: string) {
  return getTaskDetailFromDb(taskId, userId);
}

export async function getVerificationFeed(userId: string) {
  return getVerificationFeedFromDb(userId);
}

export async function getSubmissionFullDetail(id: string) {
  return getSubmissionDetail(id);
}
