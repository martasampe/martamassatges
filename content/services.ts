export type Service = {
  slug: string
  name: string
  durations: { minutes: number; price: number }[]
  description: string
  ideal: string
  image?: string
}

export const services: Service[] = [
  {
    slug: "descontracturant",
    name: "Massatge Descontracturant",
    durations: [
      { minutes: 30, price: 40 },
      { minutes: 60, price: 55 },
    ],
    description:
      "Tractament terapèutic enfocat a alleujar la tensió acumulada a la musculatura i a eliminar contractures que provoquen dolor, rigidesa o limitació del moviment. A través de maniobres més profundes i precises, s'actua directament sobre el teixit muscular afectat per afavorir la seva relaxació, millorar la circulació local i recuperar la mobilitat natural de la zona.",
    ideal:
      "Persones amb molèsties puntuals o tensions persistents, especialment a l'esquena, el coll o les espatlles, i per a qui vol millorar el confort físic en el dia a dia.",
    image: "/images/massatge-coll-1.jpeg",
  },
  {
    slug: "esportiu",
    name: "Massatge Esportiu",
    durations: [
      { minutes: 60, price: 60 },
      { minutes: 75, price: 80 },
    ],
    description:
      "Tractament orientat a persones amb activitat física habitual que necessiten mantenir el cos en bones condicions i suportar millor l'esforç diari. S'adapta a cada cas i treballa la musculatura de manera profunda. Ajuda a reduir la sobrecàrrega muscular i a millorar la mobilitat de les zones que acumulen tensió i rigidesa amb l'entrenament o la repetició de moviments.",
    ideal:
      "Qualsevol persona activa, com ara corredors, ciclistes, nedadors, esportistes de gimnàs o persones amb un ritme físic constant, que vulguin cuidar el seu cos i recuperar-se de manera més eficient després de l'esforç.",
    image: "/images/massatge-coll-2.jpeg",
  },
  {
    slug: "relaxant-olis-essencials",
    name: "Massatge Relaxant amb Olis Essencials",
    durations: [
      { minutes: 60, price: 55 },
      { minutes: 75, price: 70 },
    ],
    description:
      "Tècnica suau i harmoniosa que combina el massatge corporal amb les propietats aromàtiques dels olis essencials. Ajuda a reduir l'estrès, relaxar la musculatura, afavorir l'equilibri emocional i proporcionar una profunda sensació de calma i serenitat. L'oli essencial s'adapta a les necessitats i gustos de cada persona.",
    ideal:
      "Persones amb un ritme de vida estressant, dificultats per conciliar el son o moments d'ansietat, o qui necessita un espai de pausa física i mental per desconnectar, respirar amb més profunditat i reconnectar amb el present.",
    image: "/images/ambient.jpeg",
  },
  {
    slug: "lomi-lomi",
    name: "Massatge Hawaià Lomi-Lomi",
    durations: [{ minutes: 60, price: 60 }],
    description:
      "Tècnica tradicional hawaiana que es caracteritza per moviments amplis, fluids i rítmics, sovint realitzats amb els avantbraços, que recorren el cos de manera continuada i harmoniosa. Es realitza amb oli de coco calent i música hawaiana, creant una atmosfera càlida que convida a la desconnexió i al silenci interior.",
    ideal:
      "Persones que busquen una experiència de relaxació profunda i transformadora, que volen desconnectar del dia a dia i viure un viatge sensorial únic que actuï sobre el cos, la ment i les emocions de manera global.",
    image: "/images/sala.jpeg",
  },
  {
    slug: "california",
    name: "Massatge Californià",
    durations: [{ minutes: 90, price: 85 }],
    description:
      "Tècnica de massatge relaxant i sensorial originada a Califòrnia als anys 70. Es basa en moviments llargs, fluids, continus i envolvents que recorren tot el cos de manera harmoniosa i conscient. Es realitza des d'un estat de presència i d'escolta plena, per afavorir la consciència corporal i facilitar l'alliberament de tensions físiques i patrons de bloqueig.",
    ideal:
      "Persones que busquen una experiència de relaxació profunda i treball emocional, més enllà d'un massatge purament muscular.",
    image: "/images/sala.jpeg",
  },
  {
    slug: "reflexologia-holistica",
    name: "Reflexologia Holística",
    durations: [{ minutes: 60, price: 55 }],
    description:
      "Tècnica terapèutica d'origen ancestral basada en l'estimulació de punts reflexos situats als peus i al crani, que es relacionen amb diferents òrgans i sistemes del cos. El tractament ajuda a reduir l'estrès, alliberar tensions i afavorir l'equilibri físic i emocional, actuant de manera global a través del sistema nerviós.",
    ideal:
      "Persones amb estrès crònic, fatiga acumulada, problemes de son o que busquen un tractament complementari per afavorir l'equilibri general de l'organisme sense manipulació directa de la musculatura.",
    image: "/images/massatge-cap.jpeg",
  },
  {
    slug: "prenatal",
    name: "Massatge Prenatal",
    durations: [
      { minutes: 60, price: 60 },
      { minutes: 90, price: 85 },
    ],
    description:
      "Tècnica adaptada a les necessitats de la dona embarassada, dissenyada per ser segura i confortable durant la gestació. Maniobres suaus i específiques que ajuden a alleujar les tensions musculars i les molèsties pròpies de l'embaràs. Contribueix a millorar la circulació sanguínia i limfàtica, reduir la sensació de pesadesa i afavorir la relaxació.",
    ideal:
      "Dones embarassades a partir del segon trimestre que volen alleujar les molèsties físiques de la gestació, reduir l'estrès i gaudir d'un espai de cura i connexió amb el seu cos durant aquesta etapa especial.",
    image: "/images/ambient.jpeg",
  },
  {
    slug: "tailandes",
    name: "Massatge Tailandès Tradicional",
    durations: [{ minutes: 90, price: 85 }],
    description:
      "Tècnica mil·lenària que combina pressió profunda, estiraments i mobilitzacions articulars per alliberar tensions i restablir l'equilibri del cos. Es realitza sense oli i amb roba còmoda, treballant les línies energètiques per millorar la flexibilitat, reduir la rigidesa muscular i afavorir una sensació global de benestar.",
    ideal:
      "Persones amb rigidesa articular, tensions cròniques acumulades o que practiquen esport i busquen millorar la flexibilitat i recuperar l'energia de manera profunda i revitalitzant.",
    image: "/images/massatge-coll-2.jpeg",
  },
  {
    slug: "craneofacial-cervical",
    name: "Massatge Craneofacial-Cervical",
    durations: [{ minutes: 60, price: 55 }],
    description:
      "Tècnica suau i profunda que treballa el rostre, el crani, el coll i les espatlles per alliberar tensions acumulades i afavorir una relaxació global del sistema nerviós. Inclou un treball específic de la mandíbula, especialment indicat per a persones amb bruxisme, ajudant a reduir la tensió, la rigidesa i el dolor provocats per l'apretament de dents.",
    ideal:
      "Persones amb bruxisme, cefalees tensionals, dolor cervical crònic, estrès acumulat o que passen moltes hores davant la pantalla i necessiten alliberar la tensió de la part superior del cos.",
    image: "/images/massatge-cap.jpeg",
  },
]

export const workshop = {
  name: "Taller de Massatge per al Dia a Dia",
  subtitle: '"L\'art de cuidar i ser cuidat"',
  description:
    "Taller totalment pràctic on aprendràs a realitzar un massatge complet de manera segura, aprofitant el pes del teu cos amb la tècnica del massatge tailandès. Totes les persones que participen en el taller rebran un massatge dels peus fins al cap, i podran integrar la metodologia per gaudir també mentre es dona el massatge.",
  details: [
    "No fa falta camilla ni oli",
    "Es realitza al terra amb un futó o matalàs fi",
    "Cal portar roba còmoda",
    "Apte per a tothom, no cal experiència prèvia en massatge",
  ],
}

export const giftCard = {
  title: "Val Regal",
  description:
    "Regala una pausa per a una ocasió especial: Nadal, aniversari, celebració... Un massatge sempre és un bon regal. Tria el massatge que t'agradaria regalar i escriu-me per WhatsApp!",
}
