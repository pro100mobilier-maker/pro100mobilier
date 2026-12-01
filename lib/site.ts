/** Shared identity, contact routes, and the lines that repeat across the site. */

export const site = {
  name: "Pro100 Mobilier",
  phoneDisplay: "0793 333 123",
  phoneHref: "tel:+40793333123",
  email: "pro100mobilier@gmail.com",
  emailHref: "mailto:pro100mobilier@gmail.com",
  location: "Fabrica din Constanța",
  /** Quiet signature. The place is stated as a coordinate, the way a drawing is signed. */
  coords: "44°10′ N  28°38′ E",
  origin: "Lucrat în Constanța, România",
  headline: "Din casă, facem acasă.",
  subhead: "Din casă, facem acasă.",
  lede: "Ne arătați o imagine: o fotografie, o schiță sau una făcută cu inteligență artificială. O măsurăm pe pereții dumneavoastră, o lucrăm în fabrica din Constanța și o montăm.",
  promise: "O piesă bună se cunoaște după un an.",
  materials:
    "Furnir, vopsit mat sau pal bine cantuit: materialul urmează camera și bugetul. Balamaua, glisiera și cantul nu sunt locul de unde se taie.",
  reply: "Sunați sau scrieți pe WhatsApp. Răspundem de la fabrică.",
  closing: "Totul începe cu o imagine.",
} as const

/** Company identification, as registered. Shown in the footer and on the policy pages. */
export const company = {
  name: "PRO100 MOBILIER S.R.L.",
  address: "Bulevardul Alexandru Lăpușneanu nr. 185A, etaj 1, Constanța, județul Constanța",
  cui: "51290774",
  regCom: "J2025010529000",
  representative: "Sirbu Valeriu, administrator",
} as const

/** Surfaces the work moves through. Named, not praised: the range speaks for itself. */
export const materials = [
  "Stejar",
  "Nuc",
  "Riflaj",
  "Travertin",
  "Sticlă fumurie",
  "Vopsit mat",
  "Marmură",
  "Furnir",
  "Antracit",
  "Verde salvie",
] as const

/** Where each stage of a piece happens. Two ends at the client, everything between in Constanța. */
export const workflow = [
  { step: "Măsurătoare", place: "La dumneavoastră" },
  { step: "Debitare și cant", place: "Fabrica, Constanța" },
  { step: "Finisaj și probă", place: "Fabrica, Constanța" },
  { step: "Montaj", place: "La dumneavoastră" },
] as const

/** Opens WhatsApp with a short greeting the client can continue. */
export const whatsappHref = `https://wa.me/40793333123?text=${encodeURIComponent(
  "Bună ziua, aș dori mobilier personalizat.",
)}`

export const offer = [
  { label: "Bucătării", href: "/mobilier-personalizat/bucatarie" },
  { label: "Dressinguri", href: "/mobilier-personalizat/dressing" },
  { label: "Livinguri", href: "/mobilier-personalizat/living" },
  { label: "Dormitoare", href: "/mobilier-personalizat/dormitor" },
  { label: "HoReCa", href: "/mobilier-personalizat/horeca" },
  { label: "Birou", href: "/mobilier-personalizat/birou" },
  { label: "Mobilier complet la comandă", href: "/mobilier-personalizat" },
] as const

const logo = "/PRO100-Mobilier-Logo-Final"

/** Final lockups. The header uses the stacked mark without the tagline. The footer carries the tagline. */
export const logos = {
  color: `${logo}/PRO100_logo_fara-tagline_color.svg`,
  white: `${logo}/PRO100_logo_fara-tagline_alb.svg`,
  fullWhite: `${logo}/PRO100_logo_alb.svg`,
  symbol: `${logo}/PRO100_semn_color.svg`,
  symbolWhite: `${logo}/PRO100_semn_alb.svg`,
} as const
