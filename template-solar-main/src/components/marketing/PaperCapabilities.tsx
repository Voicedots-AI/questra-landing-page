"use client"

import { useEffect, useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import styles from "./MasterModules.module.css"

type Capability = { id: number; title: string; features: readonly string[] }

export function PaperCapabilities({
  modules,
}: {
  modules: readonly Capability[]
}) {
  const [selected, setSelected] = useState(modules[0]?.id)

  useEffect(() => {
    function showLinkedModule() {
      const module = modules.find(({ id }) => location.hash === `#module-${id}`)
      if (!module) return
      setSelected(module.id)
      requestAnimationFrame(() => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          const banner = document.getElementById(
            `mobile-module-${module.id}`,
          ) as HTMLDetailsElement | null
          if (banner) {
            banner.open = true
            banner.scrollIntoView()
          }
        } else {
          document.getElementById(`module-${module.id}`)?.scrollIntoView()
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
          {modules.map((module, index) => (
            <button
              key={module.id}
              type="button"
              aria-pressed={selected === module.id}
              aria-controls={`module-${module.id}`}
              onClick={() => setSelected(module.id)}
            >
              <span className={styles.ordinal}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{module.title}</span>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className={styles.detailPane}>
          {modules.map((module) => (
            <article
              key={module.id}
              id={`module-${module.id}`}
              className={styles.module}
              hidden={module.id !== selected}
            >
              <h3>{module.title}</h3>
              <FeatureList features={module.features} />
            </article>
          ))}
        </div>
      </div>
      <div className={styles.accordion}>
        {modules.map((module, index) => (
          <details
            className={styles.module}
            key={module.id}
            id={`mobile-module-${module.id}`}
          >
            <summary>
              <span className={styles.ordinal}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <strong>{module.title}</strong>
                <small>
                  {module.features.length}{" "}
                  {module.features.length === 1 ? "feature" : "features"}
                </small>
              </span>
              <ChevronDown size={19} aria-hidden="true" />
            </summary>
            <FeatureList features={module.features} />
          </details>
        ))}
      </div>
    </>
  )
}

function FeatureList({ features }: { features: readonly string[] }) {
  return (
    <ul className={styles.features}>
      {features.map((feature, index) => (
        <li key={index}>{feature}</li>
      ))}
    </ul>
  )
}
