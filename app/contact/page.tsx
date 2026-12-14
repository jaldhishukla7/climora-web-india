import { Suspense } from "react"
import { Mail, MapPin, Phone } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { company, hasEmail, whatsappLink } from "@/lib/site-config"
import { Container, WhatsAppIcon } from "@/components/ui"
import { EnquiryForm, EnquiryFormFields } from "@/components/enquiry-form"
import { MapEmbed } from "@/components/map-embed"

export const metadata = pageMeta({
  title: "Contact Us – Get a Quotation",
  description:
    "Call, WhatsApp or send an enquiry to Climora Engimech LLP, GIDC Odhav, Ahmedabad. Quotations for HVAC units, biogas dryers and ClinoX furniture.",
  path: "/contact",
})

export default function ContactPage() {
  const card = "flex h-full flex-col rounded-xl border border-line bg-white p-5 transition-shadow hover:shadow-md"
  return (
    <>
      <section aria-labelledby="contact-title" className="bg-mint py-10 sm:py-14">
        <Container>
          <h1 id="contact-title" className="text-3xl font-bold sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-3 max-w-2xl">Call, WhatsApp or send the form. We reply with a clear quotation.</p>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            <li>
              <div className={card}>
                <Phone className="h-7 w-7 text-brand" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-semibold">Call</h2>
                <ul className="mt-1">
                  {company.phones.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} className="inline-flex min-h-12 items-center text-lg font-semibold text-navy hover:text-brand hover:underline">
                        {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
                {hasEmail ? (
                  <a href={`mailto:${company.email}`} className="mt-2 inline-flex items-center gap-2 break-all text-brand hover:underline">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {company.email}
                  </a>
                ) : null}
              </div>
            </li>
            <li>
              <div className={card}>
                <WhatsAppIcon className="h-7 w-7 text-brand" />
                <h2 className="mt-3 text-lg font-semibold">WhatsApp</h2>
                <p className="mt-1 text-muted">Send photos, drawings or your requirement.</p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-brand bg-white px-4 font-semibold text-brand hover:bg-brand hover:text-white"
                >
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
              </div>
            </li>
            <li>
              <div className={card}>
                <MapPin className="h-7 w-7 text-brand" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-semibold">Office</h2>
                <address className="mt-1 not-italic">
                  {company.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-12 items-center font-semibold text-brand hover:underline">
                  Get directions
                </a>
              </div>
            </li>
          </ul>
        </Container>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className="bg-white py-10 sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 id="enquiry-title" className="text-2xl font-bold sm:text-3xl">
              Send an enquiry
            </h2>
            <p className="mt-2 text-muted">Share a few details. We will call or WhatsApp you back.</p>
            <div className="mt-6">
              <Suspense fallback={<EnquiryFormFields />}>
                <EnquiryForm />
              </Suspense>
            </div>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold">Find us</h2>
            <p className="mt-2 text-muted">GIDC Odhav, Ahmedabad.</p>
            <MapEmbed className="mt-6" />
          </div>
        </Container>
      </section>
    </>
  )
}
