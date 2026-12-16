import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/portals/hod",
  "HOD Portal | Questra",
  "Explore the Questra HOD Portal for connected academic responsibilities, examination workflows and authorized institutional access.",
)

export default function Page() {
  return <CapabilityPage path="/portals/hod" />
}
