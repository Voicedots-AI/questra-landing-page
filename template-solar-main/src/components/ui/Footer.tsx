import DemoLink from "./DemoLink"
import Link from "next/link"
import QuestraLogo from "../marketing/QuestraLogo"
import styles from "../marketing/PhaseZero.module.css"
import { siteConfig } from "@/app/siteConfig"
const groups = [
  [
    "Question Papers",
    [
      ["All Paper Capabilities", "/autonomous-question-papers"],
      ["QuestionIQ", "/question-bank"],
      ["SyllabusIQ", "/syllabus-intelligence"],
      ["PaperIQ", "/bulk-paper-generation"],
    ],
  ],
  [
    "Examination Security",
    [
      ["SecureIQ", "/examination-security"],
      ["Approval Workflows", "/approval-automation"],
      ["Security & Governance", "/security-governance"],
    ],
  ],
  [
    "EvalIQ",
    [
      ["Evaluation Capabilities", "/evaliq"],
      ["ScriptIQ", "/evaliq#module-23"],
      ["On-Screen Evaluation", "/evaliq#module-27"],
      ["ModerationIQ", "/evaliq#module-32"],
    ],
  ],
  [
    "Academic Intelligence",
    [
      ["AcademicIQ", "/academic-intelligence"],
      ["OutcomeIQ", "/academic-intelligence#module-36"],
      ["BloomIQ", "/academic-intelligence#module-37"],
      ["Results", "/academic-intelligence#module-39"],
    ],
  ],
  [
    "Portals & Resources",
    [
      ["All 7 Portals", "/portals-integrations"],
      ["Faculty Portal", "/faculty-portal"],
      ["How It Works", "/how-it-works"],
      ["Product Screens", "/product-screens"],
      ["FAQs", "/faq"],
      ["About Questra", "/about"],
      ["Careers", "/careers"],
      ["Contact", "/contact"],
      ["Request Demo", "/book-demo"],
    ],
  ],
] as const
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrand}>
          <Link href="/" aria-label="Questra home">
            <QuestraLogo width={155} />
          </Link>
          <p>Questra.si — Intelligence Behind Every Question.</p>
          <small>A Product of Voicedots AI</small>
          <Link href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </Link>
          <address
            style={{
              whiteSpace: "pre-line",
              fontStyle: "normal",
              fontSize: "16px",
              lineHeight: 1.7,
              marginTop: "16px",
            }}
          >
            {siteConfig.address}
          </address>
        </div>
        {groups.map(([name, links]) => (
          <div className={styles.footerGroup} key={name}>
            <h2>{name}</h2>
            {links.map(([label, href]) => (
              href === "/book-demo" ? (
              <DemoLink key={label}>{label}</DemoLink>
              ) : (<Link key={label} href={href}>
                {label}
              </Link>)
            ))}
          </div>
        ))}
      </div>
      <div className={styles.footerBottom}>
        <span>© {new Date().getFullYear()} Questra. All rights reserved.</span>
        <a href="#main-content">Back to top ↑</a>
      </div>
    </footer>
  )
}
