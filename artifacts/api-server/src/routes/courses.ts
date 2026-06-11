import { Router, type IRouter } from "express";
import { db, coursesTable, lessonsTable, enrollmentsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import {
  ListCoursesQueryParams,
  GetCourseParams,
} from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.get("/courses", async (req, res): Promise<void> => {
  const parsed = ListCoursesQueryParams.safeParse(req.query);
  const filters = parsed.success ? parsed.data : {};

  const courses = await db.select().from(coursesTable).orderBy(coursesTable.studentsCount);

  let filtered = courses;
  if (filters.level) {
    filtered = filtered.filter((c) => c.level === filters.level);
  }
  if (filters.category) {
    filtered = filtered.filter((c) => c.category === filters.category);
  }

  res.json(filtered);
});

router.get("/courses/featured", async (_req, res): Promise<void> => {
  const courses = await db
    .select()
    .from(coursesTable)
    .orderBy(sql`${coursesTable.studentsCount} DESC`)
    .limit(6);
  res.json(courses);
});

router.get("/courses/stats", async (_req, res): Promise<void> => {
  const courseRes = await db.execute(sql`SELECT COUNT(*) as count FROM courses`);
  const lessonRes = await db.execute(sql`SELECT COUNT(*) as count FROM lessons`);
  const enrollRes = await db.execute(sql`SELECT COUNT(DISTINCT user_id) as count FROM enrollments`);
  const courseCount = courseRes.rows[0];
  const lessonCount = lessonRes.rows[0];
  const enrollCount = enrollRes.rows[0];

  res.json({
    totalStudents: Number((enrollCount as any).count) || 0,
    totalCourses: Number((courseCount as any).count) || 0,
    totalLessons: Number((lessonCount as any).count) || 0,
    languages: 1,
  });
});

router.get("/courses/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const parsed = GetCourseParams.safeParse({ id: raw });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid course id" });
    return;
  }

  const [course] = await db.select().from(coursesTable).where(eq(coursesTable.id, parsed.data.id));
  if (!course) {
    res.status(404).json({ error: "Course not found" });
    return;
  }

  const lessons = await db
    .select()
    .from(lessonsTable)
    .where(eq(lessonsTable.courseId, course.id))
    .orderBy(lessonsTable.order);

  res.json({ ...course, lessons });
});

export default router;
