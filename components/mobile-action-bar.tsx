import Link from "next/link"
import { FileText, Phone } from "lucide-react"
import { primaryPhone, quoteLink, whatsappLink } from "@/lib/site-config"
import { WhatsAppIcon } from "@/components/ui"

/** Sticky bottom bar on phones: Call | WhatsApp | Get Quote. */
export function MobileActionBar() {
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-transform active:scale-95"
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-[#0e1429]/95 md:hidden"
    >
      <ul className="flex">
        <li className="flex flex-1">
          <a href={primaryPhone.href} className={`${item} text-navy dark:text-slate-100`}>
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call
          </a>
        </li>
        <li className="flex flex-1 border-x border-line dark:border-white/10">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${item} text-brand dark:text-emerald-400`}>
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

