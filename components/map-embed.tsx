import { company } from "@/lib/site-config"

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-mint ${className}`}>
      <iframe
        src={company.mapEmbedUrl}
        title="Map: Climora office, Maruti Estate, GIDC Odhav, Ahmedabad"
        className="block h-72 w-full sm:h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <p className="border-t border-line bg-white px-4 py-3 text-sm">
        <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
          Open in Google Maps
        </a>
      </p>
    </div>
  )
}
