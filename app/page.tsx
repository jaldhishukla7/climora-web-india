import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  Cpu,
  Factory,
  FileText,
  FlaskConical,
  Gauge,
  Leaf,
  MapPin,
  Phone,
  Pill,
  Ruler,
  Server,
  Shirt,
  Utensils,
  Wrench,
  Zap,
} from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { getProduct, popularSlugs, products, type Product } from "@/lib/products-data"
import { clinox } from "@/lib/clinox-data"
import { howItWorks, industries, productGroups, sustainability, whyClimora } from "@/lib/content"
import { company, quoteLink, whatsappLink } from "@/lib/site-config"
import { ButtonLink, Container, Section, WhatsAppIcon } from "@/components/ui"
import { ProductCard } from "@/components/product-card"
import { MapEmbed } from "@/components/map-embed"
import { QuoteCta } from "@/components/quote-cta"
import { Reveal } from "@/components/motion"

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
const industryIcons = [Pill, Utensils, FlaskConical, Shirt, Server, Building2, Factory]
const industryTags: Record<string, string[]> = {
  Pharmaceutical: ["Clean Room HVAC", "HEPA Filtration"],
  "Food Processing": ["Hygienic Air", "Humidity Control"],
  Chemical: ["Fume Extraction", "FRP Scrubbers"],
  Textile: ["Air Washers", "Dust & RH Control"],
  "Data Centres": ["Precision Cooling", "24/7 Airflow"],
  Commercial: ["Fresh Air Units", "Comfort Cooling"],
  "Hotels & Restaurants": ["Kitchen Exhaust", "Fresh Air Supply"],
}

