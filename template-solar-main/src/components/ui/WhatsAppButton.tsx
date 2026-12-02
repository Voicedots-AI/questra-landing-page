import { RiWhatsappFill } from "@remixicon/react"
import { siteConfig } from "@/app/siteConfig"
import styles from "./WhatsAppButton.module.css"

export default function WhatsAppButton() {
  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  const label = "Request a Questra demo on WhatsApp (opens in a new tab)"

  return (
    <a
      className={styles.button}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
    >
      <RiWhatsappFill size={30} aria-hidden="true" />
      <span>Request a demo</span>
    </a>
  )
}
