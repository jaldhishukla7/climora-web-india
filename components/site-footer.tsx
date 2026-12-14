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
    <footer className="on-dark bg-navy-dark text-white dark:border-t dark:border-white/10 dark:bg-[#070a17]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1">
              <Image src={company.logoPath} alt="" width={40} height={40} className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="text-base font-bold text-white">{company.legalName}</p>
              <p className="text-xs text-emerald-300">Ahmedabad, Gujarat</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            HVAC, biogas drying equipment and metal urban furniture. Made in Ahmedabad for projects across India.
          </p>
          {hasGstin ? <p className="mt-3 text-sm text-white/80">GSTIN: {company.gstin}</p> : null}
        </div>

        <nav aria-label="Products">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">Products</h2>
          <ul className="mt-3.5 space-y-2 text-sm">
            {[...hvac, ...biogas].map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="text-white/80 transition-colors hover:text-white hover:underline">
                  {p.shortName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="font-semibold text-emerald-300 hover:underline">
                All products
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">Company</h2>
          <ul className="mt-3.5 space-y-2 text-sm">
            {[
              { href: "/products/clinox", label: "ClinoX urban furniture" },
              { href: "/about", label: "About us" },
              { href: "/#industries", label: "Industries" },
              { href: "/#sustainability", label: "Sustainability" },
              { href: "/contact", label: "Contact" },
              { href: "/privacy", label: "Privacy notice" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 transition-colors hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">Contact</h2>
          <ul className="mt-3.5 space-y-2.5 text-sm text-white/85">
            {company.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="inline-flex items-center gap-2 transition-colors hover:text-emerald-300 hover:underline">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>{p.display}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-300 hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>WhatsApp us</span>
              </a>
            </li>
            {hasEmail ? (
              <li>
                <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 break-all hover:text-emerald-300 hover:underline">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>{company.email}</span>
                </a>
              </li>
            ) : null}
            <li className="flex gap-2 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              <address className="not-italic text-white/80">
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
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/75 sm:px-6 sm:text-sm">
          © {year} {company.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

