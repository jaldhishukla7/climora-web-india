import Image from "next/image"
import { Check, CloudRain, Droplets, FileText, Sun, Waves } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { CLINOX_HERO_IMAGE, clinox } from "@/lib/clinox-data"
import { quoteLink, whatsappLink } from "@/lib/site-config"
import { ButtonLink, Container, Section, WhatsAppIcon } from "@/components/ui"
import { QuoteCta } from "@/components/quote-cta"
import { Reveal } from "@/components/motion"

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
      <section aria-labelledby="clinox-title" className="border-b border-line bg-gradient-to-br from-slate-50 via-white to-[#eef8f4] dark:border-white/10 dark:from-[#0e1429] dark:via-[#0b1021] dark:to-[#0d1c24]">
        <Container className="grid items-center gap-9 py-12 sm:py-14 md:grid-cols-2">
          <div className="animate-fade-up">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
              Urban furniture
            </span>
            <h1 id="clinox-title" className="mt-3 text-2xl font-bold dark:text-white sm:text-3xl">
              {clinox.name}
            </h1>
            <p className="mt-3 text-base text-ink dark:text-slate-200">{clinox.intro}</p>
            <ul className="mt-4 space-y-2 text-sm sm:text-base">
              {clinox.introPoints.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand dark:text-emerald-400" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteLink("clinox")}>
                <FileText className="h-4 w-4" aria-hidden="true" />
                Get Quote
              </ButtonLink>
              <ButtonLink href={whatsappLink("ClinoX urban furniture")} variant="whatsapp">
                <WhatsAppIcon />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className="animate-fade-in relative aspect-[3/2] overflow-hidden rounded-2xl border border-line bg-white shadow-sm dark:border-white/10 dark:bg-[#131933]">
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

      <Section id="categories" eyebrow="10 Categories" title="ClinoX range" intro="Ten categories. All made to your size and colour.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clinox.categories.map((c, i) => (
            <li key={c.id}>
              <Reveal delay={(i % 3) * 60} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md dark:border-white/10 dark:bg-[#131933]">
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
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-muted dark:text-slate-300">{c.summary}</p>
                    <p className="mt-3 text-xs">
                      <span className="font-semibold text-navy dark:text-slate-100">Materials: </span>
                      <span className="text-muted dark:text-slate-300">{c.materials}</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal delay={100} className="mt-7">
          <ButtonLink href={quoteLink("clinox")}>Get a ClinoX quote</ButtonLink>
        </Reveal>
      </Section>

      <Section id="materials" tone="mint" eyebrow="Specifications" title="Materials and finishes">
        <div className="grid gap-6 lg:grid-cols-3">
          <div
            className="overflow-x-auto rounded-2xl border border-line bg-white shadow-xs dark:border-white/10 dark:bg-[#131933] lg:col-span-2"
            role="region"
            aria-label="ClinoX materials table"
            tabIndex={0}
          >
            <table className="w-full min-w-[300px] text-left text-sm">
              <caption className="sr-only">ClinoX materials, maintenance and best use</caption>
              <thead className="bg-navy text-white dark:bg-[#1a2248]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Material</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Upkeep</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody>
                {clinox.materials.map((m) => (
                  <tr key={m.material} className="border-t border-line even:bg-slate-50 dark:border-white/10 dark:even:bg-white/5">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink dark:text-slate-100">{m.material}</th>
                    <td className="px-4 py-3 text-muted dark:text-slate-300">{m.maintenance}</td>
                    <td className="px-4 py-3 text-muted dark:text-slate-300">{m.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#131933]">
            <h3 className="text-base font-bold text-navy dark:text-white">Finishes</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {clinox.finishes.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand dark:text-emerald-400" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-7">
          <ButtonLink href={quoteLink("clinox")} variant="outline">Ask about materials</ButtonLink>
        </div>
      </Section>

      <Section id="climate" eyebrow="Durability" title="Made for Indian weather" intro={clinox.delivery + "."}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clinox.climate.map((c, i) => {
            const Icon = climateIcons[i]
            return (
              <li key={c.title}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#131933]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 text-base font-bold text-navy dark:text-white">{c.title}</h3>
                    <p className="mt-1 text-sm text-muted dark:text-slate-300">{c.text}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <div className="mt-7">
          <ButtonLink href={quoteLink("clinox")}>Get Quote</ButtonLink>
        </div>
      </Section>

      <Section id="faq" tone="slate" eyebrow="FAQ" title="Common questions">
        <div className="max-w-3xl space-y-3">
          {clinox.faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-white shadow-xs dark:border-white/10 dark:bg-[#131933]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 text-sm font-semibold text-navy dark:text-white sm:text-base [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-xl leading-none text-brand transition-transform duration-200 group-open:rotate-45 dark:text-emerald-400">
                  +
                </span>
              </summary>
              <p className="px-5 pb-4 text-sm text-muted dark:text-slate-300">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-7">
          <ButtonLink href="/contact" variant="outline">Ask us a question</ButtonLink>
        </div>
      </Section>

      <QuoteCta title="Need a ClinoX quotation?" productName="ClinoX urban furniture" productSlug="clinox" />
    </>
  )
}

