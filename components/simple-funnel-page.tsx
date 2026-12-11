import { FunnelFooter } from "@/components/funnel-footer"
import { LandingViewTracker } from "@/components/landing-view-tracker"
import { PAINTING_CHOICES, SimpleFunnel, type SimpleFunnelProps } from "@/components/simple-funnel"
import { BUSINESS } from "@/lib/business"
import { EPOXY } from "@/lib/epoxy"
import { FUNNELS } from "@/lib/funnel-config"

/**
 * The four /chatgpt/* ad pages as one-page forms (owner 2026-12-11). One place
 * for each page's settings; the page files just pick a service.
 *
 * - Painting pages share the "What would you like painted?" choices, with the
 *   page's own service preselected, stored under `scope` (a question id of each
 *   of those services, so /api/leads keeps it).
 * - Epoxy keeps its own service key (InsightPaint routes it to the epoxy
 *   division), asks the garage size from its funnel config, and shows the epoxy
 *   proof points: never the painting 5-year warranty (epoxy warranty is locked).
 * - Kitchen photo (owner-supplied 2026-12-11) on interior and cabinets; exterior
 *   and epoxy keep their own hero photos.
 */
const KITCHEN = {
  src: "/images/offer/kitchen-white-cabinets-builtins.jpg",
  alt: "Kitchen with white painted cabinets, built-in shelving and trim",
}

const PAINTING_TRUST = [
  BUSINESS.insurance.badge,
  `${BUSINESS.trust.warrantyYears}-year written workmanship warranty on qualifying painting`,
  `${BUSINESS.trust.yearsInBusiness} years painting Houston homes`,
]

const PAGES: Record<SimpleFunnelProps["service"], Omit<SimpleFunnelProps, "service">> = {
  interior: {
    headline: "Get your free painting estimate",
    choiceKey: "scope",
    choiceQuestion: "What would you like painted?",
    choices: PAINTING_CHOICES,
    multi: true,
    defaultChoices: ["Interior painting"],
    trust: PAINTING_TRUST,
    image: KITCHEN,
  },
  exterior: {
    headline: "Get your free exterior painting estimate",
    choiceKey: "scope",
    choiceQuestion: "What would you like painted?",
    choices: PAINTING_CHOICES,
    multi: true,
    defaultChoices: ["Exterior painting"],
    trust: PAINTING_TRUST,
    image: { src: FUNNELS.exterior.heroImage, alt: FUNNELS.exterior.heroImageAlt },
  },
  cabinets: {
    headline: "Get your free cabinet painting estimate",
    choiceKey: "scope",
    choiceQuestion: "What would you like painted?",
    choices: PAINTING_CHOICES,
    multi: true,
    defaultChoices: ["Cabinets"],
    trust: PAINTING_TRUST,
    image: KITCHEN,
  },
  // /offer/free-estimate (Meta ads, owner 2026-12-11). Keeps its "free" lead
  // type and form location, the cabinet before/after from the ad creative and
  // the link to the Spanish twin (/offer/estimado-gratis, unchanged).
  free: {
    headline: "Get your free painting estimate",
    choiceKey: "projectType",
    choiceQuestion: "What would you like painted?",
    choices: PAINTING_CHOICES,
    multi: true,
    trust: PAINTING_TRUST,
    image: {
      src: "/images/offer/cabinets-two-tone-before-after.jpg",
      alt: "Kitchen cabinets before (orange oak) and after repainting in a two-tone white and charcoal finish",
    },
    formLocation: "offer_free_estimate",
    sourceLabel: "Meta Ad",
    langLink: { href: "/offer/estimado-gratis", label: "ES", ariaLabel: "Ver en español", hrefLang: "es-US" },
  },
  epoxy: {
    headline: "Get your free garage floor estimate",
    choiceKey: "size",
    choiceQuestion: FUNNELS.epoxy.questions.find((q) => q.id === "size")?.question ?? "What size is your garage?",
    choices: (FUNNELS.epoxy.questions.find((q) => q.id === "size")?.options ?? []).map((o) => ({ label: o, value: o })),
    multi: false,
    trust: [...FUNNELS.epoxy.proofPoints].filter((p) => p !== EPOXY.warranty).concat(EPOXY.warranty),
    image: { src: FUNNELS.epoxy.heroImage, alt: FUNNELS.epoxy.heroImageAlt },
  },
}

// Spanish twin of the "free" page (/offer/estimado-gratis, owner 2026-12-11).
// Labels in Spanish, stored values English (the office reads one vocabulary);
// the form adds answers.language = "Spanish" and "(SPANISH)" to the email.
const FREE_ES: Omit<SimpleFunnelProps, "service"> = {
  ...PAGES.free,
  lang: "es",
  headline: "Pida su estimado de pintura gratis",
  choiceQuestion: "¿Qué le gustaría pintar?",
  choices: [
    { label: "Pintura interior", value: "Interior painting" },
    { label: "Pintura exterior", value: "Exterior painting" },
    { label: "Gabinetes", value: "Cabinets" },
    { label: "Drywall / textura", value: "Drywall & texture" },
    { label: "Otro", value: "Other" },
  ],
  trust: [
    BUSINESS.insurance.badgeEs,
    `Garantía escrita de ${BUSINESS.trust.warrantyYears} años en mano de obra en proyectos de pintura que califican`,
    `${BUSINESS.trust.yearsInBusiness} años pintando casas en Houston`,
  ],
  image: {
    src: "/images/offer/cabinets-two-tone-before-after.jpg",
    alt: "Gabinetes de cocina antes (roble anaranjado) y después de pintarlos en blanco y gris carbón",
  },
  formLocation: "offer_free_estimate_es",
  langLink: { href: "/offer/free-estimate", label: "EN", ariaLabel: "View in English", hrefLang: "en-US" },
}

export function SimpleFunnelPage({ service, lang = "en" }: { service: SimpleFunnelProps["service"]; lang?: "en" | "es" }) {
  const settings = service === "free" && lang === "es" ? FREE_ES : PAGES[service]
  return (
    <>
      <LandingViewTracker service={service} />
      <SimpleFunnel service={service} {...settings} />
      <FunnelFooter tone="midnight" />
    </>
  )
}
