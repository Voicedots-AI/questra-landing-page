import {
  Building2,
  BookOpen,
  Sparkles,
  CalendarDays,
  Files,
  GitPullRequest,
  Route,
  LockKeyhole,
  ShieldCheck,
  ChartNoAxesCombined,
  Fingerprint,
  Upload,
  Users,
  Target,
  GraduationCap,
  CheckCircle2,
  LayoutDashboard,
} from "lucide-react"
import Link from "next/link"
import { cards, capabilitySlug, cardDestinations } from "./bento-content"
import styles from "./FeatureBento.module.css"

const icons = [
  Building2,
  BookOpen,
  Sparkles,
  CalendarDays,
  Files,
  GitPullRequest,
  Route,
  LockKeyhole,
  ShieldCheck,
  ChartNoAxesCombined,
  Fingerprint,
  Users,
  Target,
  GraduationCap,
  CheckCircle2,
  LayoutDashboard,
]
function Illustration({
  index,
  importing,
  title,
}: {
  index: number
  importing: boolean
  title: string
}) {
  const Icon = icons[index]
  return (
    <div className={styles.scene} aria-hidden="true">
      {title === "OutcomeIQ" ? (
        <div className={styles.outcomeScene}>
          <Target size={60} strokeWidth={1.4} />
          <div>{["CO 1", "CO 2", "CO 3"].map((label, i) => <span key={label}><small>{label}</small><i style={{width: `${85 - i * 17}%`}} /></span>)}</div>
        </div>
      ) : title === "Examination Intelligence" ? (
        <div className={styles.commandScene}>
          <LayoutDashboard size={25} />
          <div>{["Papers", "Evaluation", "Results"].map(label => <span key={label}><CheckCircle2 size={20}/><small>{label}</small><i/><i/></span>)}</div>
        </div>
      ) : title === "Student Progression Intelligence" ? (
        <div className={styles.progressionScene}>
          {[BookOpen, CheckCircle2, GraduationCap].map((Node,i) => <span key={i}><Node size={27}/><small>{["Enrol", "Progress", "Complete"][i]}</small></span>)}
        </div>
      ) : title === "AcademicIQ" ? (
        <div className={styles.analyticsScene}>
          <div className={styles.analyticsRing}><ChartNoAxesCombined size={28}/></div>
          <div>{["Results", "Attainment", "Learning gaps"].map((label,i) => <span key={label}><small>{label}</small><i style={{width:`${90-i*20}%`}}/></span>)}</div>
        </div>
      ) : index === 0 ? (
        <div className={styles.tree}>
          <span>
            <Building2 size={25} />
          </span>
          <div>
            <i />
            <i />
            <i />
          </div>
        </div>
      ) : index === 1 ? (
        <div className={styles.book}>
          <BookOpen size={95} strokeWidth={1} />
          <span>CO / PO · K1–K6</span>
        </div>
      ) : index === 2 ? (
        <div className={styles.sheet}>
          {importing ? (
            <Upload className={styles.spark} size={32} />
          ) : (
            <Sparkles className={styles.spark} size={32} />
          )}
          <i />
          <i />
          <i />
          <span>
            {importing ? "Scan · Index · Verify" : "AI + academic judgment"}
          </span>
        </div>
      ) : index === 3 ? (
        <div className={styles.calendar}>
          <CalendarDays size={78} strokeWidth={1} />
          <div>
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
      ) : index === 4 ? (
        <div className={styles.papers}>
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <Files size={23} />
              <i />
              <i />
              <i />
            </div>
          ))}
        </div>
      ) : [5, 6, 7].includes(index) ? (
        <div className={styles.flow}>
          {[Users, Icon, ShieldCheck].map((Node, i) => (
            <span key={i}>
              <Node size={23} />
              {i < 2 && <b>→</b>}
            </span>
          ))}
          <small>
            {index === 5
              ? "Submit · Review · Approve"
              : index === 6
                ? "Measure · Review · Refine"
                : "Consolidate · Approve · Release"}
          </small>
        </div>
      ) : index === 8 ? (
        <div className={styles.checks}>
          {["Mark deviations", "Missing marks", "AI confidence"].map((t) => (
            <span key={t}>
              <ShieldCheck size={18} />
              {t}
              <b>✓</b>
            </span>
          ))}
        </div>
      ) : index === 9 ? (
        <div className={styles.chart}>
          {[35, 62, 48, 84, 70, 100, 92].map((n, i) => (
            <i key={i} style={{ height: n, animationDelay: `${i * -0.4}s` }} />
          ))}
        </div>
      ) : index === 10 ? (
        <div className={styles.security}>
          <div />
          <Fingerprint size={80} strokeWidth={1} />
          <LockKeyhole size={22} />
        </div>
      ) : (
        <div className={styles.people}>
          {[Users, BookOpen, Building2].map((Node, i) => (
            <span key={i}>
              <Node size={30} />
              <small>{["Faculty", "Students", "Institution"][i]}</small>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
export default function FeatureBento() {
  return (
    <div className={styles.grid}>
      {cards.map(([index, title, description], position) => {
        const importing = title === "ScriptIQ"
        const Icon = importing ? Upload : icons[index]
        return (
          <article
            id={capabilitySlug(title)}
            key={title}
            className={styles.card}
            data-tone={position % 3}
          >
            <div className={styles.art}>
              <Illustration index={index} importing={importing} title={title} />
            </div>
            <div className={styles.copy}>
              <h3>
                <Icon className={styles.icon} size={20} aria-hidden="true" />
                <Link href={cardDestinations[title]}>
                  {title}
                </Link>
              </h3>
              <p>{description}</p>
              <Link
                className={styles.cta}
                href={cardDestinations[title]}
                aria-label={`Explore ${title} capabilities`}
              >
                Explore capabilities <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        )
      })}
    </div>
  )
}
