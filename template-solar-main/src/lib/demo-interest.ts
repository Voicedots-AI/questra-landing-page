export const demoInterests = {
  evaliq: "EvalIQ — Answer sheet evaluation",
  secureiq: "SecureIQ — Examination security",
  "question-papers": "Autonomous question papers",
  "academic-intelligence": "Academic intelligence",
  "portals-integrations": "Portals & integrations",
} as const

export type DemoInterest = keyof typeof demoInterests

export function parseDemoInterest(value: unknown): DemoInterest | undefined {
  return typeof value === "string" && Object.hasOwn(demoInterests, value)
    ? (value as DemoInterest)
    : undefined
}

const pageInterests: Record<string, DemoInterest> = {
  "/evaliq": "evaliq",
  "/faculty-portal": "evaliq",
  "/examination-security": "secureiq",
  "/security-governance": "secureiq",
  "/approval-automation": "secureiq",
  "/autonomous-question-papers": "question-papers",
  "/academic-setup": "question-papers",
  "/syllabus-intelligence": "question-papers",
  "/question-bank": "question-papers",
  "/ai-question-studio": "question-papers",
  "/bulk-paper-generation": "question-papers",
  "/quality-validation": "question-papers",
  "/academic-intelligence": "academic-intelligence",
  "/academic-analytics": "academic-intelligence",
  "/portals-integrations": "portals-integrations",
}

export function demoHref(path: string, interest?: DemoInterest) {
  const selected = interest ?? pageInterests[path] ??
    (path.startsWith("/portals/") ? "portals-integrations" : undefined)
  return selected ? `/book-demo?interest=${selected}` : "/book-demo"
}
