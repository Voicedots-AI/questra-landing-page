"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ComponentProps } from "react"
import { demoHref, type DemoInterest } from "@/lib/demo-interest"

export default function DemoLink({
  interest,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { interest?: DemoInterest }) {
  const pathname = usePathname()
  return <Link {...props} href={demoHref(pathname, interest)} />
}
