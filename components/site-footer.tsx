import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { company, hasEmail, hasGstin, whatsappLink } from "@/lib/site-config"
import { products } from "@/lib/products-data"
import { WhatsAppIcon } from "@/components/ui"

export function SiteFooter() {
  const year = new Date().getFullYear()
  const hvac = products.filter((p) => p.category === "hvac").slice(0, 5)
  const biogas = products.filter((p) => p.category === "biogas")

  return (
    <footer className="on-dark bg-navy-dark text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src={company.logoPath} alt="" width={48} height={48} className="h-12 w-12 rounded-full bg-white" />
            <p className="text-lg font-bold">{company.legalName}</p>
          </div>
          <p className="mt-4 text-white/85">
            HVAC, biogas drying equipment and metal urban furniture. Made in Ahmedabad for projects across India.
          </p>
          {hasGstin ? <p className="mt-3 text-sm text-white/85">GSTIN: {company.gstin}</p> : null}
        </div>

        <nav aria-label="Products">
          <h2 className="font-semibold text-white">Products</h2>
          <ul className="mt-3 space-y-2">
            {[...hvac, ...biogas].map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="text-white/85 hover:text-white hover:underline">
                  {p.shortName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="font-semibold text-white hover:underline">
                All products
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="font-semibold text-white">Company</h2>
          <ul className="mt-3 space-y-2">
            {[
              { href: "/products/clinox", label: "ClinoX urban furniture" },
              { href: "/about", label: "About us" },
              { href: "/#industries", label: "Industries" },
              { href: "/#sustainability", label: "Sustainability" },
              { href: "/contact", label: "Contact" },
              { href: "/privacy", label: "Privacy notice" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/85 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold text-white">Contact</h2>
          <ul className="mt-3 space-y-3 text-white/85">
            {company.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="inline-flex items-center gap-2 hover:text-white hover:underline">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                WhatsApp us
              </a>
            </li>
            {hasEmail ? (
              <li>
                <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 break-all hover:text-white hover:underline">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {company.email}
                </a>
              </li>
            ) : null}
            <li className="flex gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <address className="not-italic">
                {company.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-white/80 sm:px-6">
          © {year} {company.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
