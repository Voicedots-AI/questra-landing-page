import {
  BookOpen,
  BrainCircuit,
  FileText,
  WandSparkles,
  ScanLine,
  ScanText,
  PenLine,
  BadgeCheck,
  ShieldCheck,
  Users,
  ChartNoAxesCombined,
  GraduationCap,
  CalendarDays,
  LockKeyhole,
  ClipboardList,
} from "lucide-react"
import styles from "./WorkflowJourney.module.css"

const journey = [
  {
    title: "Academic onboarding",
    detail: "Connect academic master data, people and institutional rules.",
    icon: BookOpen,
    accent: BrainCircuit,
  },
  {
    title: "Syllabus & question bank",
    detail: "Structure syllabus topics and build reviewed academic questions.",
    icon: BookOpen,
    accent: FileText,
  },
  {
    title: "Blueprint",
    detail:
      "Define the paper pattern, marks, choices and academic distribution.",
    icon: ClipboardList,
    accent: BadgeCheck,
  },
  {
    title: "Bulk paper generation",
    detail:
      "Generate examination papers across subjects using approved blueprints.",
    icon: FileText,
    accent: WandSparkles,
  },
  {
    title: "Secure approval & release",
    detail:
      "Review, authorize and release papers through institutional controls.",
    icon: ShieldCheck,
    accent: LockKeyhole,
  },
  {
    title: "Answer script digitization",
    detail: "Upload, identify and verify student answer scripts.",
    icon: ScanLine,
    accent: ScanText,
  },
  {
    title: "Evaluator allocation",
    detail: "Assign eligible evaluators and organize evaluation schedules.",
    icon: Users,
    accent: CalendarDays,
  },
  {
    title: "On-screen and AI-assisted evaluation",
    detail: "Review scripts, annotate answers and verify AI-suggested marks.",
    icon: PenLine,
    accent: BadgeCheck,
  },
  {
    title: "Moderation",
    detail:
      "Review discrepancies and authorize marks with human oversight.",
    icon: ShieldCheck,
    accent: Users,
  },
  {
    title: "Results & academic intelligence",
    detail:
      "Consolidate approved results and connect performance to learning outcomes.",
    icon: ChartNoAxesCombined,
    accent: GraduationCap,
  },
]

export default function WorkflowJourney() {
  return (
    <div className={styles.journey}>
      <div className={styles.phase}>
        <span />
        Pre-exam
        <span />
      </div>
      <svg
        className={styles.ribbon}
        viewBox="0 0 1200 856"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className={styles.track}
          d="M 120 76 H 1080 C 1240 76 1240 552 1080 552 H 120"
        />
        <path
          className={styles.flow}
          d="M 120 76 H 1080 C 1240 76 1240 552 1080 552 H 120"
        />
      </svg>
      <ol className={styles.grid}>
        {journey.map(({ title, detail, icon: Icon, accent: Accent }, index) => (
          <li key={title} className={styles.step}>
            <article className={styles.stop}>
              <div className={styles.art} aria-hidden="true">
                <div className={styles.iconPanel}>
                  <Icon size={64} strokeWidth={1.25} />
                  <span className={styles.iconAccent}>
                    <Accent size={28} strokeWidth={1.5} />
                  </span>
                </div>
              </div>
              <div className={styles.copy}>
                <span className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <div className={styles.postPhase}>
        <span />
        Post-exam
        <span />
      </div>
    </div>
  )
}
