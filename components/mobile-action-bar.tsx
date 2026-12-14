import Link from "next/link"
import { FileText, Phone } from "lucide-react"
import { primaryPhone, quoteLink, whatsappLink } from "@/lib/site-config"
import { WhatsAppIcon } from "@/components/ui"

/** Sticky bottom bar on phones: Call | WhatsApp | Get Quote. */
export function MobileActionBar() {
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-sm font-semibold"
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_8px_rgba(0,0,0,0.08)] md:hidden"
    >
      <ul className="flex">
        <li className="flex flex-1">
          <a href={primaryPhone.href} className={`${item} text-navy`}>
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call
          </a>
        </li>
        <li className="flex flex-1 border-x border-line">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${item} text-brand`}>
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
        </li>
        <li className="flex flex-1">
          <Link href={quoteLink()} className={`${item} bg-brand text-white`}>
            <FileText className="h-5 w-5" aria-hidden="true" />
            Get Quote
          </Link>
        </li>
      </ul>
    </nav>
  )
}
