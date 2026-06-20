import type { Metadata } from "next"
import { workshop } from "../../content/services"
import { site } from "../../content/site"

export const metadata: Metadata = {
  title: `Tallers · ${site.name}`,
  description:
    "Taller pràctic de massatge per al dia a dia. Aprèn a realitzar un massatge complet amb tècnica tailandesa. Girona i Empordà.",
}

export default function TallersPage() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Tallers</p>
          <h1 className="font-serif text-5xl md:text-6xl text-brun mb-3">{workshop.name}</h1>
          <div className="w-10 h-px bg-terracota mx-auto mb-5" />
          <p className="font-serif text-2xl text-brun-clar">{workshop.subtitle}</p>
        </div>

        <div className="bg-beix-fosc rounded-3xl p-10 mb-12">
          <p className="text-brun-clar leading-relaxed text-lg mb-8">{workshop.description}</p>

          <h2 className="font-serif text-2xl text-brun mb-5">Informació pràctica</h2>
          <ul className="space-y-3">
            {workshop.details.map((d) => (
              <li key={d} className="flex items-start gap-3 text-brun-clar">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracota flex-shrink-0" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-sage-fosc text-beix rounded-3xl p-10 md:p-14 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-4">Dates</p>
          <h2 className="font-serif text-3xl mb-3">Proper taller</h2>
          <div className="w-10 h-px bg-terracota mx-auto mb-6" />
          <p className="text-beix/75 mb-8 max-w-md mx-auto leading-relaxed">
            Escriu-me per WhatsApp per saber les properes dates disponibles i reservar la teva plaça.
          </p>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-terracota text-white px-8 py-4 rounded-full hover:bg-terracota/85 transition-all duration-300 hover:shadow-lg tracking-wide text-sm"
          >
            Consultar properes dates
          </a>
        </div>
      </div>
    </div>
  )
}
