import Image from "next/image"
import { Check, CloudRain, Droplets, FileText, Sun, Waves } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { CLINOX_HERO_IMAGE, clinox } from "@/lib/clinox-data"
import { quoteLink, whatsappLink } from "@/lib/site-config"
import { ButtonLink, Container, Section, WhatsAppIcon } from "@/components/ui"
import { QuoteCta } from "@/components/quote-cta"

export const metadata = pageMeta({
  title: "ClinoX Metal Urban Furniture Manufacturer India",
  description:
    "Climora ClinoX: metal benches, planters, dustbins, SS bollards, bus shelters, car sheds, pergolas, canteen tables and street lights. Delivery across India.",
  path: "/products/clinox",
  image: CLINOX_HERO_IMAGE,
})

const climateIcons = [Sun, CloudRain, Droplets, Waves]

export default function ClinoxPage() {
  return (
    <>
      <section aria-labelledby="clinox-title" className="bg-mint">
        <Container className="grid items-center gap-8 py-10 sm:py-14 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Urban furniture</p>
            <h1 id="clinox-title" className="mt-1 text-3xl font-bold sm:text-4xl">
              {clinox.name}
            </h1>
            <p className="mt-3 text-lg">{clinox.intro}</p>
            <ul className="mt-4 space-y-2">
              {clinox.introPoints.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteLink("clinox")}>
                <FileText className="h-5 w-5" aria-hidden="true" />
                Get Quote
              </ButtonLink>
              <ButtonLink href={whatsappLink("ClinoX urban furniture")} variant="whatsapp">
                <WhatsAppIcon />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-line bg-white">
            <Image
              src={CLINOX_HERO_IMAGE}
              alt="ClinoX metal benches, planters and bins in a public plaza"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <Section id="categories" title="ClinoX range" intro="Ten categories. All made to your size and colour.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clinox.categories.map((c) => (
            <li key={c.id} className="flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md">
              <div className="relative aspect-[16/10] bg-mint">
                <Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold">{c.name}</h3>
                <p className="mt-1.5 text-muted">{c.summary}</p>
                <p className="mt-3 text-sm">
                  <span className="font-semibold text-navy">Materials: </span>
                  {c.materials}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink href={quoteLink("clinox")}>Get a ClinoX quote</ButtonLink>
        </div>
      </Section>

      <Section id="materials" tone="mint" title="Materials and finishes">
        <div className="grid gap-8 lg:grid-cols-3">
          <div
            className="overflow-x-auto rounded-xl border border-line bg-white lg:col-span-2"
            role="region"
            aria-label="ClinoX materials table"
            tabIndex={0}
          >
            <table className="w-full min-w-[300px] text-left">
              <caption className="sr-only">ClinoX materials, maintenance and best use</caption>
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Material</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Upkeep</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody>
                {clinox.materials.map((m) => (
                  <tr key={m.material} className="border-t border-line even:bg-gray-50">
                    <th scope="row" className="px-4 py-3 font-medium text-ink">{m.material}</th>
                    <td className="px-4 py-3">{m.maintenance}</td>
                    <td className="px-4 py-3">{m.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border border-line bg-white p-5">
            <h3 className="text-lg font-semibold">Finishes</h3>
            <ul className="mt-3 space-y-2">
              {clinox.finishes.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8">
          <ButtonLink href={quoteLink("clinox")} variant="outline">Ask about materials</ButtonLink>
        </div>
      </Section>

      <Section id="climate" title="Made for Indian weather" intro={clinox.delivery + "."}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clinox.climate.map((c, i) => {
            const Icon = climateIcons[i]
            return (
              <li key={c.title} className="rounded-xl border border-line bg-white p-5">
                <Icon className="h-8 w-8 text-brand" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
                <p className="mt-1 text-muted">{c.text}</p>
              </li>
            )
          })}
        </ul>
        <div className="mt-8">
          <ButtonLink href={quoteLink("clinox")}>Get Quote</ButtonLink>
        </div>
      </Section>

      <Section id="faq" tone="mint" title="Common questions">
        <div className="max-w-3xl space-y-3">
          {clinox.faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-line bg-white">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl leading-none text-brand group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-5 pb-4">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/contact" variant="outline">Ask us a question</ButtonLink>
        </div>
      </Section>

      <QuoteCta title="Need a ClinoX quotation?" productName="ClinoX urban furniture" productSlug="clinox" />
    </>
  )
}
