import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Gauge, Leaf, MapPin, Ruler, Wrench, Zap, Cpu, FileText } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { getProduct, popularSlugs, type Product } from "@/lib/products-data"
import { howItWorks, industries, productGroups, sustainability, whyClimora } from "@/lib/content"
import { company, quoteLink } from "@/lib/site-config"
import { ButtonLink, Container, Section } from "@/components/ui"
import { ProductCard } from "@/components/product-card"
import { QuoteCta } from "@/components/quote-cta"

const homeMeta = pageMeta({
  title: "HVAC Manufacturer in Ahmedabad",
  description:
    "Air handling units, air washers, fresh air units, clean rooms, biogas dryers and ClinoX metal urban furniture. Made in Ahmedabad for projects across India.",
  path: "/",
})

// The layout title template does not apply to the root page, so set the full title here.
export const metadata: Metadata = {
  ...homeMeta,
  title: { absolute: "HVAC Manufacturer in Ahmedabad | Climora Engimech LLP" },
}

const whyIcons = [Ruler, Zap, BadgeCheck, Wrench]
const sustainIcons = [Gauge, Leaf, Cpu]

export default function HomePage() {
  const popular = popularSlugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p))

  return (
    <>
      {/* 1. Hero */}
      <section aria-labelledby="hero-title" className="bg-mint">
        <Container className="grid items-center gap-8 py-10 sm:py-14 md:grid-cols-2 lg:gap-12 lg:py-16">
          <div>
            <h1 id="hero-title" className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              Clean air solutions for Indian industry
            </h1>
            <p className="mt-4 text-lg text-ink">
              HVAC, biogas drying equipment and metal urban furniture. Made to your project needs.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteLink()}>
                <FileText className="h-5 w-5" aria-hidden="true" />
                Get Quote
              </ButtonLink>
              <ButtonLink href="/products" variant="outline">
                View Products
              </ButtonLink>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 font-medium text-navy">
              <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
              {company.officeLine}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white md:aspect-square lg:aspect-[5/4]">
            <Image
              src="/images/hero-hvac.webp"
              alt="Air handling units and ducting installed on an industrial roof"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* 2. Product groups */}
      <Section id="products" title="What we make" intro="Three product lines, all quoted to your project.">
        <ul className="grid gap-5 md:grid-cols-3">
          {productGroups.map((g) => (
            <li key={g.title}>
              <Link
                href={g.href}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] bg-mint">
                  <Image src={g.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold">{g.title}</h3>
                  <p className="mt-1.5 flex-1 text-muted">{g.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand group-hover:underline">
                    Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. Popular HVAC products */}
      <Section
        id="popular"
        tone="mint"
        title="Popular HVAC products"
        intro="Air handling units for Gujarat plants, air washers across India, and more."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/products" variant="outline">
            View all products <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Section>

      {/* 4. Industries */}
      <Section id="industries" title="Industries we serve" intro="Air systems for plants, buildings and hotels.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => (
            <li key={ind.name} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="relative aspect-[16/10] bg-mint">
                <Image src={ind.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold">{ind.name}</h3>
                <p className="mt-1 text-muted">{ind.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink href={quoteLink()}>Ask about your industry</ButtonLink>
        </div>
      </Section>

      {/* 5. Why Climora */}
      <Section id="why-climora" tone="mint" title="Why Climora">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyClimora.map((w, i) => {
            const Icon = whyIcons[i]
            return (
              <li key={w.title} className="rounded-xl border border-line bg-white p-5">
                <Icon className="h-8 w-8 text-brand" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{w.title}</h3>
                <p className="mt-1 text-muted">{w.text}</p>
              </li>
            )
          })}
        </ul>
        <div className="mt-8">
          <ButtonLink href="/about" variant="outline">
            About Climora
          </ButtonLink>
        </div>
      </Section>

      {/* 6. How it works */}
      <Section id="how-it-works" title="How it works">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-line bg-white p-5">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-1 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <ButtonLink href={quoteLink()}>Share your need</ButtonLink>
        </div>
      </Section>

      {/* 7. Sustainability */}
      <Section id="sustainability" tone="mint" title="Built to save energy">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <ul className="space-y-4">
            {sustainability.map((s, i) => {
              const Icon = sustainIcons[i]
              return (
                <li key={s.title} className="flex gap-4 rounded-xl border border-line bg-white p-5">
                  <Icon className="h-7 w-7 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white">
            <Image
              src="/images/sustainability.webp"
              alt="Renewable energy and green infrastructure"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-8">
          <ButtonLink href="/products" variant="outline">
            See energy-saving products
          </ButtonLink>
        </div>
      </Section>

      {/* 8. Final call to action */}
      <QuoteCta />
    </>
  )
}
