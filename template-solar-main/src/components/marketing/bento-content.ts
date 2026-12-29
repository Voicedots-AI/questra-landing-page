export const cards = [
  [
    2,
    "QuestionIQ",
    "Turn your syllabus into quality questions with AI assistance and faculty control.",
  ],
  [
    1,
    "SyllabusIQ",
    "See what your syllabus covers. Spot gaps and build an exam-ready question bank.",
  ],
  [
    9,
    "BloomIQ",
    "Go beyond recall. See how students apply, analyse and create.",
  ],
  [
    1,
    "OutcomeIQ",
    "Turn assessment marks into clear evidence of learning outcome attainment.",
  ],
  [
    4,
    "PaperIQ",
    "Create exam-ready papers at scale, aligned with your approved patterns and blueprints.",
  ],
  [
    10,
    "SecureIQ",
    "Protect every paper with controlled access, secure approvals and time-locked release.",
  ],
  [
    2,
    "ScriptIQ",
    "Bring every answer script into one organized, searchable digital workspace.",
  ],
  [
    11,
    "EvalIQ",
    "Bring evaluation together: on-screen marking, faculty-reviewed AI assistance and clear progress tracking.",
  ],
  [
    5,
    "ModerationIQ",
    "Spot marking differences and guide every review toward a faculty-approved decision.",
  ],
  [
    0,
    "Examination Intelligence",
    "See examination readiness at a glance. Know what is ready, pending or awaiting approval.",
  ],
  [
    0,
    "Student Progression Intelligence",
    "Follow every student from semester promotion to programme completion, with clear status at every step.",
  ],
  [
    0,
    "AcademicIQ",
    "Turn results into direction. Reveal learning gaps, track attainment and focus academic support.",
  ],
] as const

export function capabilitySlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
}
export const cardDestinations: Record<string, string> = {
  QuestionIQ: "/autonomous-question-papers#module-5",
  SyllabusIQ: "/autonomous-question-papers#module-3",
  BloomIQ: "/academic-intelligence#module-37",
  OutcomeIQ: "/academic-intelligence#module-36",
  PaperIQ: "/autonomous-question-papers#module-12",
  SecureIQ: "/examination-security",
  ScriptIQ: "/evaliq#module-23",
  EvalIQ: "/evaliq",
  ModerationIQ: "/evaliq#module-32",
  AcademicIQ: "/academic-intelligence",
  "Examination Intelligence": "/examination-intelligence",
  "Student Progression Intelligence": "/student-progression",
}
export const retiredCapabilityDestinations: Record<string, string> = {
  "evaluation-operations": "/evaliq#module-55",
  "360-result-intelligence": "/academic-intelligence#module-57",
  "student-promotion-intelligence": "/student-progression#module-61",
  "student-lifecycle-intelligence": "/student-progression#module-62",
}
