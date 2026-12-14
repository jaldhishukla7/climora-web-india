import Image from "next/image"
import { Suspense } from "react"
import { ArrowRight } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { CLINOX_HERO_IMAGE } from "@/lib/clinox-data"
import { ButtonLink, Container } from "@/components/ui"
import { ProductsBrowser, ProductsBrowserFromUrl } from "@/components/products-browser"
import { QuoteCta } from "@/components/quote-cta"

export const metadata = pageMeta({
  title: "Products: HVAC Units and Biogas Dryers",
  description:
    "All Climora products: air handling units, air washers, dehumidifiers, fresh air units, scrubbers, clean rooms, ventilation and biogas dryers. Price on request.",
  path: "/products",
})

export default function ProductsPage() {
  return (
    <>
      <section aria-labelledby="products-title" className="bg-white py-10 sm:py-14">
        <Container>
          <h1 id="products-title" className="text-3xl font-bold sm:text-4xl">
            Our products
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            HVAC units and biogas dryers, made in Ahmedabad. Every product is sized to your project.
          </p>
          <div className="mt-8">
            <Suspense fallback={<ProductsBrowser />}>
              <ProductsBrowserFromUrl />
            </Suspense>
          </div>
        </Container>
      </section>

      <section aria-labelledby="clinox-banner-title" className="bg-mint py-10 sm:py-14">
        <Container>
          <div className="grid overflow-hidden rounded-xl border border-line bg-white md:grid-cols-2">
            <div className="relative aspect-[16/10] md:aspect-auto md:min-h-72">
              <Image src={CLINOX_HERO_IMAGE} alt="ClinoX metal benches and planters in a public space" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h2 id="clinox-banner-title" className="text-2xl font-bold sm:text-3xl">
                Climora ClinoX urban furniture
              </h2>
              <p className="mt-3 text-muted">
                Benches, dustbins, bollards, shelters and more. Urban furniture manufacturer for projects across India.
              </p>
              <div className="mt-5">
                <ButtonLink href="/products/clinox">
                  See ClinoX range <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <QuoteCta />
    </>
  )
}
