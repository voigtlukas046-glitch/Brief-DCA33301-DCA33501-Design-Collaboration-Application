import { addDays, subDays } from "date-fns";
import bcrypt from "bcryptjs";
import { PrismaClient, Priority, SubmissionStatus, TaskStatus, TaskType } from "../src/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  await prisma.reaction.deleteMany();
  await prisma.verification.deleteMany();
  await prisma.submission.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.redemption.deleteMany();
  await prisma.reward.deleteMany();
  await prisma.task.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.groupMember.deleteMany();
  await prisma.group.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("demo12345", 10);

  const [owner, nia, liam, ayanda] = await Promise.all([
    prisma.user.create({
      data: {
        email: "maya@lastmin.app",
        passwordHash,
        name: "Maya Daniels",
        avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
        bio: "BCom student chasing cleaner streaks and calmer deadlines.",
        totalPoints: 410,
        streakCount: 6,
        longestStreak: 14,
        lastActiveAt: new Date(),
      },
    }),
    prisma.user.create({
      data: {
        email: "nia@lastmin.app",
        passwordHash,
        name: "Nia Jacobs",
        avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
        totalPoints: 520,
        streakCount: 8,
        longestStreak: 16,
        lastActiveAt: new Date(),
      },
    }),
    prisma.user.create({
      data: {
        email: "liam@lastmin.app",
        passwordHash,
        name: "Liam Molefe",
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        totalPoints: 378,
        streakCount: 4,
        longestStreak: 11,
        lastActiveAt: subDays(new Date(), 1),
      },
    }),
    prisma.user.create({
      data: {
        email: "ayanda@lastmin.app",
        passwordHash,
        name: "Ayanda Mokoena",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
        totalPoints: 350,
        streakCount: 5,
        longestStreak: 12,
        lastActiveAt: new Date(),
      },
    }),
  ]);

  await prisma.goal.create({
    data: {
      userId: owner.id,
      targetStreak: 10,
      weeklyAssignmentsGoal: 6,
      weeklyStudyHoursGoal: 14,
      focusLabel: "Ship work before panic mode starts",
    },
  });

  const studyGroup = await prisma.group.create({
    data: {
      name: "Macro Hustle",
      course: "Economics 2A",
      inviteCode: "LASTMIN22",
      description: "A focused accountability pod for economics problem sets and essays.",
      heroColor: "#193C52",
    },
  });

  await prisma.groupMember.createMany({
    data: [
      { groupId: studyGroup.id, userId: owner.id, role: "captain" },
      { groupId: studyGroup.id, userId: nia.id, role: "member" },
      { groupId: studyGroup.id, userId: liam.id, role: "member" },
      { groupId: studyGroup.id, userId: ayanda.id, role: "member" },
    ],
  });

  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        title: "Macroeconomics policy brief",
        description: "Submit final policy brief with references and appendix.",
        dueDate: addDays(new Date(), 1),
        priority: Priority.URGENT,
        type: TaskType.ASSIGNMENT,
        status: TaskStatus.IN_PROGRESS,
        pointsValue: 60,
        bonusPoints: 18,
        createdById: owner.id,
        groupId: studyGroup.id,
      },
    }),
    prisma.task.create({
      data: {
        title: "Stats practice quiz review",
        description: "Complete corrections and annotate mistakes from quiz 4.",
        dueDate: addDays(new Date(), 3),
        priority: Priority.HIGH,
        type: TaskType.TASK,
        status: TaskStatus.TODO,
        pointsValue: 25,
        bonusPoints: 8,
        createdById: owner.id,
      },
    }),
    prisma.task.create({
      data: {
        title: "Research methods reflection",
        description: "Upload signed reflection worksheet before tutorial.",
        dueDate: subDays(new Date(), 1),
        priority: Priority.MEDIUM,
        type: TaskType.ASSIGNMENT,
        status: TaskStatus.SUBMITTED,
        pointsValue: 35,
        bonusPoints: 10,
        createdById: owner.id,
        groupId: studyGroup.id,
      },
    }),
  ]);

  const verifiedSubmission = await prisma.submission.create({
    data: {
      taskId: tasks[2].id,
      submittedById: owner.id,
      groupId: studyGroup.id,
      fileUrl: "/uploads/demo-reflection.pdf",
      fileName: "research-methods-reflection.pdf",
      fileType: "application/pdf",
      caption: "Included my corrected worksheet and signature page.",
      status: SubmissionStatus.PENDING,
      requiredVerifications: 2,
    },
  });

  await prisma.verification.createMany({
    data: [
      {
        submissionId: verifiedSubmission.id,
        verifiedById: nia.id,
        isApproved: true,
        comment: "Looks complete. Signature page is included.",
        reaction: "Respect",
      },
      {
        submissionId: verifiedSubmission.id,
        verifiedById: liam.id,
        isApproved: true,
        comment: "Everything checks out.",
        reaction: "Locked in",
      },
    ],
  });

  await prisma.submission.update({
    where: { id: verifiedSubmission.id },
    data: {
      status: SubmissionStatus.VERIFIED,
      pointsAwarded: 45,
      verifiedAt: new Date(),
    },
  });

  await prisma.task.update({
    where: { id: tasks[2].id },
    data: { status: TaskStatus.VERIFIED },
  });

  await prisma.reward.createMany({
    data: [
      {
        title: "2-for-1 Burger Night",
        description: "Redeem for any Tuesday burger special after 6pm.",
        partner: "Yard Social",
        pointsCost: 120,
        discountLabel: "2-for-1 meal",
        category: "Food",
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        featured: true,
        stock: 12,
      },
      {
        title: "Coffee + Notes Combo",
        description: "Get a flat white and print bundle for study week.",
        partner: "Campus Press Club",
        pointsCost: 80,
        discountLabel: "Free coffee",
        category: "Study",
        imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        stock: 20,
      },
      {
        title: "Friday Mocktail Pitcher",
        description: "Perfect for a post-deadline reset with friends.",
        partner: "Sunset Taproom",
        pointsCost: 180,
        discountLabel: "25% off",
        category: "Nightlife",
        imageUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
        featured: true,
        stock: 8,
      },
    ],
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: owner.id,
        type: "DUE_TODAY",
        title: "Policy brief due tomorrow",
        body: "Upload proof early to claim the bonus streak points.",
      },
      {
        userId: owner.id,
        type: "GROUP_VERIFICATION",
        title: "2 peers verified your reflection",
        body: "45 points landed in your balance.",
      },
      {
        userId: owner.id,
        type: "STREAK",
        title: "6-day streak active",
        body: "One more verified task unlocks your momentum badge.",
      },
    ],
  });

  await prisma.reaction.create({
    data: {
      submissionId: verifiedSubmission.id,
      userId: ayanda.id,
      emoji: "🔥",
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
