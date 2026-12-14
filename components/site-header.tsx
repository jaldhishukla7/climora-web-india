"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, Phone, X } from "lucide-react"
import { company, navLinks, primaryPhone, quoteLink } from "@/lib/site-config"

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/"
  if (href === "/products") return pathname === "/products" || (pathname.startsWith("/products/") && !pathname.startsWith("/products/clinox"))
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/"
  const [open, setOpen] = useState(false)

  // Close the mobile menu after navigation.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Close on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px]">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label={`${company.legalName} home`}>
          <Image src={company.logoPath} alt="" width={44} height={44} priority className="h-10 w-10 lg:h-11 lg:w-11" />
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-navy">Climora</span>
            <span className="text-xs font-medium text-muted">Engimech LLP</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md px-3 py-2 font-medium transition-colors ${
                      active ? "bg-mint text-brand" : "text-ink hover:bg-mint hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={primaryPhone.href}
            className="hidden items-center gap-2 rounded-md px-2 py-2 font-semibold text-navy hover:text-brand lg:inline-flex"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {primaryPhone.display}
          </a>
          <Link
            href={quoteLink()}
            className="hidden min-h-12 items-center rounded-lg bg-brand px-5 font-semibold text-white hover:bg-brand-dark md:inline-flex"
          >
            Get Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-line text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="border-t border-line bg-white lg:hidden"
      >
        <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
          {navLinks.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-md px-3 text-lg font-medium ${
                    active ? "bg-mint text-brand" : "text-ink hover:bg-mint"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
          <li className="mt-1 border-t border-line pt-2">
            <a href={primaryPhone.href} className="flex min-h-12 items-center gap-2 px-3 font-semibold text-navy">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {primaryPhone.display}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
