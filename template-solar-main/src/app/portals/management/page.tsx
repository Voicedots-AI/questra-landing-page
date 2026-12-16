import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/portals/management",
  "Management Intelligence Portal | Questra",
  "Explore the Questra Management Intelligence Portal for connected academic responsibilities, examination workflows and authorized institutional access.",
)

export default function Page() {
  return <CapabilityPage path="/portals/management" />
}
