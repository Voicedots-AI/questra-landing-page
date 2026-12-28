import DemoLink from "@/components/ui/DemoLink"
import Link from "next/link"
import Image from "next/image"
import styles from "./ContentPages.module.css"
export default function PageIntro({
  eyebrow,
  title,
  description,
  illustration,
}: {
  eyebrow: string
  title: string
  description: string
  illustration?: string
}) {
  return (
    <header
      className={`${styles.hero} ${illustration ? styles.illustratedHero : ""}`}
    >
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className={styles.actions}>
          <DemoLink className={styles.button}>
            Request a 30-Minute Live Demo ↗
          </DemoLink>
          <Link className={styles.link} href="/how-it-works">
            See how it works →
          </Link>
        </div>
      </div>
      {illustration && (
        <figure className={styles.heroIllustration}>
          <Image
            src={illustration}
            alt={`${title} workflow illustration`}
            width={1536}
            height={1024}
            sizes="(max-width: 950px) calc(100vw - 48px), (max-width: 1230px) 48vw, 600px"
            priority
          />
        </figure>
      )}
    </header>
  )
}
