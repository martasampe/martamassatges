import type { Metadata } from "next"
import Image from "next/image"
import { site } from "../../content/site"

export const metadata: Metadata = {
  title: `Sobre mi · ${site.name}`,
  description:
    "Marta Sampedro, naturòpata i massatgista holística amb més de 15 anys d'experiència. Formació en massatge tailandès a Tailàndia, aromaterapia científica i múltiples tècniques manuals.",
}

const formacio = [
  "Dietètica naturista, naturopatia i programació neurolingüística (PNL)",
  "Reflexologia podal i quiromassatge",
  "Massatge esportiu",
  "Massatge californià, línia de l'Esalen Institute",
  "Massatge tradicional tailandès · Chiang Mai, Tailàndia (2017)",
  "Massatge circulatori i anticellulític",
  "Massatge prenatal",
  "Aromaterapia científica i ús terapèutic d'olis essencials",
]

export default function SobreMiPage() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Capçalera */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Sobre mi</p>
          <h1 className="font-serif text-5xl md:text-6xl text-brun mb-3">Marta Sampedro</h1>
          <div className="w-10 h-px bg-terracota mx-auto mb-4" />
          <p className="text-brun-clar">Naturòpata · Massatgista Holística · Més de 15 anys d'experiència</p>
        </div>

        {/* Foto + text principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start mb-20">
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl shadow-brun/10">
            <Image
              src="/images/perfil.jpeg"
              alt="Marta Sampedro"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="space-y-5 text-brun-clar leading-relaxed">
            <p>
              La meva vocació neix del desig sincer de contribuir al benestar de les persones a través d'un treball rigorós, proper i respectuós. Per aquest motiu, sempre he considerat essencial mantenir una formació continuada i exercir la meva professió amb responsabilitat, honestedat i compromís.
            </p>
            <p>
              Després de formar-me i exercir professionalment com a ambientòloga, vaig sentir la necessitat d'orientar el meu recorregut cap al creixement personal i les teràpies naturals. L'any 2017 vaig viatjar a Chiang Mai, Tailàndia, per aprofundir en la tècnica i la filosofia del massatge tradicional tailandès. Aquesta experiència va ampliar la meva visió del treball corporal i continua essent una font d'inspiració en la meva manera d'entendre i aplicar el massatge.
            </p>
            <p>
              Integro tècnica, escolta i presència en cada sessió, adaptant cada massatge a les necessitats i a l'estat de la persona en el moment present. Amb més de quinze anys d'experiència treballant amb persones i realitats molt diverses, he desenvolupat una sòlida base tècnica i, alhora, una manera de treballar basada en l'escolta, la sensibilitat i la cura dels detalls.
            </p>
          </div>
        </div>

        {/* Formació */}
        <div className="bg-beix-fosc rounded-3xl p-10 mb-16">
          <h2 className="font-serif text-3xl text-brun mb-2">Formació</h2>
          <div className="w-8 h-px bg-terracota mb-8" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formacio.map((f) => (
              <li key={f} className="flex items-start gap-3 text-brun-clar text-sm">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracota flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Productes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <h2 className="font-serif text-3xl text-brun mb-5">Productes de qualitat</h2>
            <div className="space-y-4 text-brun-clar leading-relaxed">
              <p>
                Un dels aspectes que defineixen la meva manera de treballar és la cura en l'elecció dels productes. Treballo exclusivament amb olis vegetals ecològics d'alta qualitat i oleats elaborats a partir de plantes medicinals com l'hipèric, l'àrnica o la calèndula.
              </p>
              <p>
                Utilizo una selecció acurada d'olis essencials adaptada a cada situació, que permeten potenciar els beneficis del massatge, afavorint la recuperació muscular, el benestar de la pell, la relaxació del sistema nerviós i l'equilibri emocional.
              </p>
            </div>
          </div>
          <div className="relative h-64 rounded-2xl overflow-hidden">
            <Image src="/images/ambient.jpeg" alt="Olis essencials i productes naturals" fill className="object-cover" />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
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
