import { SITE_URL, buildAbsoluteUrl, company, hasEmail, hasGstin } from "@/lib/site-config"

/** LocalBusiness structured data for the Ahmedabad office. */
export function LocalBusinessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: company.legalName,
    url: SITE_URL,
    logo: buildAbsoluteUrl(company.logoPath),
    image: buildAbsoluteUrl(company.ogImagePath),
    description:
      "HVAC manufacturer in Ahmedabad: air handling units, air washers, ventilation, clean room systems, biogas dryers and metal urban furniture.",
    telephone: company.phones[0].e164,
    contactPoint: company.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.e164,
      contactType: "sales",
      areaServed: "IN",
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.streetAddress,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
    areaServed: { "@type": "Country", name: "India" },
    hasMap: company.mapLink,
  }
  if (hasEmail) data.email = company.email
  if (hasGstin) data.taxID = company.gstin

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values come from our own config.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
