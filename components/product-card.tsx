import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Product } from "@/lib/products-data"

export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] bg-mint">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-lg font-semibold">{product.name}</Heading>
        <p className="mt-1.5 flex-1 text-muted">{product.summary}</p>
        <Link
          href={`/products/${product.slug}`}
          className="mt-4 inline-flex min-h-12 items-center gap-1.5 font-semibold text-brand after:absolute after:inset-0 hover:underline"
        >
          View details
          <span className="sr-only">: {product.name}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
