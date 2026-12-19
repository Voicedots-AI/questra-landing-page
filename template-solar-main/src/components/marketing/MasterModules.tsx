import Link from "next/link"
import { CapabilityExplorer } from "./CapabilityExplorer"
import { capabilityPages, featureModules, portalPages } from "./feature-master"
import styles from "./ContentPages.module.css"
import moduleStyles from "./MasterModules.module.css"

export default function MasterModules({
  ids,
  heading = "Explore every capability.",
  path,
}: {
  ids: readonly number[]
  heading?: string
  path?: string
}) {
  const modules = featureModules.filter((module) => ids.includes(module.id))
  return (
    <section className={styles.section} aria-labelledby="module-heading">
      <span className={styles.eyebrow}>Connected examination intelligence</span>
      <h2 id="module-heading">{heading}</h2>
      {capabilityPages.some((page) => page.path === path) ? (
        <CapabilityExplorer modules={modules} />
      ) : (
        <>
          <nav
            className={moduleStyles.index}
            aria-label="Capabilities on this page"
          >
            {modules.map((module) => (
              <a key={module.id} href={`#module-${module.id}`}>
                {String(module.id).padStart(2, "0")} · {module.title}
              </a>
            ))}
          </nav>
          <div className={`${styles.grid} ${moduleStyles.grid}`}>
            {modules.map((module) => {
              const portal = portalPages.find(
                (portal) => portal.id === module.id,
              )
              return (
                <article
                  id={`module-${module.id}`}
                  className={`${styles.card} ${moduleStyles.module}`}
                  key={module.id}
                >
                  <span className={styles.number}>
                    {String(module.id).padStart(2, "0")}
                  </span>
                  <h3>{module.title}</h3>
                  <ul className={moduleStyles.features}>
                    {module.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                  {portal && portal.path !== path && (
                    <Link className={styles.link} href={portal.path}>
                      Explore {portal.name} →
                    </Link>
                  )}
                </article>
              )
            })}
          </div>
        </>
      )}
    </section>
  )
}
