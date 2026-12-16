import FeatureLanding from "@/components/marketing/FeatureLanding"
import { featureLandingContent } from "@/components/marketing/featureLandingContent"
import { marketingMetadata } from "../marketing-metadata"

const title = "BloomIQ, OutcomeIQ & AcademicIQ | Questra"
const description = "Connect BloomIQ cognitive learning, OutcomeIQ CO/PO attainment and AcademicIQ student performance, evaluator productivity, question effectiveness and results."

export const metadata = marketingMetadata(
  "/academic-analytics",
  title,
  description,
)

export default function AcademicAnalyticsPage() {
  return (
    <FeatureLanding
      content={featureLandingContent.analytics}
      path="/academic-analytics"
      metadataTitle={title}
      metadataDescription={description}
    />
  )
}
