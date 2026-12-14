import { FileText, Phone } from "lucide-react"
import { primaryPhone, quoteLink, whatsappLink } from "@/lib/site-config"
import { ButtonLink, Container, WhatsAppIcon } from "@/components/ui"

interface QuoteCtaProps {
  title?: string
  text?: string
  /** Product name or slug to carry into WhatsApp and the form. */
  productName?: string
  productSlug?: string
}

/** Final call to action band: Call, WhatsApp, Get Quote. */
export function QuoteCta({
  title = "Need a quotation?",
  text = "Tell us what you need. We reply with a clear quote.",
  productName,
  productSlug,
}: QuoteCtaProps) {
  return (
    <section aria-labelledby="quote-cta-title" className="on-dark bg-navy py-12 sm:py-14">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="quote-cta-title" className="text-2xl font-bold text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-white/90">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={primaryPhone.href} variant="white">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Now
          </ButtonLink>
          <ButtonLink href={whatsappLink(productName ?? "")} variant="white">
            <WhatsAppIcon />
            WhatsApp
          </ButtonLink>
          <ButtonLink href={quoteLink(productSlug)} className="border-white">
            <FileText className="h-5 w-5" aria-hidden="true" />
            Get Quote
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
