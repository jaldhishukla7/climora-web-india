import type { Metadata } from "next"
import { buildAbsoluteUrl, company } from "@/lib/site-config"

interface PageMetaInput {
  title: string
  description: string
  path: string
  /** Set false for pages that should not be indexed. */
  index?: boolean
  image?: string
}

/** Unique title, description, canonical URL and Open Graph tags for a page. */
export function pageMeta({ title, description, path, index = true, image }: PageMetaInput): Metadata {
  const url = buildAbsoluteUrl(path)
  const ogImage = image ?? company.ogImagePath
  // The root layout adds " | Climora Engimech LLP" to <title>; add it to social titles too.
  const fullTitle = `${title} | ${company.legalName}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: company.legalName,
      url,
      title: fullTitle,
      description,
      images: [{ url: ogImage, alt: company.legalName }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  }
}
