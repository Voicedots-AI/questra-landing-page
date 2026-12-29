import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/academic-intelligence",
  "AcademicIQ Student & Institutional Intelligence | Questra",
  "Explore evaluator performance, student scorecards, CO attainment, Bloom analytics, question effectiveness, question-wise and cumulative results, management scorecards and institutional academic performance.",
)

export default function Page() {
  return <CapabilityPage path="/academic-intelligence" />
}
