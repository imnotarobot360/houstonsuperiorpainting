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

export function SimpleFunnelPage({ service }: { service: SimpleFunnelProps["service"] }) {
  return (
    <>
      <LandingViewTracker service={service} />
      <SimpleFunnel service={service} {...PAGES[service]} />
      <FunnelFooter tone="midnight" />
    </>
  )
}
