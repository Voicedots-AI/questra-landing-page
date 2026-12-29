"use client"

import Link from "next/link"
import { portalPages } from "./portals"
import contentStyles from "./ContentPages.module.css"
import { useEffect, useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import styles from "./MasterModules.module.css"

type Capability = { id: number; title: string; description?: string; features: readonly string[] }

export function CapabilityExplorer({
  modules,
}: {
  modules: readonly Capability[]
}) {
  const [selected, setSelected] = useState(modules[0]?.id)

  useEffect(() => {
    function showLinkedModule() {
      const capability = modules.find(
        ({ id }) => location.hash === `#module-${id}`,
      )
      if (!capability) return
      setSelected(capability.id)
      requestAnimationFrame(() => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          const banner = document.getElementById(
            `mobile-module-${capability.id}`,
          ) as HTMLDetailsElement | null
          if (banner) {
            banner.open = true
            banner.scrollIntoView()
          }
        } else {
          document.getElementById(`module-${capability.id}`)?.scrollIntoView()
        }
      })
    }

    showLinkedModule()
    window.addEventListener("hashchange", showLinkedModule)
    return () => window.removeEventListener("hashchange", showLinkedModule)
  }, [modules])

  return (
    <>
      <div className={styles.explorer}>
        <div
          className={styles.capabilityChoices}
          role="group"
          aria-label="Choose a capability"
        >
          {modules.map((capability, index) => (
            <button
              key={capability.id}
              type="button"
              aria-pressed={selected === capability.id}
              aria-controls={`module-${capability.id}`}
              onClick={() => setSelected(capability.id)}
            >
              <span className={styles.ordinal}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{capability.title}</span>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className={styles.detailPane}>
          {modules.map((capability) => (
            <article
              key={capability.id}
              id={`module-${capability.id}`}
              className={styles.module}
              hidden={capability.id !== selected}
            >
              <h3>{capability.title}</h3>
              <CapabilityDetails capability={capability} />
            </article>
          ))}
        </div>
      </div>
      <div className={styles.accordion}>
        {modules.map((capability, index) => (
          <details
            className={styles.module}
            key={capability.id}
            id={`mobile-module-${capability.id}`}
          >
            <summary>
              <span className={styles.ordinal}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <strong>{capability.title}</strong>
                <small>
                  {capability.features.length}{" "}
                  {capability.features.length === 1 ? "feature" : "features"}
                </small>
              </span>
              <ChevronDown size={19} aria-hidden="true" />
            </summary>
            <CapabilityDetails capability={capability} />
          </details>
        ))}
      </div>
    </>
  )
}

function CapabilityDetails({ capability }: { capability: Capability }) {
  const portal = portalPages.find(({ id }) => id === capability.id)
  return (
    <>
      {capability.description && <p className={contentStyles.intro}>{capability.description}</p>}
      <ul className={styles.features}>
        {capability.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      {portal && (
        <Link
          className={`${contentStyles.link} ${styles.portalLink}`}
          href={portal.path}
        >
          Explore {portal.name} <span aria-hidden="true">&rarr;</span>
        </Link>
      )}
    </>
  )
}
