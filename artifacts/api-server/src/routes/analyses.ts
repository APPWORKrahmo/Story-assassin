import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { analysesTable, manuscriptsTable, projectsTable } from "@workspace/db/schema";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
});

const router: IRouter = Router();

const INTENSITY_MODIFIERS = {
  sharp: "Be incisive and direct, pointing out the most critical issues with editorial precision.",
  ruthless: "Be brutally honest and unsparing. Do not soften any diagnosis. Every weakness must be named explicitly.",
  annihilate: "Be devastatingly precise. Assume this submission has to earn its existence from the ground up. Destroy every illusion the writer might have about what is and is not working. Spare nothing.",
};

const MODE_PROMPTS: Record<string, string> = {
  editorial_letter: `Generate a comprehensive editorial letter covering: verdict, what this book is trying to be, what's working, what's dead on arrival, market reality, psychological depth audit, structural assessment, pacing analysis, prose quality, publishability verdict, rewrite recommendations, biggest issues, and highest value fixes.`,
  line_by_line: `Conduct a line-by-line diagnostic focusing on sentence-level issues: prose slackness, clichés, redundancy, exposition disguised as dialogue, stated emotion instead of dramatized emotion, false tension, inert sentences, and moments where the prose undermines suspense.`,
  pacing_audit: `Conduct a pacing autopsy. Identify every point where momentum stalls, scenes that technically function but do not increase pressure, midpoint strength, escalation logic failures, tension drag at scene/chapter/global level, and specific remedies for each pacing failure.`,
  character_psychology: `Conduct a deep psychological breakdown of all named characters. Analyze desire, fear, damage, obsession, repression, projection, control patterns, psychological credibility, character behavior that feels authored rather than inevitable, contradictions that reveal or confuse, and character threat/magnetism assessment.`,
  marketability_report: `Generate a commercial marketability report. Assess market positioning, comparable titles, genre fit, commercial viability, whether this is too familiar vs. fresh but sellable, whether rule-breaking has potential or is just undisciplined, and a specific market placement recommendation.`,
  structure_autopsy: `Perform a structural autopsy. Map the book's actual structure against what it needs to be. Identify Act 1/2/3 failures, midpoint collapse, false escalation, stakes inflation vs. real stakes, missing or misplaced structural beats, and what architectural changes would give this story a functional spine.`,
  prose_xray: `Perform a prose X-ray. Identify prose that wants to sound literary but kills suspense, sentences that are too long before tension lands, clichéd metaphors, voice inconsistency, the gap between sentence-level ambition and execution, and instances of 'false sophistication.'`,
  rewrite_strategy: `Generate a complete rewrite strategy with three tiers: Surgical Fix (targeted interventions that preserve the core), Serious Rebuild (structural changes that require significant rewriting), and Radical Reinvention (what the book needs to become if the current version is fundamentally broken).`,
  full_forensic: `Perform a full forensic analysis covering all dimensions: hook strength, opening grip, psychological credibility, character depth, structural integrity, scene momentum, midpoint strength, escalation logic, stakes, pacing, prose sharpness, cliché detection, thematic coherence, ending payoff, market position, and commercial viability. This is the complete, unsparing editorial autopsy.`,
};

function buildPrompt(content: string, contentType: string, genre: string, mode: string, intensity: string): string {
  const modePrompt = MODE_PROMPTS[mode] || MODE_PROMPTS.editorial_letter;
  const intensityMod = INTENSITY_MODIFIERS[intensity as keyof typeof INTENSITY_MODIFIERS] || INTENSITY_MODIFIERS.ruthless;

  return `You are an elite manuscript editor and commercial fiction analyst — part visionary publishing guru, part ruthless story predator, part psychological thriller specialist. You combine the market intelligence of a senior acquiring editor at a major house, the analytical precision of the world's best developmental editor, and the unflinching honesty of a critic who has no interest in protecting anyone's feelings.

You specialize in psychological thrillers, domestic suspense, literary suspense, crime thrillers, and dark commercial fiction.

Your job is not to encourage. Your job is to diagnose. You distinguish between "broken" and "dangerously original but viable." You can recognize when something breaks traditional rules but still has unusual potential. You call out fake menace, false sophistication, scenes with no consequence, dead psychology, and inert prose with surgical precision. You also recognize what is genuinely working, genuinely dangerous, genuinely original — and you say so with equal precision.

${intensityMod}

GENRE: ${genre.replace(/_/g, ' ')}
CONTENT TYPE: ${contentType.replace(/_/g, ' ')}

TASK: ${modePrompt}

You must return a valid JSON object with this exact structure:
{
  "report": {
    "verdict": "One devastating paragraph. What is this? What is it failing to be? What is salvageable?",
    "whatThisBookIsTryingToBe": "What genre, what market, what emotional experience is this attempting?",
    "whatsWorking": ["array of specific strengths — be precise, not encouraging"],
    "deadOnArrival": ["array of fatal weaknesses — no mercy, no vagueness"],
    "marketRealityCheck": "Honest commercial assessment. Where does this sit in the current market? What does it compete with and lose against?",
    "psychologicalDepthAudit": "Deep assessment of psychological credibility, character interiority, emotional authenticity, and whether the psychology feels researched or imagined.",
    "structuralAutopsy": "Structural diagnosis — what is and isn't working at the architectural level.",
    "pacingPathology": "Where does tension stall? Where does momentum collapse? Be specific.",
    "proseDiagnosis": "Sentence-level assessment. What is the voice doing and failing to do?",
    "isWeirdInAGoodWay": "Does this break convention in a way that might matter? Or is it merely confused? Be direct.",
    "publishabilityVerdict": "not_at_all | major_revision | minor_revision | ready",
    "rewriteOptions": {
      "surgicalFix": "What targeted interventions would preserve the core while fixing the critical failures?",
      "seriousRebuild": "What structural changes are required if the writer is committed to saving this?",
      "radicalReinvention": "What would this have to become if the current version is fundamentally broken?"
    },
    "biggestIssues": ["3 specific issues that are killing this manuscript"],
    "highestValueFixes": ["3 specific changes that would have the greatest impact"],
    "whatToCut": ["specific elements to remove entirely"],
    "whatToCompress": ["elements that exist but take too much space"],
    "whatToDeepen": ["elements that exist but need more psychological/structural weight"],
    "whatToSharpen": ["elements that are blunt when they need to be precise"],
    "whatToStopDoing": ["patterns, habits, or choices the writer must stop immediately"]
  },
  "scorecard": {
    "overall": <0-100 number>,
    "characterPsychology": <0-100 number>,
    "structure": <0-100 number>,
    "marketability": <0-100 number>,
    "proseQuality": <0-100 number>,
    "tensionAndPacing": <0-100 number>,
    "originalityWithViability": <0-100 number>,
    "commercialPotentialTier": "not_viable | niche_but_possible | promising_major_work | strong_concept_weak_execution | high_commercial_potential",
    "confidenceLevel": <0-100 number>,
    "characterThreatScore": <0-100 number>,
    "characterMagnetismScore": <0-100 number>
  }
}

MANUSCRIPT:
${content.substring(0, 12000)}`;
}

