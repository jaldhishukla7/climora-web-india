"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowRight, MapPin, Menu, Phone, X } from "lucide-react"
import { company, navLinks, quoteLink, whatsappLink } from "@/lib/site-config"
import { WhatsAppIcon } from "@/components/ui"
import { ThemeToggle } from "@/components/theme-toggle"

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/"
  if (href === "/products") return pathname === "/products" || (pathname.startsWith("/products/") && !pathname.startsWith("/products/clinox"))
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/"
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className={`sticky top-0 z-40 transition-shadow duration-300 ${scrolled ? "shadow-md shadow-slate-900/10" : ""}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Top Contact Bar with Both Phone Numbers */}
      <div className="on-dark bg-navy text-white dark:border-b dark:border-white/10 dark:bg-[#111633]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-1.5 text-xs sm:px-6">
          <div className="hidden items-center gap-2 text-white/90 md:flex">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
            <span>GIDC Odhav, Ahmedabad, Gujarat</span>
            <span className="text-white/30" aria-hidden="true">•</span>
            <span className="text-white/80">HVAC, Biogas &amp; ClinoX Manufacturer</span>
          </div>

          <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 md:w-auto md:justify-end">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {company.phones.map((phone, idx) => (
                <div key={phone.href} className="flex items-center gap-3">
                  {idx > 0 ? <span className="hidden text-white/30 sm:inline" aria-hidden="true">|</span> : null}
                  <a
                    href={phone.href}
                    className="group inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-emerald-300"
                  >
                    <Phone className="h-3 w-3 text-emerald-300 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-brand sm:inline-flex"
            >
              <WhatsAppIcon className="h-3 w-3" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-line bg-white/95 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#0e1429]/95">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="group flex min-w-0 items-center gap-2.5" aria-label={`${company.legalName} home`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface p-0.5 transition-transform duration-200 group-hover:scale-105 dark:border-white/15 dark:bg-white">
              <Image src={company.logoPath} alt="" width={40} height={40} priority className="h-full w-full rounded-lg object-contain" />
            </div>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight text-navy dark:text-white">Climora</span>
              <span className="text-[11px] font-medium text-muted dark:text-slate-400">Engimech LLP</span>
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
                      className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                        active
                          ? "bg-mint font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "text-ink hover:bg-slate-100 hover:text-navy dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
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
            <ThemeToggle />
            <Link
              href={quoteLink()}
              className="group hidden min-h-10 items-center gap-1.5 rounded-xl bg-brand px-4 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md md:inline-flex"
            >
              <span>Get Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-navy transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Smooth Mobile Drawer */}
        <nav
          id="mobile-menu"
          aria-label="Main"
          aria-hidden={!open}
          className={`grid overflow-hidden border-t border-line bg-white transition-all duration-300 ease-out dark:border-white/10 dark:bg-[#0e1429] lg:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] border-t-0 opacity-0"
          }`}
        >
          <div className="min-h-0">
            <ul className="mx-auto max-w-6xl space-y-1 px-4 py-3 sm:px-6">
              {navLinks.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      tabIndex={open ? 0 : -1}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-mint font-semibold text-brand dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "text-ink hover:bg-slate-50 hover:text-navy dark:text-slate-200 dark:hover:bg-white/10"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-40" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
              <li className="mt-2 border-t border-line pt-3 dark:border-white/10">
                <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-muted dark:text-slate-400">
                  Direct Contact
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {company.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      tabIndex={open ? 0 : -1}
                      className="flex min-h-11 items-center gap-2.5 rounded-xl border border-line bg-slate-50 px-3.5 text-sm font-semibold text-navy transition-colors hover:border-brand/40 hover:bg-mint dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4 text-brand dark:text-emerald-400" aria-hidden="true" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  )
}
