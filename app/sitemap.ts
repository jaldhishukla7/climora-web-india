import type { MetadataRoute } from "next"
import { buildAbsoluteUrl } from "@/lib/site-config"
import { products } from "@/lib/products-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/products", priority: 0.9 },
    { path: "/products/clinox", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.2 },
  ]
  return [
    ...pages.map((p) => ({ url: buildAbsoluteUrl(p.path), lastModified, priority: p.priority })),
    ...products.map((p) => ({ url: buildAbsoluteUrl(`/products/${p.slug}`), lastModified, priority: 0.8 })),
  ]
}
