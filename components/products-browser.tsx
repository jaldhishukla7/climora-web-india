"use client"

import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { products, type ProductCategory } from "@/lib/products-data"
import { ProductCard } from "@/components/product-card"
import { Reveal } from "@/components/motion"

type Filter = "all" | ProductCategory

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "hvac", label: "HVAC" },
  { id: "biogas", label: "Biogas" },
]

function parseFilter(value: string | null): Filter {
  return value === "hvac" || value === "biogas" ? value : "all"
}

export function ProductsBrowser({ initial = "all" }: { initial?: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial)
  const shown = filter === "all" ? products : products.filter((p) => p.category === filter)

  function choose(next: Filter) {
    setFilter(next)
    const url = next === "all" ? "/products" : `/products?type=${next}`
    window.history.replaceState(null, "", url)
  }

  return (
    <div>
      <div role="group" aria-label="Filter products" className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = filter === t.id
          const count = t.id === "all" ? products.length : products.filter((p) => p.category === t.id).length
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => choose(t.id)}
              className={`min-h-10 rounded-xl border px-4 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "border-brand bg-brand text-white shadow-xs"
                  : "border-line bg-white text-ink hover:border-brand hover:text-brand dark:border-white/15 dark:bg-[#131933] dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
              }`}
            >
              {t.label} <span className={active ? "text-white/90" : "text-muted dark:text-slate-400"}>({count})</span>
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} products
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, idx) => (
          <Reveal key={p.slug} delay={(idx % 3) * 60}>
            <ProductCard product={p} headingLevel="h2" />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

/** Reads ?type=hvac|biogas from the URL. Must sit inside <Suspense>. */
export function ProductsBrowserFromUrl() {
  const params = useSearchParams()
  const initial = parseFilter(params.get("type"))
  return <ProductsBrowser key={initial} initial={initial} />
}

