import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/portals/controller-of-examinations",
  "Controller of Examinations Portal | Questra",
  "Explore the Questra Controller of Examinations Portal for connected academic responsibilities, examination workflows and authorized institutional access.",
)

export default function Page() {
  return <CapabilityPage path="/portals/controller-of-examinations" />
}
