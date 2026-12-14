import Image from "next/image"
import { Suspense } from "react"
import { ArrowRight } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { CLINOX_HERO_IMAGE } from "@/lib/clinox-data"
import { ButtonLink, Container } from "@/components/ui"
import { ProductsBrowser, ProductsBrowserFromUrl } from "@/components/products-browser"
import { QuoteCta } from "@/components/quote-cta"
import { Reveal } from "@/components/motion"

export const metadata = pageMeta({
  title: "Products: HVAC Units and Biogas Dryers",
  description:
    "All Climora products: air handling units, air washers, dehumidifiers, fresh air units, scrubbers, clean rooms, ventilation and biogas dryers. Price on request.",
  path: "/products",
})

export default function ProductsPage() {
  return (
    <>
      <section aria-labelledby="products-title" className="bg-white py-12 dark:bg-[#0b1021] sm:py-14">
        <Container>
          <div className="animate-fade-up">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
              Equipment Catalogue
            </span>
            <h1 id="products-title" className="mt-3 text-2xl font-bold dark:text-white sm:text-3xl">
              Our products
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted dark:text-slate-300 sm:text-base">
              HVAC units and biogas dryers, made in Ahmedabad. Every product is sized to your project.
            </p>
          </div>
          <div className="mt-7">
            <Suspense fallback={<ProductsBrowser />}>
              <ProductsBrowserFromUrl />
            </Suspense>
          </div>
        </Container>
      </section>

      <section aria-labelledby="clinox-banner-title" className="bg-surface py-12 dark:bg-[#0e1924] sm:py-14">
        <Container>
          <Reveal>
            <div className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-sm dark:border-white/10 dark:bg-[#131933] md:grid-cols-2">
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-72">
                <Image
                  src={CLINOX_HERO_IMAGE}
                  alt="ClinoX metal benches and planters in a public space"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <span className="inline-flex w-fit rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                  Urban Furniture
                </span>
                <h2 id="clinox-banner-title" className="mt-3 text-xl font-bold text-navy dark:text-white sm:text-2xl">
                  Climora ClinoX urban furniture
                </h2>
                <p className="mt-2 text-sm text-muted dark:text-slate-300 sm:text-base">
                  Benches, dustbins, bollards, shelters and more. Urban furniture manufacturer for projects across India.
                </p>
                <div className="mt-5">
                  <ButtonLink href="/products/clinox">
                    See ClinoX range <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <QuoteCta />
    </>
  )
}

