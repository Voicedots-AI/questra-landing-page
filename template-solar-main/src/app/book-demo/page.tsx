import { demoInterests, parseDemoInterest } from "@/lib/demo-interest"
import DemoContact from "@/components/marketing/DemoContact"
import styles from "@/components/marketing/ContentPages.module.css"
import { marketingMetadata, pageStructuredData } from "../marketing-metadata"
const title = "Book a 30-Minute Live Demo | Questra"
const description =
  "Explore Questra’s examination workflow in a focused 30-minute walkthrough for your institution. Send your demo enquiry directly to our team."
export const metadata = marketingMetadata("/book-demo", title, description)
export default async function BookDemo({ searchParams }: {
  searchParams: Promise<{ interest?: string | string[] }>
}) {
  const interest = parseDemoInterest((await searchParams).interest)
  const initialFocus = interest ? demoInterests[interest] : ""
  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            pageStructuredData("/book-demo", title, description),
          ).replace(/</g, "\\u003c"),
        }}
      />
      <DemoContact key={initialFocus} standalone initialFocus={initialFocus} />
    </main>
  )
}
