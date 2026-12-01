/** Tagged pictures. A lucrare is a finished piece, a direcție is a study already in the folder, a viziune is a generated still. */

export type ImageKind = "lucrare" | "directie" | "viziune"

export type GalleryImage = {
  src: string
  alt: string
  kind: ImageKind
  caption: string
}

export const kindLabel: Record<ImageKind, string> = {
  lucrare: "Lucrare",
  directie: "Direcție",
  viziune: "Viziune",
}

function shot(src: string, alt: string, kind: ImageKind, caption: string): GalleryImage {
  return { src, alt, kind, caption }
}

const m = "/mobilier"

/** New renders and sketches are direcții. The older photographs of finished pieces stay lucrări. */
export const images = {
  kitchenInstalled: shot(
    "/mob-const-2-1.jpg",
    "Bucătărie gri deschis montată, cu fronturi frezate, blat alb și coloană pentru cuptor.",
    "lucrare",
    "Bucătărie gri, fronturi frezate",
  ),
  kitchenWhite: shot(
    "/mob-const-2-2.jpg",
    "Blat deschis la o bucătărie albă, cu mânere din metal și fronturi frezate.",
    "lucrare",
    "Bucătărie albă, detaliu de blat",
  ),
  dresserGrey: shot(
    "/mob-const-living-2-1.jpg",
    "Comodă gri cu multe sertare, fotografiată într-o cameră.",
    "lucrare",
    "Comodă gri",
  ),
  dresserLight: shot(
    "/mob-const-living-2-3.jpg",
    "Comodă deschisă la culoare, cu butoni metalici, pe o podea de lemn.",
    "lucrare",
    "Comodă deschisă",
  ),
  dresserWalnut: shot(
    "/mob-const-living-2-6.jpg",
    "Comodă din nuc, cu sertare de înălțimi diferite.",
    "lucrare",
    "Comodă din nuc",
  ),
  kitchenIsland: shot(
    `${m}/13-bucatarie-alb-bej-insula-riflaj.png`,
    "Direcție de bucătărie cu insulă, fronturi bej și riflaj de lemn.",
    "directie",
    "Bucătărie cu insulă",
  ),
  kitchenClassic: shot(
    `${m}/14-bucatarie-clasica-alba.png`,
    "Direcție de bucătărie clasică albă, cu cornișă și mânere.",
    "directie",
    "Bucătărie clasică albă",
  ),
  kitchenDark: shot(
    `${m}/04-bucatarie-antracit-nuc.png`,
    "Direcție de bucătărie antracit cu accent de nuc.",
    "directie",
    "Antracit și nuc",
  ),
  kitchenSink: shot(
    `${m}/05-bucatarie-detaliu-chiuveta-neagra.png`,
    "Detaliu de chiuvetă neagră și blat, pe o bucătărie deschisă.",
    "directie",
    "Chiuvetă și blat",
  ),
  kitchenSketch: shot(
    `${m}/schite/21-schita-bucatarie-insula.png`,
    "Schiță de bucătărie cu insulă, materiale notate pe margine.",
    "directie",
    "Schița insulei",
  ),
  kitchenPlan: shot(
    `${m}/schite/20-plan-tehnic-bucatarie-L.png`,
    "Plan tehnic al unei bucătării în L, cu cote și fronturi.",
    "directie",
    "Planul de execuție",
  ),
  pantry: shot(
    `${m}/15-camara-sertare-interioare.png`,
    "Interior de cămară, cu sertare și rafturi trase.",
    "directie",
    "Sertarele din cămară",
  ),
  livingTv: shot(
    `${m}/08-living-perete-tv-riflaj-stejar.png`,
    "Direcție de perete TV din stejar riflat, cu polițe luminate.",
    "directie",
    "Perete de televizor",
  ),
  livingLibrary: shot(
    `${m}/09-living-biblioteca-grafit-semineu.png`,
    "Direcție de bibliotecă grafit, cu șemineu și corpuri închise.",
    "directie",
    "Bibliotecă de perete",
  ),
  livingSketch: shot(
    `${m}/schite/24-schita-perete-tv.png`,
    "Schiță a unui perete de televizor, cu riflaj și polițe.",
    "directie",
    "Schița peretelui",
  ),
  dressingWalkin: shot(
    `${m}/02-dressing-walk-in-insula-marmura.png`,
    "Direcție de dressing walk-in, cu insulă de marmură și rafturi luminate.",
    "directie",
    "Dressing walk-in",
  ),
  dressingGlass: shot(
    `${m}/01-dulap-glisant-sticla-fumurie.png`,
    "Direcție de dulap glisant cu sticlă fumurie.",
    "directie",
    "Uși de sticlă fumurie",
  ),
  dressingClassic: shot(
    `${m}/03-dulap-clasic-alb-manere-aurii.png`,
    "Direcție de dulap clasic alb, cu mânere aurii.",
    "directie",
    "Dulap clasic",
  ),
  dressingInterior: shot(
    `${m}/16-interior-dulap-glisant.png`,
    "Interior de dulap glisant, cu bare, rafturi și sertare.",
    "directie",
    "Interiorul dulapului",
  ),
  dressingPlan: shot(
    `${m}/schite/25-plan-dressing.png`,
    "Plan de dressing, cu bare și adâncimi notate.",
    "directie",
    "Planul dressingului",
  ),
  bed: shot(
    `${m}/17-dormitor-tablie-riflaj.png`,
    "Direcție de dormitor cu tăblie riflată și noptiere integrate.",
    "directie",
    "Tăblie riflată",
  ),
  chestFluted: shot(
    `${m}/07-comoda-nuc-riflaj-travertin.png`,
    "Direcție de comodă din nuc riflat, cu blat de travertin.",
    "directie",
    "Comodă riflată",
  ),
  chestSage: shot(
    `${m}/06-comoda-verde-salvie.png`,
    "Direcție de comodă verde salvie, cu sertare pe înălțimi diferite.",
    "directie",
    "Comodă verde",
  ),
  chestPlan: shot(
    `${m}/schite/23-plan-tehnic-comoda-8-sertare.png`,
    "Plan tehnic al unei comode cu opt sertare.",
    "directie",
    "Planul comodei",
  ),
  deskExec: shot(
    `${m}/10-birou-executive-nuc.png`,
    "Direcție de birou executive din nuc, cu returnări laterale.",
    "directie",
    "Birou din nuc",
  ),
  deskHome: shot(
    `${m}/11-birou-acasa-stejar.png`,
    "Direcție de birou de acasă din stejar, lângă fereastră.",
    "directie",
    "Birou de acasă",
  ),
  deskPlan: shot(
    `${m}/schite/26-plan-tehnic-birou-executive.png`,
    "Plan tehnic al unui birou executive.",
    "directie",
    "Planul biroului",
  ),
  reception: shot(
    `${m}/19-receptie-spatiu-comercial.png`,
    "Direcție de recepție pentru un spațiu comercial.",
    "directie",
    "Recepție",
  ),
  hall: shot(
    `${m}/18-hol-intrare-banca.png`,
    "Direcție de hol de intrare, cu mobilier de recepție și așteptare.",
    "directie",
    "Hol de intrare",
  ),
  bath: shot(
    `${m}/12-baie-mobilier-suspendat-riflaj.png`,
    "Direcție de mobilier suspendat de baie, cu riflaj.",
    "directie",
    "Mobilier de baie",
  ),
  bathSketch: shot(
    `${m}/schite/27-schita-baie.png`,
    "Schiță de mobilier de baie.",
    "directie",
    "Schița băii",
  ),
} as const

