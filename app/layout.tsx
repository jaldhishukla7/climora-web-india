import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { SITE_URL, company } from "@/lib/site-config"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { MobileActionBar } from "@/components/mobile-action-bar"
import { LocalBusinessJsonLd } from "@/components/json-ld"
import "./globals.css"

const inter = localFont({
  src: "./fonts/InterVariable-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
})

const defaultDescription =
  "Climora Engimech LLP, Ahmedabad: HVAC manufacturer for air handling units, air washers, ventilation, clean rooms, biogas dryers and metal urban furniture."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${company.legalName} | HVAC Manufacturer in Ahmedabad`,
    template: `%s | ${company.legalName}`,
  },
  description: defaultDescription,
  applicationName: company.legalName,
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  formatDetection: { telephone: true, address: false, email: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: company.legalName,
    url: SITE_URL,
    description: defaultDescription,
    images: [{ url: company.ogImagePath, width: 1200, height: 630, alt: company.legalName }],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2B2D8E" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1021" },
  ],
  colorScheme: "light dark",
}

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={inter.variable} suppressHydrationWarning>
      <body className="has-action-bar bg-white text-ink antialiased transition-colors duration-200 dark:bg-[#0b1021] dark:text-slate-100">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <LocalBusinessJsonLd />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  )
}
