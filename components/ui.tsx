import Link from "next/link"
import type { ReactNode } from "react"

type Variant = "primary" | "outline" | "whatsapp" | "white"

const variantClass: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark border-brand hover:border-brand-dark",
  outline: "bg-white text-navy border-navy hover:bg-navy hover:text-white",
  whatsapp: "bg-white text-brand border-brand hover:bg-brand hover:text-white",
  white: "bg-white text-navy border-white hover:bg-mint",
}

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 px-5 py-2.5 text-base font-semibold transition-colors"

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  /** Use for tel:, wa.me and other links outside the site. */
  external?: boolean
  ariaLabel?: string
}

export function ButtonLink({ href, children, variant = "primary", className = "", external, ariaLabel }: ButtonLinkProps) {
  const cls = `${base} ${variantClass[variant]} ${className}`
  const isOutside = external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")
  if (isOutside) {
    const newTab = href.startsWith("http")
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>
}

interface SectionProps {
  id?: string
  title: string
  intro?: string
  children: ReactNode
  tone?: "white" | "mint"
  /** Use "h1" for the first heading on inner pages. */
  as?: "h1" | "h2"
}

export function Section({ id, title, intro, children, tone = "white", as = "h2" }: SectionProps) {
  const Heading = as
  const headingId = id ? `${id}-title` : undefined
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-12 sm:py-16 ${tone === "mint" ? "bg-mint" : "bg-white"}`}
    >
      <Container>
        <Heading id={headingId} className={`${as === "h1" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"} font-bold`}>
          {title}
        </Heading>
        {intro ? <p className="mt-3 max-w-2xl text-muted">{intro}</p> : null}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  )
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.26-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}
