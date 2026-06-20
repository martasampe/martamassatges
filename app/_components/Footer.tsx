import Link from "next/link"
import { site } from "../../content/site"

export default function Footer() {
  return (
    <footer className="bg-brun text-beix/75 py-14 mt-20 border-t-2 border-terracota/40">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-serif text-xl text-beix mb-2">{site.name}</p>
          <p className="text-sm leading-relaxed">{site.tagline}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-beix mb-3 uppercase tracking-[0.2em]">Navegació</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-beix transition-colors">Inici</Link></li>
            <li><Link href="/massatges" className="hover:text-beix transition-colors">Massatges</Link></li>
            <li><Link href="/tallers" className="hover:text-beix transition-colors">Tallers</Link></li>
            <li><Link href="/sobre-mi" className="hover:text-beix transition-colors">Sobre mi</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-beix mb-3 uppercase tracking-[0.2em]">Contacte</p>
          <div className="space-y-2 text-sm">
            <p>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-beix transition-colors"
              >
                WhatsApp: {site.phone}
              </a>
            </p>
            {site.locations.slice(0, 2).map((loc) => (
              <p key={loc.name} className="leading-snug">
                <span className="text-beix">{loc.name}</span>
                {loc.city && ` · ${loc.city}`}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-beix/10 text-xs text-beix/35 text-center tracking-wide">
        © {new Date().getFullYear()} {site.name}. Tots els drets reservats.
      </div>
    </footer>
  )
}
