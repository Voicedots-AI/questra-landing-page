import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/portals/student",
  "Student Portal | Questra",
  "Explore the Questra Student Portal for connected academic responsibilities, examination workflows and authorized institutional access.",
)

export default function Page() {
  return <CapabilityPage path="/portals/student" />
}