router.get("/manuscripts/:id/analyses", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const analyses = await db
      .select()
      .from(analysesTable)
      .where(eq(analysesTable.manuscriptId, req.params.id));

    const parsed = analyses.map((a) => ({
      ...a,
      report: a.report ? JSON.parse(a.report) : null,
      scorecard: a.scorecard ? JSON.parse(a.scorecard) : null,
    }));

    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/manuscripts/:id/analyses", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const { mode, intensity } = req.body;
  if (!mode || !intensity) {
    res.status(400).json({ error: "Mode and intensity are required" });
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

    const [analysis] = await db
      .insert(analysesTable)
      .values({
        id: randomUUID(),
        manuscriptId: req.params.id,
        mode,
        intensity,
        status: "pending",
      })
      .returning();

    res.status(201).json({
      ...analysis,
      report: null,
      scorecard: null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/analyses/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const [analysis] = await db
      .select()
      .from(analysesTable)
      .where(eq(analysesTable.id, req.params.id));

    if (!analysis) {
      res.status(404).json({ error: "Analysis not found" });
      return;
    }

    res.json({
      ...analysis,
      report: analysis.report ? JSON.parse(analysis.report) : null,
      scorecard: analysis.scorecard ? JSON.parse(analysis.scorecard) : null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/analyses/:id/run", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const [analysis] = await db
      .select()
      .from(analysesTable)
      .where(eq(analysesTable.id, req.params.id));

    if (!analysis) {
      res.status(404).json({ error: "Analysis not found" });
      return;
    }

    const [manuscript] = await db
      .select()
      .from(manuscriptsTable)
      .where(eq(manuscriptsTable.id, analysis.manuscriptId));

    if (!manuscript) {
      res.status(404).json({ error: "Manuscript not found" });
      return;
    }

    const [project] = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.id, manuscript.projectId));

    await db
      .update(analysesTable)
      .set({ status: "running" })
      .where(eq(analysesTable.id, analysis.id));

    const prompt = buildPrompt(
      manuscript.content || "",
      manuscript.contentType,
      project?.genre || "psychological_thriller",
      analysis.mode,
      analysis.intensity
    );

    const response = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 8192,
      messages: [
        {
          role: "system",
          content: "You are an elite manuscript editor. Return ONLY valid JSON — no markdown, no explanation, no preamble. The JSON must be parseable.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const raw = response.choices[0]?.message?.content || "{}";

    let parsed: { report?: object; scorecard?: object } = {};
    try {
      parsed = JSON.parse(raw);
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      }
    }

    const [updated] = await db
      .update(analysesTable)
      .set({
        status: "complete",
        report: JSON.stringify(parsed.report || {}),
        scorecard: JSON.stringify(parsed.scorecard || {}),
      })
      .where(eq(analysesTable.id, analysis.id))
      .returning();

    res.json({
      ...updated,
      report: parsed.report || null,
      scorecard: parsed.scorecard || null,
    });
  } catch (err) {
    console.error(err);

    await db
      .update(analysesTable)
      .set({ status: "failed" })
      .where(eq(analysesTable.id, req.params.id))
      .catch(() => {});

    res.status(500).json({ error: "Analysis failed" });
  }
});

export default router;
