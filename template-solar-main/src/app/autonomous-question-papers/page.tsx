import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/autonomous-question-papers",
  "Autonomous Question Papers | Questra",
  "Explore all 14 Questra modules for academic onboarding, syllabus intelligence, question banks, blueprints, bulk generation, validation and approvals.",
)

export default function Page() {
  return <CapabilityPage path="/autonomous-question-papers" />
}
