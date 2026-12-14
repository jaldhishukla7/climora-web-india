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
import { Reveal } from "@/components/motion"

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

      <nav aria-label="Breadcrumb" className="border-b border-line bg-white dark:border-white/10 dark:bg-[#0b1021]">
        <Container>
          <ol className="flex flex-wrap items-center gap-1 py-3 text-xs text-muted dark:text-slate-400 sm:text-sm">
            <li className="flex items-center gap-1">
              <Link href="/" className="hover:text-brand hover:underline dark:hover:text-emerald-300">
                Home
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </li>
            <li className="flex items-center gap-1">
              <Link href="/products" className="hover:text-brand hover:underline dark:hover:text-emerald-300">
                Products
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </li>
            <li aria-current="page" className="font-medium text-ink dark:text-slate-200">
              {product.shortName}
            </li>
          </ol>
        </Container>
      </nav>

      {/* Top: image, name, summary, actions */}
      <section aria-labelledby="product-title" className="border-b border-line bg-gradient-to-br from-slate-50 via-white to-[#eef8f4] dark:border-white/10 dark:from-[#0e1429] dark:via-[#0b1021] dark:to-[#0d1c24]">
        <Container className="grid items-center gap-9 py-10 sm:py-12 md:grid-cols-2">
          <div className="animate-fade-in relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white shadow-sm dark:border-white/10 dark:bg-[#131933]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="animate-fade-up">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
              {categoryLabels[product.category]}
            </span>
            <h1 id="product-title" className="mt-3 text-2xl font-bold dark:text-white sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-2.5 text-base text-ink dark:text-slate-200">{product.summary}</p>
            <p className="mt-2 text-sm font-semibold text-navy dark:text-emerald-300">Price on request</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteLink(product.slug)}>
                <FileText className="h-4 w-4" aria-hidden="true" />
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
      <section aria-labelledby="what-title" className="bg-white py-12 dark:bg-[#0b1021] sm:py-14">
        <Container className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <h2 id="what-title" className="text-xl font-bold text-navy dark:text-white sm:text-2xl">
              What is it?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink dark:text-slate-300 sm:text-base">{product.whatIsIt}</p>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="text-xl font-bold text-navy dark:text-white sm:text-2xl">Key features</h2>
            <ul className="mt-3 space-y-2 text-sm sm:text-base">
              {product.features.slice(0, 6).map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand dark:text-emerald-400" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Specifications */}
      <section aria-labelledby="spec-title" className="bg-slate-50 py-12 dark:bg-[#10162b] sm:py-14">
        <Container>
          <Reveal>
            <h2 id="spec-title" className="text-xl font-bold text-navy dark:text-white sm:text-2xl">
              Specifications
            </h2>
            <p className="mt-1.5 text-sm text-muted dark:text-slate-300">
              Final values depend on your project. Airflow is shown in m³/h with CFM in brackets.
            </p>
          </Reveal>
          <div
            className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white shadow-xs dark:border-white/10 dark:bg-[#131933]"
            role="region"
            aria-labelledby="spec-title"
            tabIndex={0}
          >
            <table className="w-full min-w-[300px] text-left text-sm">
              <caption className="sr-only">{product.name} specifications</caption>
              <thead className="bg-navy text-white dark:bg-[#1a2248]">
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
                  <tr key={s.label} className="border-t border-line even:bg-slate-50 dark:border-white/10 dark:even:bg-white/5">
                    <th scope="row" className="w-2/5 px-4 py-3 font-semibold text-ink dark:text-slate-100">
                      {s.label}
                    </th>
                    <td className="px-4 py-3 text-muted dark:text-slate-300">{specValue(s)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Uses */}
      <section aria-labelledby="uses-title" className="bg-white py-12 dark:bg-[#0b1021] sm:py-14">
        <Container>
          <h2 id="uses-title" className="text-xl font-bold text-navy dark:text-white sm:text-2xl">
            Where it is used
          </h2>
          <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {product.uses.map((u) => (
              <li
                key={u}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-[#131933]"
              >
                <Check className="h-4 w-4 shrink-0 text-brand dark:text-emerald-400" aria-hidden="true" />
                <span>{u}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <ButtonLink href={quoteLink(product.slug)}>Get a quote for this product</ButtonLink>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="bg-surface py-12 dark:bg-[#0e1924] sm:py-14">
        <Container>
          <h2 id="related-title" className="text-xl font-bold text-navy dark:text-white sm:text-2xl">
            Related products
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <QuoteCta title={`Need a quote for ${product.shortName}?`} productName={product.name} productSlug={product.slug} />
    </>
  )
}

