import Image from "next/image"
import Link from "next/link"
import { Check, MapPin, Phone } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { productGroups, whyClimora } from "@/lib/content"
import { company, hasGstin, quoteLink } from "@/lib/site-config"
import { ButtonLink, Container, Section } from "@/components/ui"
import { MapEmbed } from "@/components/map-embed"
import { QuoteCta } from "@/components/quote-cta"

export const metadata = pageMeta({
  title: "About Us – HVAC Manufacturer in Ahmedabad",
  description:
    "Climora Engimech LLP is based in GIDC Odhav, Ahmedabad. We make HVAC units, biogas dryers and ClinoX metal urban furniture for projects across India.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="bg-mint">
        <Container className="grid items-center gap-8 py-10 sm:py-14 md:grid-cols-2">
          <div>
            <h1 id="about-title" className="text-3xl font-bold sm:text-4xl">
              Who we are
            </h1>
            <p className="mt-4 text-lg">
              {company.legalName} is an HVAC manufacturer in Ahmedabad, Gujarat.
            </p>
            <p className="mt-3">
              We make air systems, biogas drying equipment and metal urban furniture. Each project is sized and quoted on its own.
            </p>
            <div className="mt-6">
              <ButtonLink href={quoteLink()}>Get Quote</ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white">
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

      <Section id="what-we-make" title="What we make">
        <ul className="grid gap-5 md:grid-cols-3">
          {productGroups.map((g) => (
            <li key={g.title} className="rounded-xl border border-line bg-white p-5">
              <h3 className="text-lg font-semibold">
                <Link href={g.href} className="hover:text-brand hover:underline">
                  {g.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-muted">{g.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink href="/products" variant="outline">
            View all products
          </ButtonLink>
        </div>
      </Section>

      <Section id="how-we-work" tone="mint" title="How we work">
        <ul className="grid gap-3 sm:grid-cols-2">
          {whyClimora.map((w) => (
            <li key={w.title} className="flex gap-3 rounded-xl border border-line bg-white p-4">
              <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="font-semibold">{w.title}</h3>
                <p className="text-muted">{w.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="office" title="Our office" intro="Visit us or call before you come.">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-line bg-white p-5">
            <div className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <address className="not-italic">
                <strong className="block text-navy">{company.legalName}</strong>
                {company.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="flex min-h-12 items-center gap-3 font-semibold text-navy hover:text-brand">
                <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
                {p.display}
              </a>
            ))}
            {hasGstin ? <p className="text-sm text-muted">GSTIN: {company.gstin}</p> : null}
          </div>
          <MapEmbed className="lg:col-span-2" />
        </div>
      </Section>

      <QuoteCta />
    </>
  )
}
