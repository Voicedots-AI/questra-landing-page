import CapabilityPage from "@/components/marketing/CapabilityPage"
import { marketingMetadata } from "@/app/marketing-metadata"
export const metadata = marketingMetadata("/student-progression", "Student Progression Intelligence | Questra", "Track semester eligibility, promotion approvals, arrears, student academic history and progression from enrolment to pass-out.")
export default function Page() { return <CapabilityPage path="/student-progression" /> }
