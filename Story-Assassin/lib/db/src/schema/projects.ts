import { pgTable, text, timestamp, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./auth";

export const projectsTable = pgTable("projects", {
  id: varchar("id").primaryKey().default("gen_random_uuid()"),
  userId: varchar("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 500 }).notNull(),
  description: text("description"),
  genre: varchar("genre", { length: 100 }).notNull().default("psychological_thriller"),
  status: varchar("status", { length: 50 }).notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const manuscriptsTable = pgTable("manuscripts", {
  id: varchar("id").primaryKey().default("gen_random_uuid()"),
  projectId: varchar("project_id").notNull().references(() => projectsTable.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 500 }).notNull(),
  contentType: varchar("content_type", { length: 100 }).notNull().default("chapter"),
  content: text("content"),
  wordCount: integer("word_count").default(0),
  version: integer("version").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const analysesTable = pgTable("analyses", {
  id: varchar("id").primaryKey().default("gen_random_uuid()"),
  manuscriptId: varchar("manuscript_id").notNull().references(() => manuscriptsTable.id, { onDelete: "cascade" }),
  mode: varchar("mode", { length: 100 }).notNull().default("editorial_letter"),
  intensity: varchar("intensity", { length: 50 }).notNull().default("ruthless"),
  language: varchar("language", { length: 20 }).notNull().default("en"),
  status: varchar("status", { length: 50 }).notNull().default("pending"),
  report: text("report"),
  scorecard: text("scorecard"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertProjectSchema = createInsertSchema(projectsTable).omit({ id: true, createdAt: true, updatedAt: true });
export const insertManuscriptSchema = createInsertSchema(manuscriptsTable).omit({ id: true, createdAt: true, updatedAt: true });
export const insertAnalysisSchema = createInsertSchema(analysesTable).omit({ id: true, createdAt: true, updatedAt: true });

export type Project = typeof projectsTable.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Manuscript = typeof manuscriptsTable.$inferSelect;
export type InsertManuscript = z.infer<typeof insertManuscriptSchema>;
export type Analysis = typeof analysesTable.$inferSelect;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;
