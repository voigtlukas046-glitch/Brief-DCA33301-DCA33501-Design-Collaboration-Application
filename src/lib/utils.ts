import { clsx } from "clsx";
import { addDays, differenceInCalendarDays, format, isAfter, isBefore, isToday } from "date-fns";

export function cn(...inputs: Array<string | false | null | undefined>) {
  return clsx(inputs);
}

export function formatDeadline(date: Date) {
  if (isToday(date)) {
    return `Today, ${format(date, "HH:mm")}`;
  }

  const gap = differenceInCalendarDays(date, new Date());

  if (gap === 1) {
    return `Tomorrow, ${format(date, "HH:mm")}`;
  }

  if (gap === -1) {
    return `Yesterday, ${format(date, "HH:mm")}`;
  }

  return format(date, "EEE d MMM, HH:mm");
}

export function taskState(dueDate: Date) {
  if (isBefore(dueDate, new Date()) && !isToday(dueDate)) {
    return { label: "Overdue", tone: "danger" as const };
  }

  if (isToday(dueDate)) {
    return { label: "Due today", tone: "warning" as const };
  }

  if (isBefore(dueDate, addDays(new Date(), 2))) {
    return { label: "Coming up", tone: "accent" as const };
  }

  if (isAfter(dueDate, new Date())) {
    return { label: "On track", tone: "calm" as const };
  }

  return { label: "Scheduled", tone: "calm" as const };
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function makeRewardCode() {
  return `LM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}
