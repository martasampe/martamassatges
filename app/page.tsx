import Image from "next/image"
import Link from "next/link"
import { site } from "../content/site"
import { services } from "../content/services"
import TestimonialsCarousel from "./_components/TestimonialsCarousel"
import BenefitsSection from "./_components/BenefitsSection"

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[90vh] min-h-[560px] flex items-center">
        <Image
          src="/images/sala.jpeg"
          alt="Sala de massatges"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brun/75 via-brun/50 to-brun/20" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-beix">
          <p className="text-xs uppercase tracking-[0.3em] mb-6 text-terracota font-sans">
            Massatges Terapèutics i Holístics · Empordà i Girona
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light leading-tight mb-4 max-w-2xl">
            El teu cos sap el que necessita.
          </h1>
          <div className="w-10 h-px bg-terracota mb-6" />
          <p className="text-xl md:text-2xl font-serif font-light mb-10 text-beix/85 italic">
            Torna a la teva essència.
          </p>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-terracota text-white px-8 py-4 rounded-full text-sm tracking-wide hover:bg-terracota/85 transition-all duration-300 hover:shadow-lg"
          >
            Reserva la teva sessió
          </a>
        </div>
      </section>

      {/* BENEFICIS */}
      <BenefitsSection />

      {/* SERVEIS */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Tractaments</p>
            <h2 className="font-serif text-4xl md:text-5xl text-brun mb-3">Massatges</h2>
            <div className="w-10 h-px bg-terracota mx-auto mb-5" />
            <p className="text-brun-clar max-w-xl mx-auto">
              Cada sessió s'adapta de manera individualitzada a les teves necessitats i al teu estat en el moment present.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.slug}
                className="bg-beix-fosc rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-sage/10 transition-all duration-300 group"
              >
                {s.image && (
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-serif text-xl text-brun mb-3">{s.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {s.durations.map((d) => (
                      <span
                        key={d.minutes}
                        className="text-xs bg-sage/15 text-sage-fosc px-3 py-1 rounded-full border border-sage/20"
                      >
                        {d.minutes} min · {d.price}€
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-brun-clar line-clamp-3 leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              href="/massatges"
              className="inline-block border border-brun text-brun px-8 py-3 rounded-full hover:bg-brun hover:text-beix transition-all duration-300 tracking-wide text-sm"
            >
              Veure tots els massatges
            </Link>
          </div>
        </div>
      </section>

      {/* FRASE CITA */}
      <section className="py-16 px-6 bg-sage-fosc">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-serif text-2xl md:text-3xl text-beix font-light leading-relaxed italic">
            &ldquo;Escolta el teu cos. Ell sap el camí de tornada a l'equilibri.&rdquo;
          </p>
          <div className="w-10 h-px bg-terracota mx-auto mt-6" />
        </div>
      </section>

      {/* SOBRE MI */}
      <section className="py-24 px-6 bg-beix-fosc">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div className="relative h-[440px] rounded-2xl overflow-hidden shadow-xl shadow-brun/10">
            <Image
              src="/images/perfil.jpeg"
              alt="Marta Sampedro, massatgista"
              fill
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Sobre mi</p>
            <h2 className="font-serif text-4xl text-brun mb-3 leading-tight">
              Soc la Marta Sampedro, naturòpata i massatgista holística.
            </h2>
            <div className="w-10 h-px bg-terracota mb-6" />
            <p className="text-brun-clar leading-relaxed mb-4">
              Fa més de 15 anys que acompanyo persones com tu a trobar alleujament real i durador a través del massatge terapèutic. La meva autèntica vocació és acompanyar les persones en el seu procés de millora a través d'un massatge terapèutic precís i profund.
            </p>
            <p className="text-brun-clar leading-relaxed mb-8">
              Treballo combinant diferents disciplines de massatge, fruit d'una trajectòria professional i d'una formació que m'ha dut des d'aquí fins a Tailàndia per aprendre tècniques en origen.
            </p>
            <Link
              href="/sobre-mi"
              className="inline-block border border-brun text-brun px-6 py-3 rounded-full hover:bg-brun hover:text-beix transition-all duration-300 text-sm tracking-wide"
            >
              Conèixer la meva trajectòria
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIS */}
      <section id="testimonis" className="py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Testimonis</p>
            <h2 className="font-serif text-4xl md:text-5xl text-brun mb-3">
              El que diuen les persones que m'han visitat
            </h2>
            <div className="w-10 h-px bg-terracota mx-auto" />
          </div>
          <TestimonialsCarousel />
        </div>
      </section>

      {/* UBICACIONS + CONTACTE */}
      <section id="contacte" className="py-24 px-6 bg-beix-fosc">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Ubicació</p>
            <h2 className="font-serif text-4xl md:text-5xl text-brun mb-3">On trobar-me</h2>
            <div className="w-10 h-px bg-terracota mx-auto mb-5" />
            <p className="text-brun-clar max-w-xl mx-auto">
              Reserva la teva sessió a través de WhatsApp. Et respondré el més aviat possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
            {site.locations.map((loc) => (
              <div key={loc.name} className="bg-beix rounded-2xl p-7 border border-sage/10">
                <h3 className="font-serif text-xl text-brun mb-1">{loc.name}</h3>
                {loc.city && (
                  <p className="text-xs uppercase tracking-wider text-terracota mb-3">{loc.city}</p>
                )}
                <p className="text-sm text-brun-clar mb-3 leading-relaxed">{loc.description}</p>
                {loc.address && (
                  <p className="text-sm text-brun-clar mb-4">{loc.address}</p>
                )}
                {loc.mapsUrl && (
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-sage-fosc underline underline-offset-2 hover:text-brun transition-colors"
                  >
                    Veure al mapa
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full text-sm tracking-wide hover:opacity-90 hover:shadow-lg transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Escriu-me per WhatsApp · {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
