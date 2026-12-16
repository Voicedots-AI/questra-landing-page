import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/portals/evaluator",
  "Evaluator & External Examiner Portal | Questra",
  "Explore the Questra Evaluator & External Examiner Portal for connected academic responsibilities, examination workflows and authorized institutional access.",
)

export default function Page() {
  return <CapabilityPage path="/portals/evaluator" />
}
