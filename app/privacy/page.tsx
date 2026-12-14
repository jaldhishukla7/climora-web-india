import Link from "next/link"
import { pageMeta } from "@/lib/seo"
import { company, hasEmail, primaryPhone } from "@/lib/site-config"
import { Container } from "@/components/ui"

export const metadata = pageMeta({
  title: "Privacy Notice",
  description:
    "How Climora Engimech LLP uses the details you send through our enquiry form, and how to ask for correction or deletion under the DPDP Act, 2023.",
  path: "/privacy",
})

export default function PrivacyPage() {
  const h2 = "mt-10 text-2xl font-bold"
  return (
    <section aria-labelledby="privacy-title" className="bg-white py-10 sm:py-14">
      <Container className="max-w-3xl">
        <h1 id="privacy-title" className="text-3xl font-bold sm:text-4xl">
          Privacy notice
        </h1>
        <p className="mt-3 text-muted">Last updated: December 2026</p>
        <p className="mt-5">
          This notice explains how {company.legalName} (&quot;Climora&quot;, &quot;we&quot;) uses your details. It follows the
          Digital Personal Data Protection Act, 2023 (DPDP Act).
        </p>

        <h2 className={h2}>What the form collects</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-6">
          <li>Name, company name, mobile number and email</li>
          <li>City, state and PIN code</li>
          <li>Product, airflow and your message</li>
          <li>Your consent to be contacted</li>
        </ul>
        <p className="mt-3">Only name, mobile, city, state and product are required. The rest is your choice.</p>

        <h2 className={h2}>Why we collect it</h2>
        <p className="mt-3">
          We use your details only to reply to your enquiry, prepare a quotation and follow up on it. We do not sell your
          details. We do not send marketing messages without asking you.
        </p>

        <h2 className={h2}>Who receives it</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-6">
          <li>Our sales and engineering team in Ahmedabad.</li>
          <li>
            Netlify, Inc., which hosts this website and stores form entries for us. Their servers may be outside India.
          </li>
          <li>If you use WhatsApp or call us, that service also handles your message or call.</li>
        </ul>

        <h2 className={h2}>Maps</h2>
        <p className="mt-3">
          Our contact and about pages show a Google Maps map. Google may collect data when the map loads. See Google&apos;s
          privacy policy for details.
        </p>

        <h2 className={h2}>How long we keep it</h2>
        <p className="mt-3">
          We keep enquiry details while we handle your enquiry and for our business records. We delete them when no longer
          needed, or sooner if you ask.
        </p>

        <h2 className={h2}>Your rights</h2>
        <p className="mt-3">You can ask us to:</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-6">
          <li>Tell you what details we hold about you</li>
          <li>Correct or update your details</li>
          <li>Delete your details</li>
          <li>Withdraw your consent to be contacted</li>
        </ul>

        <h2 className={h2}>How to contact us</h2>
        <p className="mt-3">To use these rights or ask a question, contact us:</p>
        <ul className="mt-3 space-y-1.5">
          <li>
            Phone:{" "}
            <a href={primaryPhone.href} className="font-semibold text-brand underline">
              {primaryPhone.display}
            </a>
          </li>
          {hasEmail ? (
            <li>
              Email:{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand underline">
                {company.email}
              </a>
            </li>
          ) : null}
          <li>
            Post: {company.legalName}, {company.address.lines.join(", ")}
          </li>
        </ul>
        <p className="mt-3">We will reply within a reasonable time.</p>

        <p className="mt-10">
          <Link href="/contact" className="font-semibold text-brand underline">
            Back to contact page
          </Link>
        </p>
      </Container>
    </section>
  )
}
