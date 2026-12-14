import type { Metadata } from "next"
import { ButtonLink, Container } from "@/components/ui"

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-mint py-16 sm:py-24">
      <Container className="max-w-2xl text-center">
        <p className="text-5xl font-bold text-brand">404</p>
        <h1 id="nf-title" className="mt-3 text-3xl font-bold sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-lg">This page does not exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Go to home</ButtonLink>
          <ButtonLink href="/products" variant="outline">
            View products
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
