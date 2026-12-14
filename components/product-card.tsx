import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Gauge } from "lucide-react"
import { specValue, type Product } from "@/lib/products-data"

const categoryLabel: Record<Product["category"], string> = {
  hvac: "HVAC System",
  biogas: "Biogas Dryer",
}

export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel
  const primarySpec = product.specs[0]
  const topUses = product.uses.slice(0, 2)

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg dark:border-white/10 dark:bg-[#131933] dark:hover:border-emerald-400/40">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface dark:bg-[#0e1429]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-2.5 top-2.5 rounded-lg bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-navy shadow-xs backdrop-blur-sm dark:bg-[#0e1429]/90 dark:text-slate-100">
          {categoryLabel[product.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-3.5">
        <Heading className="text-base font-bold text-navy transition-colors group-hover:text-brand dark:text-slate-100 dark:group-hover:text-emerald-300">
          {product.name}
        </Heading>
        <p className="mt-1 text-sm leading-relaxed text-muted dark:text-slate-300">{product.summary}</p>

        {primarySpec ? (
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-white/5">
            <Gauge className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand dark:text-emerald-400" aria-hidden="true" />
            <div>
              <span className="font-semibold text-navy dark:text-slate-100">{primarySpec.label}: </span>
              <span className="text-muted dark:text-slate-300">{specValue(primarySpec)}</span>
            </div>
          </div>
        ) : null}

        {topUses.length > 0 ? (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {topUses.map((use) => (
              <span
                key={use}
                className="rounded-md border border-emerald-900/10 bg-surface px-2 py-0.5 text-[11px] font-medium text-brand dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300"
              >
                {use}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto pt-3.5">
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/10">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0 dark:text-emerald-400"
            >
              <span>View specs &amp; quote</span>
              <span className="sr-only">: {product.name}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <span className="text-xs font-medium text-muted dark:text-slate-400">Price on request</span>
          </div>
        </div>
      </div>
    </article>
  )
}
