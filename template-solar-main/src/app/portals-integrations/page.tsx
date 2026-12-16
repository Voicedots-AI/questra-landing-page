import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/portals-integrations",
  "Questra Portals & Integrations | Questra",
  "Explore seven role-based examination portals, reports, notifications, ERP and SIS integrations, data security and governance.",
)

export default function Page() {
  return <CapabilityPage path="/portals-integrations" />
}