export const roomSlugs = ["bucatarie", "living", "horeca", "birou", "dressing", "dormitor"] as const

export type RoomSlug = (typeof roomSlugs)[number]

export type Room = {
  slug: RoomSlug
  href: string
  nav: string
  title: string
  metaTitle: string
  card: string
  lede: string
  body: string[]
  hero: GalleryImage
  gallery: GalleryImage[]
}

export const rooms: Room[] = [
  {
    slug: "bucatarie",
    href: "/mobilier-personalizat/bucatarie",
    nav: "Bucătării",
    title: "Bucătării la comandă",
    metaTitle: "Bucătării la comandă",
    card: "Fronturi, sertare, lumina de lucru.",
    lede: "O bucătărie care ține o zi de marți: sertarele ajung unde trebuie, blatul stă la înălțimea dumneavoastră, lumina cade unde se taie.",
    body: [
      "Plecăm de la imaginea pe care o aveți — o poză, o schiță sau o randare — și o punem pe pereții reali. Fronturi, coloană, colțuri oarbe, electrocasnicele pe care le aveți deja.",
      "Materialul urmează proiectul. Pal melaminat bine cantuit, când bugetul e strâns. Furnir, vopsit sau piatră, când camera cere. Balama și glisiera nu sunt locul de unde se taie.",
    ],
    hero: images.kitchenIsland,
    gallery: [
      images.kitchenIsland,
      images.kitchenClassic,
      images.kitchenDark,
      images.kitchenSink,
      images.kitchenSketch,
      images.kitchenInstalled,
    ],
  },
  {
    slug: "living",
    href: "/mobilier-personalizat/living",
    nav: "Livinguri",
    title: "Livinguri la comandă",
    metaTitle: "Livinguri la comandă",
    card: "Peretele care ține camera.",
    lede: "Peretele de televizor, biblioteca, comoda. Mobilier care ține camera împreună, nu o umple.",
    body: [
      "Livingul se vede din hol. De aceea îl desenăm odată cu restul casei, când proiectul e mare, sau doar pe peretele pe care îl folosiți în fiecare seară.",
      "Ne puteți trimite imaginea camerei așa cum o visați. O măsurăm, o corectăm acolo unde peretele nu e drept, și o construim.",
    ],
    hero: images.livingTv,
    gallery: [images.livingTv, images.livingLibrary, images.livingSketch],
  },
  {
    slug: "horeca",
    href: "/mobilier-personalizat/horeca",
    nav: "HoReCa",
    title: "Mobilier HoReCa",
    metaTitle: "Mobilier HoReCa",
    card: "Recepție și holuri care lucrează zilnic.",
    lede: "Recepție de hotel sau de firmă, hol de intrare, tejghea. Piese care trec un serviciu și arată la fel a doua zi.",
    body: [
      "Mobilierul pentru ospitalitate se lovește, se șterge și se mută. Îl facem pentru asta: canturi închise, structuri care nu joacă, tapițerie pe care o puteți reface.",
      "Pornim de la imaginea localului — chiar și una generată — și o aducem la cota reală a sălii.",
    ],
    hero: images.reception,
    gallery: [images.reception, images.hall],
  },
  {
    slug: "birou",
    href: "/mobilier-personalizat/birou",
    nav: "Birou",
    title: "Mobilier de birou",
    metaTitle: "Mobilier de birou",
    card: "Post de lucru și depozitare.",
    lede: "Biroul la care se stă, dulapul în care se găsește dosarul, recepția care dă tonul.",
    body: [
      "Un birou bun nu e o masă pusă în mijlocul camerei. Este înălțimea, cablul care dispare, și depozitarea care ține camera curată.",
      "De la un singur post de lucru până la mobilierul unei firme. Aceeași fabrică, aceeași măsură.",
    ],
    hero: images.deskExec,
    gallery: [images.deskExec, images.deskHome, images.deskPlan],
  },
  {
    slug: "dressing",
    href: "/mobilier-personalizat/dressing",
    nav: "Dressinguri",
    title: "Dressinguri la comandă",
    metaTitle: "Dressinguri la comandă",
    card: "Interiorul, înainte de uși.",
    lede: "Uși care glisează, rafturi la înălțimea hainelor, un loc pentru tot ce nu vreți să căutați dimineața.",
    body: [
      "Dressingul se judecă deschis, nu închis. De aceea desenăm interiorul înainte de front: bară, poliță, sertar, pantof.",
      "Ne trimiteți peretele și o imagine de referință. Noi îl umplem fără să rămână un colț mort.",
    ],
    hero: images.dressingWalkin,
    gallery: [images.dressingWalkin, images.dressingGlass, images.dressingClassic, images.dressingInterior, images.dressingPlan],
  },
  {
    slug: "dormitor",
    href: "/mobilier-personalizat/dormitor",
    nav: "Dormitoare",
    title: "Dormitoare la comandă",
    metaTitle: "Dormitoare la comandă",
    card: "Pat, noptiere, comodă.",
    lede: "Tăblia patului, noptierele de lângă ea, comoda care închide peretele. Liniște, nu mobilier în plus.",
    body: [
      "Dormitorul se face pe somnul dumneavoastră: înălțimea tăbliei, lampa la îndemână, un sertar care nu scârțâie noaptea.",
      "Comodele din lucrări și viziunile de pat sunt același drum, spus în două feluri: o imagine, apoi piesa care stă în cameră.",
    ],
    hero: images.bed,
    gallery: [images.bed, images.chestFluted, images.chestSage, images.chestPlan, images.dresserWalnut],
  },
]

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug)
}

