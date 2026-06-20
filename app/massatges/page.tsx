import type { Metadata } from "next"
import Image from "next/image"
import { services, giftCard } from "../../content/services"
import { site } from "../../content/site"

export const metadata: Metadata = {
  title: `Massatges · ${site.name}`,
  description:
    "Descobreix tots els massatges terapèutics i holístics: descontracturant, esportiu, relaxant, lomi-lomi, californià, tailandès, prenatal, reflexologia i craneofacial. Girona i Empordà.",
}

export default function MassatgesPage() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Serveis</p>
          <h1 className="font-serif text-5xl md:text-6xl text-brun mb-3">Massatges</h1>
          <div className="w-10 h-px bg-terracota mx-auto mb-5" />
          <p className="text-brun-clar max-w-xl mx-auto leading-relaxed">
            Cada sessió s'adapta de manera individualitzada, tenint en compte el moment vital, les necessitats i els objectius de cada persona.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((s, i) => (
            <div
              key={s.slug}
              className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              {s.image && (
                <div className={`relative h-72 rounded-2xl overflow-hidden shadow-lg shadow-brun/10 ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}>
                  <Image src={s.image} alt={s.name} fill className="object-cover" />
                </div>
              )}
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <h2 className="font-serif text-3xl text-brun mb-3">{s.name}</h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  {s.durations.map((d) => (
                    <span
                      key={d.minutes}
                      className="text-sm bg-sage/15 text-sage-fosc px-3 py-1 rounded-full border border-sage/20"
                    >
                      {d.minutes} min · {d.price}€
                    </span>
                  ))}
                </div>
                <p className="text-brun-clar leading-relaxed mb-4">{s.description}</p>
                <p className="text-sm text-brun-clar border-l-2 border-terracota pl-4 italic">
                  <span className="not-italic font-medium text-brun">Ideal per a: </span>
                  {s.ideal}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Val Regal */}
        <div className="mt-20 bg-sage-fosc text-beix rounded-3xl p-10 md:p-14 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-4">Vals Regal</p>
          <h2 className="font-serif text-4xl mb-3">{giftCard.title}</h2>
          <div className="w-10 h-px bg-terracota mx-auto mb-6" />
          <p className="text-beix/80 max-w-lg mx-auto leading-relaxed mb-8">{giftCard.description}</p>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-terracota text-white px-8 py-4 rounded-full hover:bg-terracota/85 transition-all duration-300 hover:shadow-lg tracking-wide text-sm"
          >
            Demanar val regal
          </a>
        </div>

        {/* CTA reserva */}
        <div className="mt-14 text-center">
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-sage-fosc text-beix px-8 py-4 rounded-full hover:bg-brun transition-all duration-300 tracking-wide text-sm"
          >
            Reserva la teva sessió per WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
