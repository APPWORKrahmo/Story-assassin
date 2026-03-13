import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { projectsTable, manuscriptsTable, analysesTable } from "@workspace/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

const router: IRouter = Router();

router.get("/projects", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const projects = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.userId, req.user.id))
      .orderBy(projectsTable.updatedAt);

    const projectsWithCounts = await Promise.all(
      projects.map(async (project) => {
        const manuscripts = await db
          .select()
          .from(manuscriptsTable)
          .where(eq(manuscriptsTable.projectId, project.id));

        const analyses = await Promise.all(
          manuscripts.map(async (m) => {
            const result = await db
              .select()
              .from(analysesTable)
              .where(eq(analysesTable.manuscriptId, m.id));
            return result.length;
          })
        );

        return {
          ...project,
          manuscriptCount: manuscripts.length,
          analysisCount: analyses.reduce((a, b) => a + b, 0),
        };
      })
    );

    res.json(projectsWithCounts.reverse());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/projects", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const { title, description, genre } = req.body;
  if (!title || !genre) {
    res.status(400).json({ error: "Title and genre are required" });
    return;
  }

  try {
    const [project] = await db
      .insert(projectsTable)
      .values({
        id: randomUUID(),
        userId: req.user.id,
        title,
        description: description || null,
        genre,
        status: "draft",
      })
      .returning();

    res.status(201).json({ ...project, manuscriptCount: 0, analysisCount: 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/projects/:id", async (req, res) => {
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
      .where(eq(manuscriptsTable.projectId, project.id));

    res.json({
      ...project,
      manuscripts,
      manuscriptCount: manuscripts.length,
      analysisCount: 0,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/projects/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const { title, description, genre, status } = req.body;

  try {
    const [project] = await db
      .update(projectsTable)
      .set({
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(genre && { genre }),
        ...(status && { status }),
      })
      .where(
        and(
          eq(projectsTable.id, req.params.id),
          eq(projectsTable.userId, req.user.id)
        )
      )
      .returning();

    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/projects/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    await db
      .delete(projectsTable)
      .where(
        and(
          eq(projectsTable.id, req.params.id),
          eq(projectsTable.userId, req.user.id)
        )
      );

    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
