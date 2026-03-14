import { Project, ProjectStatus, ProjectGenre, Manuscript, ManuscriptContentType, Analysis, AnalysisMode, AnalysisIntensity, AnalysisStatus } from "@workspace/api-client-react";

export const MOCK_PROJECTS: Project[] = [
  {
    id: "p-1",
    userId: "u-1",
    title: "The Silent Wife",
    genre: ProjectGenre.domestic_suspense,
    description: "A woman suspects her husband of murder, but she might be the one losing her mind.",
    status: ProjectStatus.in_progress,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    manuscriptCount: 2,
    analysisCount: 1
  },
  {
    id: "p-2",
    userId: "u-1",
    title: "Blood Ties",
    genre: ProjectGenre.crime_thriller,
    description: "Two brothers on opposite sides of the law.",
    status: ProjectStatus.draft,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    manuscriptCount: 0,
    analysisCount: 0
  }
];

export const MOCK_MANUSCRIPTS: Manuscript[] = [
  {
    id: "m-1",
    projectId: "p-1",
    title: "Draft 1 - Rough",
    contentType: ManuscriptContentType.full_manuscript,
    wordCount: 85400,
    version: 1,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
  {
    id: "m-2",
    projectId: "p-1",
    title: "Draft 2 - Post Edit",
    contentType: ManuscriptContentType.full_manuscript,
    wordCount: 82100,
    version: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const MOCK_ANALYSES: Analysis[] = [
  {
    id: "a-1",
    manuscriptId: "m-2",
    mode: AnalysisMode.full_forensic,
    intensity: AnalysisIntensity.annihilate,
    status: AnalysisStatus.complete,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date().toISOString(),
    scorecard: {
      overall: 62,
      characterPsychology: 55,
      structure: 68,
      marketability: 75,
      proseQuality: 45,
      tensionAndPacing: 60,
      originalityWithViability: 80,
      commercialPotentialTier: "strong_concept_weak_execution",
      confidenceLevel: 95,
      characterThreatScore: 40,
      characterMagnetismScore: 65
    },
    report: {
      verdict: "A brilliant premise suffocated by pedestrian prose and a protagonist who acts like a plot device rather than a human being.",
      whatThisBookIsTryingToBe: "A high-end domestic suspense similar to Gone Girl, exploring the rot beneath a perfect marriage.",
      whatsWorking: [
        "The midpoint twist is genuinely surprising and recontextualizes the first act.",
        "The husband's gaslighting behavior is rendered with chilling accuracy.",
        "The setting (an isolated glass house in upstate NY) acts as a perfect pressure cooker."
      ],
      deadOnArrival: [
        "The first 50 pages are pure exposition. The story doesn't actually start until Chapter 4.",
        "The detective character is a walking cliché who adds zero tension.",
        "The protagonist's internal monologue repeats the same three anxieties ad nauseam."
      ],
      marketRealityCheck: "Domestic suspense remains a hungry market, but readers expect elevated prose and complex psychology. Right now, this reads like a rough outline of a bestseller. It is not ready.",
      psychologicalDepthAudit: "Your protagonist is presented as complex but is actually under-imagined. She reacts to things, but her deep-seated damage (the childhood trauma hinted at in Chapter 2) never drives her actions in the present.",
      structuralAutopsy: "Structurally sound skeleton, but the pacing drag in Act 2 is fatal. You have four scenes in a row where characters discuss what happened rather than doing something about it.",
      pacingPathology: "Tension flatlines between chapters 12 and 18. This is merely withholding information, not generating suspense.",
      proseDiagnosis: "Inert. You are stating emotional beats instead of dramatizing them. Sentences like 'She felt terrified' kill the dread you're trying to build.",
      isWeirdInAGoodWay: "The decision to make the 'victim' highly unlikable is daring and works well. Lean into her ugliness.",
      publishabilityVerdict: "major_revision",
      rewriteOptions: {
        surgicalFix: "Cut chapters 1-3 entirely. Start with the bloody dress discovery.",
        seriousRebuild: "Rewrite the protagonist from the ground up. Make her active, not passive. Condense Act 2 by merging the detective and the sister characters.",
        radicalReinvention: "Change the POV entirely to the husband. The story might be infinitely more terrifying from the predator's perspective."
      },
      biggestIssues: [
        "Pacing drag in the first act.",
        "Telling instead of showing emotions.",
        "A passive protagonist."
      ],
      highestValueFixes: [
        "Start *in media res*.",
        "Do a 'ctrl+F' for 'felt', 'thought', 'realized' and rewrite every sentence.",
        "Give the protagonist a secret that makes her equally dangerous."
      ],
      whatToCut: ["The entire subplot with the neighbor.", "Chapters 1, 2, 3.", "Repetitive inner monologues."],
      whatToCompress: ["The police investigation.", "The backstory about their college years."],
      whatToDeepen: ["The psychological manipulation tactics used by the husband.", "The isolation of the setting."],
      whatToSharpen: ["The prose. Make it jagged, shorter sentences during high tension."],
      whatToStopDoing: ["Disguising exposition as dialogue.", "Ending chapters on fake cliffhangers (e.g., a hand on her shoulder that turns out to be her husband)."]
    }
  }
];