/** Frames for the homepage carousel: finished work beside the directions it can start from. */
export const homeGallery: GalleryImage[] = [
  images.kitchenIsland,
  images.kitchenInstalled,
  images.livingTv,
  images.dressingWalkin,
  images.bed,
  images.reception,
  images.deskExec,
  images.bath,
]

export const overviewGallery: GalleryImage[] = [
  images.livingLibrary,
  images.kitchenInstalled,
  images.dressingWalkin,
  images.bed,
  images.hall,
  images.deskExec,
  images.bathSketch,
]

/**
 * The three beats of the pinned story, all on the same island kitchen:
 * the client's picture, the Pro100 plan sheet drawn over it, then the room it becomes.
 * Stage 02 is the SVG plan in components/site/kitchen-plan.tsx, not a photograph.
 */
export const processSteps = [
  {
    n: "01",
    title: "Imaginea",
    tag: "Imaginea de la client",
    body: "Ne arătați ce vă place: o fotografie, o schiță sau o imagine făcută cu inteligență artificială. Nu ne trebuie un proiect gata. Ne trebuie direcția.",
  },
  {
    n: "02",
    title: "Măsura",
    tag: "Planșa 02 · scara 1:20",
    body: "O așezăm pe camera reală. Fiecare front, sertar și balama primește o cotă în milimetri, pe bugetul pe care l-ați ales.",
  },
  {
    n: "03",
    title: "Camera",
    tag: "Direcție · randare",
    body: "Debitată, cantuită și finisată în fabrica din Constanța, apoi montată la cotele din planșă. Din casă, facem acasă.",
  },
] as const

export const processImages = {
  sketch: images.kitchenSketch,
  final: images.kitchenIsland,
} as const
