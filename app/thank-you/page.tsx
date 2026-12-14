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
    <section aria-labelledby="thanks-title" className="bg-surface py-16 dark:bg-[#0e1924] sm:py-20">
      <Container className="max-w-xl text-center">
        <div className="animate-fade-up rounded-2xl border border-line bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#131933] sm:p-10">
          <CheckCircle2 className="mx-auto h-14 w-14 text-brand dark:text-emerald-400" aria-hidden="true" />
          <h1 id="thanks-title" className="mt-4 text-2xl font-bold dark:text-white sm:text-3xl">
            Thank you. We got your enquiry.
          </h1>
          <p className="mt-3 text-base">Our team will call or WhatsApp you soon.</p>
          <p className="mt-1 text-sm text-muted dark:text-slate-400">In a hurry? Call us now.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={primaryPhone.href}>
              <Phone className="h-4 w-4" aria-hidden="true" />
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
        </div>
      </Container>
    </section>
  )
}

