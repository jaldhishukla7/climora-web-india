import { Suspense } from "react"
import { Mail, MapPin, Phone } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { company, hasEmail, whatsappLink } from "@/lib/site-config"
import { Container, WhatsAppIcon } from "@/components/ui"
import { EnquiryForm, EnquiryFormFields } from "@/components/enquiry-form"
import { MapEmbed } from "@/components/map-embed"
import { Reveal } from "@/components/motion"

export const metadata = pageMeta({
  title: "Contact Us – Get a Quotation",
  description:
    "Call, WhatsApp or send an enquiry to Climora Engimech LLP, GIDC Odhav, Ahmedabad. Quotations for HVAC units, biogas dryers and ClinoX furniture.",
  path: "/contact",
})

export default function ContactPage() {
  const card =
    "flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#131933]"
  return (
    <>
      <section
        aria-labelledby="contact-title"
        className="border-b border-line bg-gradient-to-br from-slate-50 via-white to-[#eef8f4] py-12 dark:border-white/10 dark:from-[#0e1429] dark:via-[#0b1021] dark:to-[#0d1c24] sm:py-14"
      >
        <Container>
          <div className="animate-fade-up">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
              Get In Touch
            </span>
            <h1 id="contact-title" className="mt-3 text-2xl font-bold dark:text-white sm:text-3xl">
              Contact us
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted dark:text-slate-300 sm:text-base">
              Call, WhatsApp or send the form. We reply with a clear quotation.
            </p>
          </div>

          <ul className="mt-7 grid gap-5 md:grid-cols-3">
            <li>
              <Reveal delay={0} className="h-full">
                <div className={card}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3.5 text-base font-bold text-navy dark:text-white">Call</h2>
                  <ul className="mt-1.5 space-y-1">
                    {company.phones.map((p) => (
                      <li key={p.href}>
                        <a
                          href={p.href}
                          className="inline-flex min-h-10 items-center text-base font-semibold text-navy hover:text-brand hover:underline dark:text-slate-100 dark:hover:text-emerald-300"
                        >
                          {p.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                  {hasEmail ? (
                    <a
                      href={`mailto:${company.email}`}
                      className="mt-2 inline-flex items-center gap-2 break-all text-sm text-brand hover:underline dark:text-emerald-400"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {company.email}
                    </a>
                  ) : null}
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal delay={70} className="h-full">
                <div className={card}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-3.5 text-base font-bold text-navy dark:text-white">WhatsApp</h2>
                  <p className="mt-1 flex-1 text-sm text-muted dark:text-slate-300">Send photos, drawings or your requirement.</p>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-brand/40 bg-white px-4 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-brand dark:hover:text-white"
                  >
                    <WhatsAppIcon />
                    Chat on WhatsApp
                  </a>
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal delay={140} className="h-full">
                <div className={card}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand dark:bg-emerald-500/15 dark:text-emerald-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3.5 text-base font-bold text-navy dark:text-white">Office</h2>
                  <address className="mt-1 flex-1 not-italic text-sm text-muted dark:text-slate-300">
                    {company.address.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <a
                    href={company.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-brand hover:underline dark:text-emerald-400"
                  >
                    Get directions →
                  </a>
                </div>
              </Reveal>
            </li>
          </ul>
        </Container>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className="bg-white py-12 dark:bg-[#0b1021] sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <h2 id="enquiry-title" className="text-xl font-bold text-navy dark:text-white sm:text-2xl">
              Send an enquiry
            </h2>
            <p className="mt-1.5 text-sm text-muted dark:text-slate-300">Share a few details. We will call or WhatsApp you back.</p>
            <div className="mt-5 rounded-2xl border border-line bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#131933] sm:p-7">
              <Suspense fallback={<EnquiryFormFields />}>
                <EnquiryForm />
              </Suspense>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-2">
            <h2 className="text-xl font-bold text-navy dark:text-white sm:text-2xl">Find us</h2>
            <p className="mt-1.5 text-sm text-muted dark:text-slate-300">GIDC Odhav, Ahmedabad.</p>
            <MapEmbed className="mt-5" />
          </Reveal>
        </Container>
      </section>
    </>
  )
}

