import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"

export const metadata = marketingMetadata(
  "/examination-security",
  "SecureIQ Examination Security | Questra",
  "Explore confidential paper generation, encrypted vaults, access controls, anomaly intelligence, dual authorization and time-locked examination release.",
)

export default function Page() {
  return <CapabilityPage path="/examination-security" />
}
