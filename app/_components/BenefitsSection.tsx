const benefits = [
  {
    color: "bg-[#E8A87C]",
    textColor: "text-[#7A3B10]",
    lightBg: "bg-[#FDF0E6]",
    border: "border-[#E8A87C]/40",
    label: "Contractures i dolor",
    headline: "Portes dies amb la mateixa tensió?",
    desc: "Trapezis carregats, coll tens, esquena que no et deixa en pau. El massatge descontracturant treballa directament el múscul afectat per eliminar el punt de tensió i recuperar la mobilitat natural.",
    tags: ["Dolor d'esquena", "Coll i trapezis", "Espatlles", "Zones contracturades"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <circle cx="32" cy="32" r="28" fill="#E8A87C" opacity="0.2" />
        <path d="M20 44 C20 44 24 32 32 28 C40 24 44 20 44 20" stroke="#E8A87C" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 28 C20 28 26 30 32 28 C38 26 42 22 44 20" stroke="#C4704A" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="28" r="4" fill="#C4704A" />
        <path d="M32 24 L32 20M28 26 L24 23M36 26 L40 23" stroke="#C4704A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    color: "bg-[#7BB0AD]",
    textColor: "text-[#1A4948]",
    lightBg: "bg-[#EAF3F3]",
    border: "border-[#7BB0AD]/40",
    label: "Circulació i pesadesa",
    headline: "Cames pesades, inflades o cansades?",
    desc: "El massatge circulatori i el drenatge limfàtic activen el retorn venós, redueixen la sensació de pesadesa i milloren l'oxigenació dels teixits. Nota la diferència des de la primera sessió.",
    tags: ["Cames pesades", "Inflor", "Retenció de líquids", "Sensació de lleugeresa"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <circle cx="32" cy="32" r="28" fill="#7BB0AD" opacity="0.2" />
        <path d="M32 14 C32 14 22 22 22 30 C22 38 32 42 32 50 C32 42 42 38 42 30 C42 22 32 14 32 14Z" fill="#7BB0AD" opacity="0.5" />
        <path d="M32 18 C32 18 25 25 25 30 C25 36 32 40 32 46" stroke="#2D7A72" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M28 28 C28 28 32 24 36 28" stroke="#2D7A72" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    color: "bg-[#A8C89A]",
    textColor: "text-[#2D5A20]",
    lightBg: "bg-[#EEF5EB]",
    border: "border-[#A8C89A]/40",
    label: "Esport i recuperació",
    headline: "El teu cos aguanta molt. Deixa'l recuperar.",
    desc: "Corredors, ciclistes, esportistes o persones amb molta activitat física: el massatge esportiu allibera la sobrecàrrega muscular, millora la flexibilitat i prevé lesions. Rendeix més, descansa millor.",
    tags: ["Sobrecàrrega muscular", "Prevenció de lesions", "Flexibilitat", "Recuperació post-esforç"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <circle cx="32" cy="32" r="28" fill="#A8C89A" opacity="0.25" />
        <path d="M16 36 L26 26 L32 32 L38 22 L48 28" stroke="#4A8A38" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="36" r="3" fill="#4A8A38" />
        <circle cx="48" cy="28" r="3" fill="#4A8A38" />
        <path d="M28 44 L36 44" stroke="#4A8A38" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M32 40 L32 44" stroke="#4A8A38" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    color: "bg-[#C4A0C8]",
    textColor: "text-[#5A2E6A]",
    lightBg: "bg-[#F5EEF8]",
    border: "border-[#C4A0C8]/40",
    label: "Estrès al cos",
    headline: "L'estrès es nota al cos. I molt.",
    desc: "Cefalees tensionals, mandíbula apretada, cervicals bloquejades, respiració curta… El cos emmagatzema l'estrès en forma de tensió física. El massatge el detecta i l'allibera zona a zona.",
    tags: ["Cefalees tensionals", "Bruxisme i mandíbula", "Cervicals", "Tensió acumulada"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <circle cx="32" cy="32" r="28" fill="#C4A0C8" opacity="0.2" />
        <circle cx="32" cy="26" r="10" stroke="#8B4A9A" strokeWidth="2.5" />
        <path d="M32 36 L32 44" stroke="#8B4A9A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M26 44 L38 44" stroke="#8B4A9A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M29 23 C29 23 30 20 32 20 C34 20 35 22 34 24 C33 26 31 26 31 28" stroke="#8B4A9A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="31" cy="30" r="1.5" fill="#8B4A9A" />
      </svg>
    ),
  },
  {
    color: "bg-[#F0C080]",
    textColor: "text-[#7A4A10]",
    lightBg: "bg-[#FDF5E6]",
    border: "border-[#F0C080]/40",
    label: "Postura i mobilitat",
    headline: "Rigidesa, falta de mobilitat, mala postura?",
    desc: "Hores davant la pantalla, postures repetitives o simplement els anys passen factura. El massatge terapèutic treballa les zones de bloqueig per recuperar el rang de moviment i millorar la postura de manera progressiva.",
    tags: ["Rigidesa articular", "Mala postura", "Hores d'oficina", "Mobilitat reduïda"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <circle cx="32" cy="32" r="28" fill="#F0C080" opacity="0.25" />
        <circle cx="32" cy="16" r="4" fill="#C47A20" />
        <path d="M32 20 L32 38" stroke="#C47A20" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 26 L32 24 L42 26" stroke="#C47A20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 38 L26 48" stroke="#C47A20" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M32 38 L38 48" stroke="#C47A20" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    color: "bg-[#F4A0A0]",
    textColor: "text-[#7A1A1A]",
    lightBg: "bg-[#FEF0F0]",
    border: "border-[#F4A0A0]/40",
    label: "Embaràs",
    headline: "El teu cos mereix cura en cada etapa.",
    desc: "Durant l'embaràs el cos canvia constantment: dolor d'esquena, cames inflades, pesadesa. El massatge prenatal està adaptat per ser segur i efectiu, i ofereix un moment de descans profund per a tu i per al bebè.",
    tags: ["Dolor d'esquena", "Cames inflades", "Segur en l'embaràs", "Benestar prenatal"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <circle cx="32" cy="32" r="28" fill="#F4A0A0" opacity="0.2" />
        <circle cx="32" cy="18" r="5" stroke="#C43030" strokeWidth="2.5" />
        <path d="M24 28 C22 28 20 30 20 34 C20 40 24 46 32 48 C40 46 44 40 44 34 C44 30 42 28 40 28 C38 28 36 26 32 26 C28 26 26 28 24 28Z" stroke="#C43030" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="32" cy="38" r="4" fill="#F4A0A0" stroke="#C43030" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function BenefitsSection() {
  return (
    <section className="py-24 px-6 bg-beix-fosc">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-3">Per a qui és?</p>
          <h2 className="font-serif text-4xl md:text-5xl text-brun mb-3">
            El teu cos et demana atenció?
          </h2>
          <div className="w-10 h-px bg-terracota mx-auto mb-5" />
          <p className="text-brun-clar max-w-xl mx-auto leading-relaxed">
            Cada cos és diferent i cada necessitat és única. Troba la teva situació i descobreix com el massatge pot ajudar-te.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b) => (
            <div
              key={b.label}
              className={`rounded-2xl border ${b.border} ${b.lightBg} p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow duration-300`}
            >
              <div className="flex items-center gap-4">
                {b.icon}
                <div>
                  <p className={`text-xs uppercase tracking-wider font-semibold ${b.textColor} mb-0.5`}>{b.label}</p>
                  <p className="font-serif text-lg text-brun leading-snug">{b.headline}</p>
                </div>
              </div>

              <p className="text-sm text-brun-clar leading-relaxed">{b.desc}</p>

              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {b.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs px-2.5 py-1 rounded-full ${b.color} ${b.textColor} font-medium`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
