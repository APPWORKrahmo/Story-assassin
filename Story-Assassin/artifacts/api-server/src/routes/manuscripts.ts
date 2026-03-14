import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { manuscriptsTable, projectsTable } from "@workspace/db/schema";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";

const router: IRouter = Router();

router.get("/projects/:id/manuscripts", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const [project] = await db
      .select()
      .from(projectsTable)
      .where(
        and(
          eq(projectsTable.id, req.params.id),
          eq(projectsTable.userId, req.user.id)
        )
      );

    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    const manuscripts = await db
      .select()
      .from(manuscriptsTable)
      .where(eq(manuscriptsTable.projectId, req.params.id));

    res.json(manuscripts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/projects/:id/manuscripts", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const { title, contentType, content } = req.body;
  if (!title || !contentType || !content) {
    res.status(400).json({ error: "Title, contentType, and content are required" });
    return;
  }

  try {
    const [project] = await db
      .select()
      .from(projectsTable)
      .where(
        and(
          eq(projectsTable.id, req.params.id),
          eq(projectsTable.userId, req.user.id)
        )
      );

    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    const wordCount = content.split(/\s+/).filter(Boolean).length;

    const [manuscript] = await db
      .insert(manuscriptsTable)
      .values({
        id: randomUUID(),
        projectId: req.params.id,
        title,
        contentType,
        content,
        wordCount,
        version: 1,
      })
      .returning();

    res.status(201).json(manuscript);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/manuscripts/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const [manuscript] = await db
      .select()
      .from(manuscriptsTable)
      .where(eq(manuscriptsTable.id, req.params.id));

    if (!manuscript) {
      res.status(404).json({ error: "Manuscript not found" });
      return;
    }

    res.json(manuscript);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
