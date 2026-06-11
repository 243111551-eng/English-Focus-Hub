import { Router, type IRouter } from "express";
import { db, enrollmentsTable, coursesTable, lessonsTable, progressTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";
import { CreateEnrollmentBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/enrollments", async (req, res): Promise<void> => {
  const userId = (req.query.userId as string) || "user-1";

  const enrollments = await db
    .select()
    .from(enrollmentsTable)
    .where(eq(enrollmentsTable.userId, userId));

  const enriched = await Promise.all(
    enrollments.map(async (enrollment) => {
      const [course] = await db.select().from(coursesTable).where(eq(coursesTable.id, enrollment.courseId));

      const completedLessons = await db
        .select()
        .from(progressTable)
        .where(and(eq(progressTable.userId, userId), eq(progressTable.completed, true)));

      const courseLessons = await db
        .select()
        .from(lessonsTable)
        .where(eq(lessonsTable.courseId, enrollment.courseId));

      const completedInCourse = completedLessons.filter((p) =>
        courseLessons.some((l) => l.id === p.lessonId)
      ).length;

      return {
        ...enrollment,
        enrolledAt: enrollment.enrolledAt.toISOString(),
        completedAt: enrollment.completedAt ? enrollment.completedAt.toISOString() : null,
        completedLessons: completedInCourse,
        totalLessons: course?.totalLessons ?? 0,
        course: course
          ? {
              ...course,
              createdAt: course.createdAt.toISOString(),
            }
          : undefined,
      };
    })
  );

  res.json(enriched);
});

router.post("/enrollments", async (req, res): Promise<void> => {
  const parsed = CreateEnrollmentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { courseId, userId } = parsed.data;

  const existing = await db
    .select()
    .from(enrollmentsTable)
    .where(and(eq(enrollmentsTable.userId, userId), eq(enrollmentsTable.courseId, courseId)));

  if (existing.length > 0) {
    res.status(400).json({ error: "Already enrolled in this course" });
    return;
  }

  const [course] = await db.select().from(coursesTable).where(eq(coursesTable.id, courseId));
  if (!course) {
    res.status(400).json({ error: "Course not found" });
    return;
  }

  const [enrollment] = await db.insert(enrollmentsTable).values({ userId, courseId }).returning();

  res.status(201).json({
    ...enrollment,
    enrolledAt: enrollment.enrolledAt.toISOString(),
    completedAt: null,
    completedLessons: 0,
    totalLessons: course.totalLessons,
    course: { ...course, createdAt: course.createdAt.toISOString() },
  });
});

export default router;
