import Link from "next/link"
import ResourceLayout from "./ResourceLayout"
import MasterModules from "./MasterModules"
import { capabilityPages, portalPages } from "./feature-master"
import styles from "./ContentPages.module.css"

export default function CapabilityPage({ path }: { path: string }) {
  const capability = capabilityPages.find((page) => page.path === path)
  const portal = portalPages.find((page) => page.path === path)
  const title = capability?.name ?? portal?.name ?? "Questra"
  const description =
    capability?.description ??
    `Explore the ${title} and its connected responsibilities within Questra’s complete examination lifecycle.`
  const ids = capability?.ids ?? (portal ? [portal.id] : [])
  return (
    <ResourceLayout
      eyebrow={
        portal
          ? "Role-based Questra portal"
          : "Complete examination intelligence"
      }
      path={path}
      title={title}
      description={description}
      illustration={
        capability
          ? `/images/platform-illustrations/${path.slice(1)}.${["/examination-intelligence", "/student-progression"].includes(path) ? "png" : "webp"}`
          : undefined
      }
    >
      <MasterModules
        path={path}
        ids={ids}
        heading={
          portal
            ? `Your ${title} workspace.`
            : `${title}. Complete capabilities.`
        }
      />
      <section
        className={styles.section}
        aria-labelledby="connected-pages-heading"
      >
        <span className={styles.eyebrow}>One Questra</span>
        <h2 id="connected-pages-heading">Explore the connected ecosystem.</h2>
        <div className={styles.grid}>
          {capabilityPages
            .filter((page) => page.path !== path)
            .map((page) => (
              <article className={styles.card} key={page.path}>
                <h3>{page.name}</h3>
                <p>{page.description}</p>
                <Link className={styles.link} href={page.path}>
                  Explore capabilities →
                </Link>
              </article>
            ))}
        </div>
      </section>
    </ResourceLayout>
  )
}
