import { CheckCircle2, Phone } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { primaryPhone, whatsappLink } from "@/lib/site-config"
import { ButtonLink, Container, WhatsAppIcon } from "@/components/ui"

export const metadata = pageMeta({
  title: "Thank You",
  description: "Your enquiry has reached Climora Engimech LLP. We will contact you soon.",
  path: "/thank-you",
  index: false,
})

export default function ThankYouPage() {
  return (
    <section aria-labelledby="thanks-title" className="bg-mint py-16 sm:py-24">
      <Container className="max-w-2xl text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-brand" aria-hidden="true" />
        <h1 id="thanks-title" className="mt-4 text-3xl font-bold sm:text-4xl">
          Thank you. We got your enquiry.
        </h1>
        <p className="mt-4 text-lg">Our team will call or WhatsApp you soon.</p>
        <p className="mt-1 text-muted">In a hurry? Call us now.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={primaryPhone.href}>
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Now
          </ButtonLink>
          <ButtonLink href={whatsappLink()} variant="whatsapp">
            <WhatsAppIcon />
            WhatsApp
          </ButtonLink>
          <ButtonLink href="/products" variant="outline">
            Back to products
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
