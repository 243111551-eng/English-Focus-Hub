import { Router, type IRouter } from "express";
import { db, enrollmentsTable, coursesTable, lessonsTable, progressTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/dashboard", async (req, res): Promise<void> => {
  const userId = (req.query.userId as string) || "user-1";

  const enrollments = await db.select().from(enrollmentsTable).where(eq(enrollmentsTable.userId, userId));
  const completedProgress = await db
    .select()
    .from(progressTable)
    .where(and(eq(progressTable.userId, userId), eq(progressTable.completed, true)));

  const completedCourses = enrollments.filter((e) => e.completedAt !== null).length;

  const enrichedEnrollments = await Promise.all(
    enrollments.map(async (enrollment) => {
      const [course] = await db.select().from(coursesTable).where(eq(coursesTable.id, enrollment.courseId));
      const courseLessons = await db.select().from(lessonsTable).where(eq(lessonsTable.courseId, enrollment.courseId));
      const completedInCourse = completedProgress.filter((p) =>
        courseLessons.some((l) => l.id === p.lessonId)
      ).length;

      return {
        ...enrollment,
        enrolledAt: enrollment.enrolledAt.toISOString(),
        completedAt: enrollment.completedAt ? enrollment.completedAt.toISOString() : null,
        completedLessons: completedInCourse,
        totalLessons: course?.totalLessons ?? 0,
        course: course ? { ...course, createdAt: course.createdAt.toISOString() } : undefined,
      };
    })
  );

  const recentActivity = enrichedEnrollments.slice(0, 3).map((e) => ({
    type: "enrollment",
    description: `Enrolled in ${e.course?.title || "a course"}`,
    date: e.enrolledAt,
    courseTitle: e.course?.title ?? null,
  }));

  res.json({
    enrolledCourses: enrollments.length,
    completedCourses,
    totalLessonsCompleted: completedProgress.length,
    currentStreak: completedProgress.length > 0 ? Math.min(completedProgress.length, 7) : 0,
    subscriptionStatus: null,
    recentActivity,
    enrollments: enrichedEnrollments,
  });
});

export default router;
