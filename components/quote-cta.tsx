import { FileText, Phone } from "lucide-react"
import { primaryPhone, quoteLink, whatsappLink } from "@/lib/site-config"
import { ButtonLink, Container, WhatsAppIcon } from "@/components/ui"
import { Reveal } from "@/components/motion"

interface QuoteCtaProps {
  title?: string
  text?: string
  /** Product name or slug to carry into WhatsApp and the form. */
  productName?: string
  productSlug?: string
}

/** Contained CTA card band: Call, WhatsApp, Get Quote. */
export function QuoteCta({
  title = "Need a quotation?",
  text = "Tell us what you need. We reply with a clear quote.",
  productName,
  productSlug,
}: QuoteCtaProps) {
  return (
    <section aria-labelledby="quote-cta-title" className="bg-white py-12 transition-colors dark:bg-[#0b1021] sm:py-14">
      <Container>
        <Reveal>
          <div className="on-dark flex flex-col gap-6 rounded-3xl bg-navy p-6 text-white shadow-lg dark:border dark:border-white/10 dark:bg-[#161c42] sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Request a Quote</p>
              <h2 id="quote-cta-title" className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                {title}
              </h2>
              <p className="mt-1.5 text-sm text-white/85 sm:text-base">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
              <ButtonLink href={primaryPhone.href} variant="white">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </ButtonLink>
              <ButtonLink href={whatsappLink(productName ?? "")} variant="white">
                <WhatsAppIcon />
                WhatsApp
              </ButtonLink>
              <ButtonLink href={quoteLink(productSlug)} className="border-brand">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Get Quote
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

