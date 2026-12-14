import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, MapPin, Phone } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { productGroups, whyClimora } from "@/lib/content"
import { company, hasGstin, quoteLink } from "@/lib/site-config"
import { ButtonLink, Container, Section } from "@/components/ui"
import { MapEmbed } from "@/components/map-embed"
import { QuoteCta } from "@/components/quote-cta"
import { Reveal } from "@/components/motion"

export const metadata = pageMeta({
  title: "About Us – HVAC Manufacturer in Ahmedabad",
  description:
    "Climora Engimech LLP is based in GIDC Odhav, Ahmedabad. We make HVAC units, biogas dryers and ClinoX metal urban furniture for projects across India.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="border-b border-line bg-gradient-to-br from-slate-50 via-white to-[#eef8f4] dark:border-white/10 dark:from-[#0e1429] dark:via-[#0b1021] dark:to-[#0d1c24]">
        <Container className="grid items-center gap-9 py-12 sm:py-14 md:grid-cols-2">
          <div className="animate-fade-up">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
              About Climora
            </span>
            <h1 id="about-title" className="mt-3 text-2xl font-bold dark:text-white sm:text-3xl">
              Who we are
            </h1>
            <p className="mt-3 text-base font-medium text-ink dark:text-slate-200">
              {company.legalName} is an HVAC manufacturer in Ahmedabad, Gujarat.
            </p>
            <p className="mt-2.5 text-sm text-muted dark:text-slate-300 sm:text-base">
              We make air systems, biogas drying equipment and metal urban furniture. Each project is sized and quoted on its own.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={quoteLink()}>Get Quote</ButtonLink>
              <ButtonLink href="/products" variant="outline">
                View Products
              </ButtonLink>
            </div>
          </div>
          <div className="animate-fade-in relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white shadow-sm dark:border-white/10 dark:bg-[#131933]">
            <Image
              src="/images/about-hvac.webp"
              alt="HVAC equipment and ducting"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <Section id="what-we-make" eyebrow="Capabilities" title="What we make">
        <ul className="grid gap-5 md:grid-cols-3">
          {productGroups.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={i * 70} className="h-full">
                <Link
                  href={g.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md dark:border-white/10 dark:bg-[#131933]"
                >
                  <h3 className="text-base font-bold text-navy group-hover:text-brand dark:text-white dark:group-hover:text-emerald-300">
                    {g.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted dark:text-slate-300">{g.text}</p>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-emerald-400">
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="how-we-work" tone="mint" eyebrow="Standards" title="How we work">
        <ul className="grid gap-4 sm:grid-cols-2">
          {whyClimora.map((w, i) => (
            <li key={w.title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full gap-3.5 rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#131933]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy dark:text-white">{w.title}</h3>
                    <p className="mt-1 text-sm text-muted dark:text-slate-300">{w.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="office" eyebrow="Location" title="Our office" intro="Visit us or call before you come.">
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="space-y-4 rounded-2xl border border-line bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#131933]">
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand dark:text-emerald-400" aria-hidden="true" />
                <address className="not-italic text-sm">
                  <strong className="block text-navy dark:text-white">{company.legalName}</strong>
                  {company.address.lines.map((l) => (
                    <span key={l} className="block text-muted dark:text-slate-300">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
              <div className="border-t border-slate-100 pt-3 dark:border-white/10">
                {company.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="flex min-h-10 items-center gap-3 text-sm font-semibold text-navy hover:text-brand dark:text-slate-100 dark:hover:text-emerald-300"
                  >
                    <Phone className="h-4 w-4 text-brand dark:text-emerald-400" aria-hidden="true" />
                    {p.display}
                  </a>
                ))}
              </div>
              {hasGstin ? <p className="text-xs text-muted dark:text-slate-400">GSTIN: {company.gstin}</p> : null}
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-2">
            <MapEmbed />
          </Reveal>
        </div>
      </Section>

      <QuoteCta />
    </>
  )
}

