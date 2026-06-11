import { Router, type IRouter } from "express";
import { db, progressTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { MarkProgressBody, GetLessonProgressParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/progress", async (req, res): Promise<void> => {
  const parsed = MarkProgressBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { userId, lessonId, completed } = parsed.data;

  const existing = await db
    .select()
    .from(progressTable)
    .where(and(eq(progressTable.userId, userId), eq(progressTable.lessonId, lessonId)));

  if (existing.length > 0) {
    const [updated] = await db
      .update(progressTable)
      .set({ completed, completedAt: completed ? new Date() : null })
      .where(and(eq(progressTable.userId, userId), eq(progressTable.lessonId, lessonId)))
      .returning();

    res.json({
      ...updated,
      completedAt: updated.completedAt ? updated.completedAt.toISOString() : null,
    });
    return;
  }

  const [progress] = await db
    .insert(progressTable)
    .values({ userId, lessonId, completed, completedAt: completed ? new Date() : null })
    .returning();

  res.json({
    ...progress,
    completedAt: progress.completedAt ? progress.completedAt.toISOString() : null,
  });
});

router.get("/progress/:lessonId", async (req, res): Promise<void> => {
  const userId = (req.query.userId as string) || "user-1";
  const raw = Array.isArray(req.params.lessonId) ? req.params.lessonId[0] : req.params.lessonId;
  const parsed = GetLessonProgressParams.safeParse({ lessonId: raw });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid lesson id" });
    return;
  }

  const [progress] = await db
    .select()
    .from(progressTable)
    .where(and(eq(progressTable.userId, userId), eq(progressTable.lessonId, parsed.data.lessonId)));

  if (!progress) {
    res.json({ id: 0, userId, lessonId: parsed.data.lessonId, completed: false, completedAt: null });
    return;
  }

  res.json({
    ...progress,
    completedAt: progress.completedAt ? progress.completedAt.toISOString() : null,
  });
});

export default router;
