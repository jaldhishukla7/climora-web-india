import { ExternalLink } from "lucide-react"
import { company } from "@/lib/site-config"

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-surface shadow-xs dark:border-white/10 dark:bg-[#131933] ${className}`}>
      <iframe
        src={company.mapEmbedUrl}
        title="Map: Climora office, Maruti Estate, GIDC Odhav, Ahmedabad"
        className="block h-72 w-full sm:h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <p className="border-t border-line bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-[#131933]">
        <a
          href={company.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline dark:text-emerald-400"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </p>
    </div>
  )
}

