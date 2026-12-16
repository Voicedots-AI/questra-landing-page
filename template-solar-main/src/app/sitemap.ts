import type { MetadataRoute } from "next"
import { siteConfig } from "./siteConfig"
import {
  capabilityPages,
  portalPages,
} from "@/components/marketing/feature-master"
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Array.from(
      new Set([
        ...capabilityPages.map((page) => page.path),
        ...portalPages.map((page) => page.path),
        "/",
        "/how-it-works",
        "/academic-setup",
        "/quality-validation",
        "/faculty-portal",
        "/contact",
        "/faq",
        "/product-screens",
        "/about",
        "/approval-automation",
        "/syllabus-intelligence",
        "/ai-question-studio",
        "/question-bank",
        "/bulk-paper-generation",
        "/academic-analytics",
        "/security-governance",
        "/solutions",
        "/book-demo",
      ]),
    ).map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
  ]
}