export default function HomePage() {
  const popular = popularSlugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p))
  const biogasProducts = products.filter((p) => p.category === "biogas")
  const hvacCount = products.filter((p) => p.category === "hvac").length
  const clinoxPreview = clinox.categories.slice(0, 6)

  return (
    <>
      {/* 1. Hero — Clean multi-panel bento showcase */}
      <section
        aria-labelledby="hero-title"
        className="border-b border-line bg-gradient-to-br from-[#f6f8ff] via-white to-[#ebf8f2] transition-colors dark:border-white/10 dark:from-[#0e1429] dark:via-[#0b1021] dark:to-[#0d1c24]"
      >
        <Container className="grid items-center gap-9 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3 py-1 text-xs font-semibold text-brand shadow-xs dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{company.officeLine}</span>
            </div>

            <h1
              id="hero-title"
              className="animate-fade-up-delay-1 mt-3.5 text-2xl font-bold tracking-tight text-navy dark:text-white sm:text-3xl lg:text-4xl"
            >
              Clean air &amp; thermal engineering for Indian industry
            </h1>

            <p className="animate-fade-up-delay-1 mt-3.5 text-sm leading-relaxed text-muted dark:text-slate-300 sm:text-base">
              Custom-sized HVAC units, biogas drying equipment, and ClinoX metal urban furniture. Built in Ahmedabad and inspected before dispatch for projects across India.
            </p>

            <div className="animate-fade-up-delay-2 mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteLink()}>
                <FileText className="h-4 w-4" aria-hidden="true" />
                Get Quote
              </ButtonLink>
              <ButtonLink href="/products" variant="outline">
                Browse All Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="animate-fade-up-delay-2 mt-7 grid grid-cols-2 gap-3 border-t border-line pt-5 dark:border-white/10 sm:grid-cols-4">
              <div className="rounded-xl border border-line/80 bg-white/90 p-3 dark:border-white/10 dark:bg-[#131933]">
                <p className="text-lg font-bold text-navy dark:text-white">{hvacCount}</p>
                <p className="text-xs font-medium text-muted dark:text-slate-400">HVAC Systems</p>
              </div>
              <div className="rounded-xl border border-line/80 bg-white/90 p-3 dark:border-white/10 dark:bg-[#131933]">
                <p className="text-lg font-bold text-navy dark:text-white">{biogasProducts.length}</p>
                <p className="text-xs font-medium text-muted dark:text-slate-400">Biogas Dryers</p>
              </div>
              <div className="rounded-xl border border-line/80 bg-white/90 p-3 dark:border-white/10 dark:bg-[#131933]">
                <p className="text-lg font-bold text-navy dark:text-white">{clinox.categories.length}</p>
                <p className="text-xs font-medium text-muted dark:text-slate-400">ClinoX Ranges</p>
              </div>
              <div className="rounded-xl border border-line/80 bg-white/90 p-3 dark:border-white/10 dark:bg-[#131933]">
                <p className="text-lg font-bold text-brand dark:text-emerald-400">{industries.length}+</p>
                <p className="text-xs font-medium text-muted dark:text-slate-400">Industries</p>
              </div>
            </div>
          </div>

          <div className="animate-fade-in lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-white p-3 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-[#131933]">
              <Link
                href="/products?type=hvac"
                className="group relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl bg-surface dark:bg-[#0e1429]"
              >
                <Image
                  src="/images/hero-hvac.webp"
                  alt="Air handling units and ducting installed on an industrial roof"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-white/95 px-4 py-2.5 backdrop-blur-sm dark:bg-[#0e1429]/90">
                  <div>
                    <p className="text-sm font-bold text-navy dark:text-white">HVAC &amp; Clean Room Systems</p>
                    <p className="text-xs text-muted dark:text-slate-300">AHUs, Air Washers, Scrubbers &amp; Ventilation</p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-brand group-hover:underline dark:text-emerald-400">
                    Explore →
                  </span>
                </div>
              </Link>

              <Link
                href="/products?type=biogas"
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-surface dark:bg-[#0e1429]"
              >
                <Image
                  src="/images/home-biogas-2.jpg"
                  alt="Biogas refrigerated dehumidifier and CBG gas drying skid"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-white/95 px-3 py-2 backdrop-blur-sm dark:bg-[#0e1429]/90">
                  <p className="text-xs font-bold text-navy dark:text-white sm:text-sm">Biogas Dryers</p>
                  <p className="text-[11px] text-muted dark:text-slate-300">Engine &amp; CBG Plants</p>
                </div>
              </Link>

              <Link
                href="/products/clinox"
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-surface dark:bg-[#0e1429]"
              >
                <Image
                  src="/images/home-clinox.jpg"
                  alt="ClinoX stainless steel benches, planters, bollards and pergola"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-white/95 px-3 py-2 backdrop-blur-sm dark:bg-[#0e1429]/90">
                  <p className="text-xs font-bold text-navy dark:text-white sm:text-sm">ClinoX Furniture</p>
                  <p className="text-[11px] text-muted dark:text-slate-300">Benches, Bins &amp; Shelters</p>
                </div>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. About & Engineering Overview */}
      <Section id="about" eyebrow="About Climora" title="Custom-engineered air and utility systems">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-line bg-white p-2.5 shadow-xs dark:border-white/10 dark:bg-[#131933]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface dark:bg-[#0e1429]">
                <Image
                  src="/images/about-hvac.webp"
                  alt="Climora HVAC engineering and ducting installation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-lg bg-slate-50 p-2 font-semibold text-navy dark:bg-white/5 dark:text-slate-200">
                  Custom CFM
                </div>
                <div className="rounded-lg bg-slate-50 p-2 font-semibold text-navy dark:bg-white/5 dark:text-slate-200">
                  BMS Ready
                </div>
                <div className="rounded-lg bg-slate-50 p-2 font-semibold text-brand dark:bg-emerald-500/10 dark:text-emerald-300">
                  Factory Tested
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={80} className="lg:col-span-7">
            <p className="text-sm leading-relaxed text-ink dark:text-slate-200 sm:text-base">
              {company.legalName} brings practical climate engineering and sheet-metal fabrication together from our works in GIDC Odhav, Ahmedabad. Every project has different airflow, static pressure, humidity, and site constraints—so each unit is sized and quoted individually.
            </p>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {whyClimora.map((w, i) => {
                const Icon = whyIcons[i]
                return (
                  <div
                    key={w.title}
                    className="flex items-start gap-3 rounded-xl border border-line bg-slate-50/70 p-4 dark:border-white/10 dark:bg-[#131933]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-navy dark:text-white">{w.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted dark:text-slate-300 sm:text-sm">{w.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <ButtonLink href="/about" variant="outline">
                More about Climora
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <span className="text-xs font-medium text-muted dark:text-slate-400 sm:text-sm">
                Direct lines:{" "}
                {company.phones.map((p, idx) => (
                  <span key={p.href}>
                    {idx > 0 ? " / " : ""}
                    <a href={p.href} className="font-semibold text-navy hover:text-brand hover:underline dark:text-slate-200 dark:hover:text-emerald-300">
                      {p.display}
                    </a>
                  </span>
                ))}
              </span>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 3. Product Lines + Popular HVAC & Biogas Equipment */}
      <Section
        id="products"
        tone="slate"
        eyebrow="Equipment Catalogue"
        title="HVAC & biogas equipment built to your specs"
        intro="Compare popular systems with airflow capacities, primary uses, and specification details."
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {productGroups.map((g, i) => {
            const countLabel = i === 0 ? `${hvacCount} Systems` : i === 1 ? `${biogasProducts.length} Models` : `${clinox.categories.length} Categories`
            return (
              <li key={g.title}>
                <Reveal delay={i * 70} className="h-full">
                  <Link
                    href={g.href}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md dark:border-white/10 dark:bg-[#131933] dark:hover:border-emerald-400/40"
                  >
                    <div className="relative h-18 w-22 shrink-0 overflow-hidden rounded-xl bg-surface dark:bg-[#0e1429]">
                      <Image src={g.image} alt="" fill sizes="100px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand dark:text-emerald-400">
                        {countLabel}
                      </span>
                      <h3 className="text-sm font-bold text-navy group-hover:text-brand dark:text-white dark:group-hover:text-emerald-300 sm:text-base">
                        {g.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted dark:text-slate-300">{g.text}</p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <div className="mt-9">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2.5 dark:border-white/10">
            <h3 className="text-lg font-bold text-navy dark:text-white">Popular HVAC Units</h3>
            <Link href="/products?type=hvac" className="text-xs font-semibold text-brand hover:underline dark:text-emerald-400 sm:text-sm">
              See all {hvacCount} HVAC units →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2.5 dark:border-white/10">
            <h3 className="text-lg font-bold text-navy dark:text-white">Biogas Moisture &amp; Gas Dryers</h3>
            <Link href="/products?type=biogas" className="text-xs font-semibold text-brand hover:underline dark:text-emerald-400 sm:text-sm">
              See all {biogasProducts.length} biogas models →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {biogasProducts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={100} className="mt-8">
          <ButtonLink href="/products" variant="outline">
            View complete product catalogue ({products.length} units)
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Section>

      {/* 4. ClinoX Urban Furniture Showcase */}
      <Section
        id="clinox"
        eyebrow="Urban Furniture Division"
        title="Climora ClinoX metal urban furniture"
        intro="Benches, planters, dustbins, SS bollards, bus shelters, car sheds, and pergolas fabricated in MS, SS 304/316, aluminium, and WPC."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clinoxPreview.map((c, i) => (
            <li key={c.id}>
              <Reveal delay={(i % 3) * 60} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md dark:border-white/10 dark:bg-[#131933] dark:hover:border-emerald-400/40">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface dark:bg-[#0e1429]">
                    <Image
                      src={c.image}
                      alt={c.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-3.5">
                    <h3 className="text-base font-bold text-navy dark:text-white">{c.name}</h3>
                    <p className="mt-1 flex-1 text-sm text-muted dark:text-slate-300">{c.summary}</p>
                    <p className="mt-3 rounded-lg bg-slate-50 px-3 py-1.5 text-xs text-muted dark:bg-white/5 dark:text-slate-300">
                      <span className="font-semibold text-navy dark:text-slate-100">Materials: </span>
                      {c.materials}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal delay={100} className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/products/clinox">
            Explore all {clinox.categories.length} ClinoX categories
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={quoteLink("clinox")} variant="outline">
            Request ClinoX Quote
          </ButtonLink>
        </Reveal>
      </Section>

      {/* 5. Industries We Serve */}
      <Section
        id="industries"
        tone="mint"
        eyebrow="Sector Expertise"
        title="Industries we serve"
        intro="Tailored air handling, filtration, and thermal control across Indian industrial and commercial sectors."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = industryIcons[i] ?? Building2
            const tags = industryTags[ind.name] ?? []
            return (
              <li key={ind.name}>
                <Reveal delay={(i % 4) * 60} className="h-full">
                  <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#131933]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface dark:bg-[#0e1429]">
                      <Image
                        src={ind.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="text-base font-bold text-navy dark:text-white">{ind.name}</h3>
                      </div>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-muted dark:text-slate-300 sm:text-sm">{ind.text}</p>
                      {tags.length > 0 ? (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-navy dark:bg-white/10 dark:text-slate-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <Reveal delay={100} className="mt-8">
          <ButtonLink href={quoteLink()}>Ask about your industry</ButtonLink>
        </Reveal>
      </Section>

      {/* 6. How It Works */}
      <Section id="how-it-works" eyebrow="Simple Process" title="How it works">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 70} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md dark:border-white/10 dark:bg-[#131933]">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-brand dark:text-emerald-400" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <Check className="h-4 w-4 text-brand/50 dark:text-emerald-400/60" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-navy dark:text-white">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted dark:text-slate-300 sm:text-sm">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* 7. Sustainability */}
      <Section id="sustainability" tone="slate" eyebrow="Energy Efficiency" title="Built to save energy">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <Reveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white shadow-sm dark:border-white/10 dark:bg-[#131933]">
              <Image
                src="/images/sustainability.webp"
                alt="Renewable energy and green infrastructure"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <ul className="space-y-3.5">
            {sustainability.map((s, i) => {
              const Icon = sustainIcons[i]
              return (
                <li key={s.title}>
                  <Reveal delay={i * 80} direction="right">
                    <div className="flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-xs transition-all duration-300 hover:border-brand/40 hover:shadow-md dark:border-white/10 dark:bg-[#131933]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-navy dark:text-white">{s.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted dark:text-slate-300 sm:text-sm">{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
        <Reveal delay={100} className="mt-7">
          <ButtonLink href="/products" variant="outline">
            See energy-saving products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Section>

      {/* 8. Office & Quick Contact */}
      <Section id="office" eyebrow="Visit or Call" title="Ahmedabad works & direct contact" intro="GIDC Odhav, Ahmedabad, serving projects across India.">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#131933]">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <address className="not-italic text-sm">
                    <strong className="block text-navy dark:text-white">{company.legalName}</strong>
                    {company.address.lines.map((l) => (
                      <span key={l} className="block text-muted dark:text-slate-300">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="border-t border-slate-100 pt-3.5 dark:border-white/10">
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-muted dark:text-slate-400">Phone Numbers</p>
                  <div className="space-y-1">
                    {company.phones.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className="flex min-h-10 items-center gap-2.5 rounded-xl px-2 text-sm font-semibold text-navy transition-colors hover:bg-surface hover:text-brand dark:text-slate-100 dark:hover:bg-white/5 dark:hover:text-emerald-300"
                      >
                        <Phone className="h-4 w-4 text-brand dark:text-emerald-400" aria-hidden="true" />
                        <span>{p.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <ButtonLink href={whatsappLink()} variant="whatsapp" className="flex-1">
                  <WhatsAppIcon />
                  WhatsApp
                </ButtonLink>
                <ButtonLink href={quoteLink()} className="flex-1">
                  Get Quote
                </ButtonLink>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-7">
            <MapEmbed />
          </Reveal>
        </div>
      </Section>

      {/* 9. Final call to action */}
      <QuoteCta />
    </>
  )
}

