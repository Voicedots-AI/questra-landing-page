import DemoLink from "@/components/ui/DemoLink"
import Link from "next/link"
import { ArrowRight, Check, Play } from "lucide-react"
import DashboardSlideshow from "../marketing/DashboardSlideshow"
import HeroHeadline from "./HeroHeadline"
import styles from "../marketing/PhaseZero.module.css"
export function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.heroShape} aria-hidden="true" />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>
            <span />
            THE AUTONOMOUS AI EXAMINATION OPERATING SYSTEM
          </span>
          <h1 id="hero-heading">
            One Questra.
            <br />
            <span className={styles.heroHighlight}>
              Complete Examination Intelligence.
            </span>
          </h1>
          <p className={styles.heroSubhead}>
            <span className={styles.srOnly}>
              From Syllabus to Autonomous Question Papers. From Secure
              Examinations to On-Screen and AI Answer Sheet Evaluations. From
              Evaluation Intelligence to Student Excellence.
            </span>
            <HeroHeadline />
          </p>
          <p className={styles.heroDescription}>
            Questra connects academic master data, syllabus intelligence,
            autonomous question paper generation, confidential examination
            workflows, digital answer scripts, on-screen evaluation, AI-assisted
            answer sheet evaluations and student performance intelligence within
            one integrated ecosystem.
          </p>
          <div className={styles.heroChecks}>
            <span>
              <Check />
              Curriculum-aware
            </span>
            <span>
              <Check />
              Faculty-controlled
            </span>
            <span>
              <Check />
              Institution-governed
            </span>
          </div>
          <div className={styles.heroActions}>
            <DemoLink className={styles.primaryButton}>
              <span className={styles.buttonCircle}>
                <ArrowRight size={17} />
              </span>
              Request a 30-Minute Live Demo
            </DemoLink>
            <Link className={styles.secondaryButton} href="/how-it-works">
              <Play size={15} />
              View How Questra Works
            </Link>
          </div>
        </div>
        <div id="product-screens" className={styles.heroVisual}>
          <DashboardSlideshow />
        </div>
      </div>
    </section>
  )
}
