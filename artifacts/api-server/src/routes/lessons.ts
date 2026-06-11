import { Router, type IRouter } from "express";
import { db, lessonsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { GetLessonParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/lessons/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const parsed = GetLessonParams.safeParse({ id: raw });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid lesson id" });
    return;
  }

  const [lesson] = await db.select().from(lessonsTable).where(eq(lessonsTable.id, parsed.data.id));
  if (!lesson) {
    res.status(404).json({ error: "Lesson not found" });
    return;
  }

  res.json(lesson);
});

export default router;
