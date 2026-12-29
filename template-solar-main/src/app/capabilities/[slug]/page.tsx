import { notFound, permanentRedirect } from "next/navigation"
import { cards, capabilitySlug, cardDestinations, retiredCapabilityDestinations } from "@/components/marketing/bento-content"
export const dynamicParams = false
export function generateStaticParams() {
  return [...new Set([...cards.map(([, title]) => capabilitySlug(title)), ...Object.keys(retiredCapabilityDestinations)])].map(slug => ({ slug }))
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const card = cards.find(([, title]) => capabilitySlug(title) === slug)
  const destination = card ? cardDestinations[card[1]] : retiredCapabilityDestinations[slug]
  if (!destination) notFound()
  permanentRedirect(destination)
}
