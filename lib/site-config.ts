/**
 * All company details live here. Edit this file to change the phone numbers,
 * address, email, GSTIN or site URL everywhere on the website.
 *
 * Values written as {{SOMETHING}} are placeholders. Any line that uses a
 * placeholder is hidden on the website until you replace it with a real value.
 */

export const SITE_URL = "https://www.climoraindia.com"

export const company = {
  legalName: "Climora Engimech LLP",
  brandName: "Climora",
  logoPath: "/images/climora-logo.png",
  ogImagePath: "/og-image.png",

  address: {
    lines: ["13, Maruti Estate, Road Number 52", "GIDC Odhav, Ahmedabad", "Gujarat 382415, India"],
    streetAddress: "13, Maruti Estate, Road Number 52, GIDC Odhav",
    locality: "Ahmedabad",
    region: "Gujarat",
    postalCode: "382415",
    country: "IN",
  },
  officeLine: "Office in Ahmedabad, Gujarat",

  phones: [
    { display: "+91 81418 48212", href: "tel:+918141848212", e164: "+918141848212" },
    { display: "+91 98983 53202", href: "tel:+919898353202", e164: "+919898353202" },
  ],

  whatsappNumber: "918141848212",
  whatsappText: "Hello Climora, I want a quotation for ",

  email: "{{EMAIL}}",
  gstin: "{{GSTIN}}",

  mapEmbedUrl:
    "https://maps.google.com/maps?q=13%2C%20Maruti%20Estate%2C%20Road%20Number%2052%2C%20GIDC%20Odhav%2C%20Ahmedabad%2C%20Gujarat%20382415&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=13%2C%20Maruti%20Estate%2C%20Road%20Number%2052%2C%20GIDC%20Odhav%2C%20Ahmedabad%2C%20Gujarat%20382415",
} as const

/** True when a value has been filled in (is not empty and not a {{placeholder}}). */
export function isFilled(value: string | undefined | null): value is string {
  if (!value) return false
  const v = value.trim()
  return v.length > 0 && !/^\{\{.*\}\}$/.test(v)
}

export const primaryPhone = company.phones[0]

export const hasEmail = isFilled(company.email)
export const hasGstin = isFilled(company.gstin)

/** WhatsApp link. Pass a product name to add it to the message. */
export function whatsappLink(subject = ""): string {
  const text = `${company.whatsappText}${subject}`
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`
}

/** Link to the enquiry form, optionally with a product already chosen. */
export function quoteLink(productSlug?: string): string {
  return productSlug ? `/contact?product=${encodeURIComponent(productSlug)}#enquiry` : "/contact#enquiry"
}

export function buildAbsoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`
  return clean === "/" ? SITE_URL : `${SITE_URL}${clean}`
}

export interface NavItem {
  href: string
  label: string
}

/** Main menu: 5 items only. */
export const navLinks: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/products/clinox", label: "ClinoX" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]
