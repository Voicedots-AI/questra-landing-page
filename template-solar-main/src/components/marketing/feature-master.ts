import modules from "./feature-master.json"

export const featureModules = modules
export const capabilityPages = [
  {
    path: "/autonomous-question-papers",
    name: "Autonomous Question Papers",
    description:
      "Connect academic master data, onboarding, syllabus intelligence, student subject allocation, question banks, blueprints, bulk generation, quality assurance and multi-level approvals.",
    ids: modules.filter((m) => m.id <= 14).map((m) => m.id),
  },
  {
    path: "/examination-security",
    name: "Examination Security",
    description:
      "SecureIQ connects the security command center, encrypted paper vault, confidential generation, role-based permissions, leakage-risk intelligence, dual authorization and time-locked release.",
    ids: modules.filter((m) => m.id >= 15 && m.id <= 21).map((m) => m.id),
  },
  {
    path: "/evaliq",
    name: "EvalIQ",
    description:
      "Connect examination configuration, ScriptIQ answer script management, evaluator allocation, session scheduling, on-screen evaluation, AI assistance, ModerationIQ and revaluation in one faculty-governed workflow.",
    ids: modules.filter((m) => m.id >= 22 && m.id <= 33).map((m) => m.id),
  },
  {
    path: "/academic-intelligence",
    name: "Academic Intelligence",
    description:
      "AcademicIQ connects evaluator productivity, student performance, OutcomeIQ attainment, BloomIQ learning analysis, question effectiveness, result processing and institutional examination analytics.",
    ids: modules.filter((m) => m.id >= 34 && m.id <= 40).map((m) => m.id),
  },
  {
    path: "/portals-integrations",
    name: "Portals & Integrations",
    description:
      "Seven role-based portals connect institutional teams and students, supported by reporting, intelligent notifications, enterprise integrations, data security and governance.",
    ids: modules.filter((m) => m.id >= 41).map((m) => m.id),
  },
] as const

export { portalPages } from "./portals"

export const existingPageModules: Record<string, number[]> = {
  "/academic-setup": [1, 2, 4],
  "/syllabus-intelligence": [3, 10],
  "/question-bank": [5, 7],
  "/ai-question-studio": [6],
  "/bulk-paper-generation": [11, 12],
  "/quality-validation": [13],
  "/approval-automation": [14, 20],
  "/security-governance": [15, 16, 17, 18, 19, 20, 21, 50],
  "/academic-analytics": [8, 9, 34, 35, 36, 37, 38, 39, 40],
  "/faculty-portal": [44],
}
