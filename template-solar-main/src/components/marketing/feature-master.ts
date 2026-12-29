import modules from "./feature-master.json"

import recentModules from "./recent-feature-modules.json"

export const featureModules = [...modules, ...recentModules]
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
      "Connect examination configuration, ScriptIQ answer script management, evaluator allocation, session scheduling, on-screen evaluation, AI assistance, ModerationIQ and revaluation. Monitor examination cycles, evaluator productivity, pending scripts, reallocation and estimated completion in one faculty-governed workflow.",
    ids: featureModules.filter((m) => (m.id >= 22 && m.id <= 34) || (m.id >= 53 && m.id <= 56)).map((m) => m.id),
  },
  {
    path: "/academic-intelligence",
    name: "Academic Intelligence",
    description:
      "AcademicIQ connects evaluator productivity, student performance, OutcomeIQ attainment, BloomIQ learning analysis, question effectiveness, result processing and institutional examination analytics, question-wise results, cumulative comparisons and management scorecards.",
    ids: featureModules.filter((m) => (m.id >= 34 && m.id <= 40) || (m.id >= 57 && m.id <= 60)).map((m) => m.id),
  },
  {
    path: "/examination-intelligence",
    name: "Examination Intelligence",
    description: "Connect COE oversight with examination readiness, required and generated papers, approvals, secure release, evaluation progress and result-publication readiness.",
    ids: [51, 52],
  },
  {
    path: "/student-progression",
    name: "Student Progression Intelligence",
    description: "Follow semester eligibility, promotion approvals, arrears and academic history from enrolment to final clearance and programme completion, under institutional control.",
    ids: [61, 62],
  },
  {
    path: "/portals-integrations",
    name: "Portals & Integrations",
    description:
      "Seven role-based portals connect institutional teams and students, supported by reporting, intelligent notifications, enterprise integrations, data security and governance.",
    ids: modules.filter((m) => m.id >= 41 && m.id <= 50).map((m) => m.id),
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
