import { pgTable, text, serial, integer, boolean, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const coursesTable = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  level: text("level").notNull(), // beginner, intermediate, advanced
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  totalLessons: integer("total_lessons").notNull().default(0),
  durationMinutes: integer("duration_minutes").notNull().default(0),
  isFree: boolean("is_free").notNull().default(false),
  instructor: text("instructor"),
  rating: real("rating"),
  studentsCount: integer("students_count").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertCourseSchema = createInsertSchema(coursesTable).omit({ id: true, createdAt: true });
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Course = typeof coursesTable.$inferSelect;
