import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/evaliq",
  "EvalIQ On-Screen & AI Answer Sheet Evaluations | Questra",
  "Explore script management, evaluator allocation, session scheduling, on-screen marking, human-reviewed AI evaluations, moderation and revaluation.",
)

export default function Page() {
  return <CapabilityPage path="/evaliq" />
}
