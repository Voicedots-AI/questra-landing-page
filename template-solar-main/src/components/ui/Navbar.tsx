"use client"

import DemoLink from "@/components/ui/DemoLink"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import menuStyles from "./Navbar.module.css"
import QuestraLogo from "../marketing/QuestraLogo"
import { AnimatedThemeToggler } from "./animated-theme-toggler"
import styles from "../marketing/PhaseZero.module.css"
import legacy from "../marketing/Marketing.module.css"

export const navGroups = [
  {
    name: "Platform",
    links: [
      [
        "Autonomous Question Papers",
        "/autonomous-question-papers",
        "From syllabus intelligence to approved question papers.",
      ],
      [
        "Examination Security",
        "/examination-security",
        "Governance, protection and secure examination release.",
      ],
      [
        "EvalIQ",
        "/evaliq",
        "Digital scripts, evaluation and faculty moderation.",
      ],
      [
        "Academic Intelligence",
        "/academic-intelligence",
        "Learning outcomes, attainment and institutional insights.",
      ],
      ["Examination Intelligence", "/examination-intelligence", "Institution-wide examination readiness and paper status."],
      ["Student Progression", "/student-progression", "Semester promotion and the journey to programme completion."],
      [
        "Portals & Integrations",
        "/portals-integrations",
        "Connected workspaces for every institutional role.",
      ],
    ],
  },
  {
    name: "Resources",
    links: [
      ["Product Screens", "/product-screens", "Explore the Questra interface."],
      ["FAQs", "/faq", "Answers to common questions."],
    ],
  },
  {
    name: "Company",
    links: [
      [
        "About Questra",
        "/about",
        "Meet the examination intelligence platform.",
      ],
      ["Contact", "/contact", "Get in touch with our team."],
    ],
  },
] as const

export function NavBar() {
  const [mobile, setMobile] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const root = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => {
    setActive(null)
    setMobile(false)
  }, [])
  useEffect(() => {
    function pointer(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) close()
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      if (mobile) toggle.current?.focus()
      else
        root.current
          ?.querySelector<HTMLButtonElement>(`button[data-menu="${active}"]`)
          ?.focus()
      close()
    }
    const breakpoint = window.matchMedia("(min-width: 1101px)")
    document.addEventListener("pointerdown", pointer)
    document.addEventListener("keydown", escape)
    breakpoint.addEventListener("change", close)
    return () => {
      document.removeEventListener("pointerdown", pointer)
      document.removeEventListener("keydown", escape)
      breakpoint.removeEventListener("change", close)
    }
  }, [active, mobile, close])
  function groupMenu(group: (typeof navGroups)[number]) {
    const id = group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    return (
      <div
        className={`${styles.navItem} ${group.name === "Platform" ? menuStyles.platformItem : ""}`}
        key={id}
      >
        <button
          type="button"
          data-menu={group.name}
          aria-expanded={active === group.name}
          aria-controls={`${id}-menu`}
          onClick={() => setActive(active === group.name ? null : group.name)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault()
              setActive(group.name)
              requestAnimationFrame(() =>
                root.current
                  ?.querySelector<HTMLAnchorElement>(`#${id}-menu a`)
                  ?.focus(),
              )
            }
          }}
        >
          {group.name}
          <ChevronDown size={12} />
        </button>
        {active === group.name && (
          <div
            id={`${id}-menu`}
            className={`${styles.dropdown} ${menuStyles.panel} ${group.name === "Platform" ? menuStyles.platformPanel : ""}`}
          >
            {group.name === "Platform" && (
              <div className={menuStyles.intro}>
                <span>THE QUESTRA PLATFORM</span>
                <h2>
                  One Questra.
                  <br />
                  Complete Examination Intelligence.
                </h2>
                <p>
                  Explore the connected examination lifecycle, from question
                  papers to academic insights.
                </p>
                <Link href="/how-it-works" onClick={close}>
                  See how it works →
                </Link>
              </div>
            )}
            <div className={menuStyles.linkGrid}>
              {group.links.map(([label, href, description]) => (
                <Link key={label} href={href} onClick={close}>
                  <strong>{label}</strong>
                  <span>{description}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }
  return (
    <>
      <a className={legacy.skipLink} href="#main-content">
        Skip to content
      </a>
      {(mobile || active) && (
        <div
          className={menuStyles.backdrop}
          aria-hidden="true"
          onClick={close}
        />
      )}
      <header
        ref={root}
        className={`${styles.header} ${menuStyles.header}`}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) close()
        }}
      >
        <div className={styles.headerInner}>
          <Link href="/" aria-label="Questra home" onClick={close}>
            <QuestraLogo width={165} />
          </Link>
          <nav className={styles.nav} aria-label="Main navigation">
            {groupMenu(navGroups[0])}
            <Link href="/how-it-works" onClick={close}>
              How It Works
            </Link>
            {navGroups.slice(1).map(groupMenu)}
          </nav>
          <div className={styles.headerActions}>
            <AnimatedThemeToggler className={styles.themeToggle} />
            <DemoLink

              onClick={close}
              className={`${styles.primaryButton} ${styles.navCta}`}
            >
              Request Demo
            </DemoLink>
          </div>
          <button
            ref={toggle}
            type="button"
            className={styles.menuToggle}
            aria-expanded={mobile}
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobile(!mobile)
              setActive(null)
            }}
          >
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {mobile && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className={styles.mobileNav}
          >
            <Link href="/how-it-works" onClick={close}>
              How It Works
            </Link>
            {navGroups.map((group) => (
              <div key={group.name}>
                <div className={styles.mobileGroup}>
                  <button
                    type="button"
                    aria-expanded={active === group.name}
                    aria-controls={`mobile-${group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    onClick={() =>
                      setActive(active === group.name ? null : group.name)
                    }
                  >
                    {group.name}
                    <ChevronDown size={15} />
                  </button>
                  {active === group.name && (
                    <div
                      id={`mobile-${group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    >
                      {group.links.map(([label, href]) => (
                        <Link key={label} href={href} onClick={close}>
                          {label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </nav>
        )}
      </header>
    </>
  )
}
