import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, ChevronRight, FileText } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { categoryLabels, getProduct, getRelated, products, specValue } from "@/lib/products-data"
import { buildAbsoluteUrl, company, quoteLink, whatsappLink } from "@/lib/site-config"
import { ButtonLink, Container, WhatsAppIcon } from "@/components/ui"
import { ProductCard } from "@/components/product-card"
import { QuoteCta } from "@/components/quote-cta"

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

type Params = Promise<{ slug: string }>

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  const where = product.category === "biogas" ? "India" : "Ahmedabad, Gujarat"
  return pageMeta({
    title: `${product.name} – Manufacturer in ${where}`,
    description: `${product.summary} ${product.name} from Climora Engimech LLP, Ahmedabad. Specifications, uses and price on request.`,
    path: `/products/${product.slug}`,
    image: product.image,
  })
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = getRelated(product.slug)
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.whatIsIt,
    image: buildAbsoluteUrl(product.image),
    url: buildAbsoluteUrl(`/products/${product.slug}`),
    brand: { "@type": "Brand", name: "Climora" },
    manufacturer: { "@type": "Organization", name: company.legalName },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="border-b border-line bg-white">
        <Container>
          <ol className="flex flex-wrap items-center gap-1 py-3 text-sm text-muted">
            <li className="flex items-center gap-1">
              <Link href="/" className="hover:text-brand hover:underline">
                Home
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </li>
            <li className="flex items-center gap-1">
              <Link href="/products" className="hover:text-brand hover:underline">
                Products
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </li>
            <li aria-current="page" className="font-medium text-ink">
              {product.shortName}
            </li>
          </ol>
        </Container>
      </nav>

      {/* Top: image, name, summary, actions */}
      <section aria-labelledby="product-title" className="bg-mint">
        <Container className="grid items-center gap-8 py-8 sm:py-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">{categoryLabels[product.category]}</p>
            <h1 id="product-title" className="mt-1 text-3xl font-bold sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg">{product.summary}</p>
            <p className="mt-2 font-medium text-navy">Price on request</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteLink(product.slug)}>
                <FileText className="h-5 w-5" aria-hidden="true" />
                Get Quote
              </ButtonLink>
              <ButtonLink href={whatsappLink(product.name)} variant="whatsapp">
                <WhatsAppIcon />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* What is it + features */}
      <section aria-labelledby="what-title" className="bg-white py-10 sm:py-14">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="what-title" className="text-2xl font-bold">
              What is it?
            </h2>
            <p className="mt-3">{product.whatIsIt}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Key features</h2>
            <ul className="mt-3 space-y-2.5">
              {product.features.slice(0, 6).map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Specifications */}
      <section aria-labelledby="spec-title" className="bg-mint py-10 sm:py-14">
        <Container>
          <h2 id="spec-title" className="text-2xl font-bold">
            Specifications
          </h2>
          <p className="mt-2 text-muted">Final values depend on your project. Airflow is shown in m³/h with CFM in brackets.</p>
          <div
            className="mt-5 overflow-x-auto rounded-xl border border-line bg-white"
            role="region"
            aria-labelledby="spec-title"
            tabIndex={0}
          >
            <table className="w-full min-w-[300px] text-left">
              <caption className="sr-only">{product.name} specifications</caption>
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Item
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.specs.map((s) => (
                  <tr key={s.label} className="border-t border-line even:bg-gray-50">
                    <th scope="row" className="w-2/5 px-4 py-3 font-medium text-ink">
                      {s.label}
                    </th>
                    <td className="px-4 py-3">{specValue(s)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Uses */}
      <section aria-labelledby="uses-title" className="bg-white py-10 sm:py-14">
        <Container>
          <h2 id="uses-title" className="text-2xl font-bold">
            Where it is used
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {product.uses.map((u) => (
              <li key={u} className="flex items-center gap-2.5 rounded-lg border border-line px-4 py-3">
                <Check className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                {u}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <ButtonLink href={quoteLink(product.slug)}>Get a quote for this product</ButtonLink>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="bg-mint py-10 sm:py-14">
        <Container>
          <h2 id="related-title" className="text-2xl font-bold">
            Related products
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Container>
      </section>

      <QuoteCta title={`Need a quote for ${product.shortName}?`} productName={product.name} productSlug={product.slug} />
    </>
  )
}
