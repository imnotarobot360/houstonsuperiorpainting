import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import FAQ, { type FAQItem } from "@/components/faq"
import { JsonLd } from "@/components/structured-data"
import { PageHero, QuickAnswer, CtaBlock, breadcrumbNode, ESTIMATE_PATH } from "@/components/aeo/blocks"
import { BUSINESS, PRICES_2026, CORE_SERVICES, OFFICE_PAGES, officeForPage, publicAddressLine } from "@/lib/business"

const PAGE_PATH = "/faq"
const PAGE_URL = `https://houstonsuperiorpainting.com${PAGE_PATH}`
const TITLE = "Houston Painting FAQ: Costs, Insurance, Warranty & Timing"
const DESCRIPTION =
  "Answers to common Houston painting questions: 2026 costs, insurance, the 5-year warranty, humidity and timing, service areas and free estimates."
const H1 = "Houston Painting FAQ"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BUSINESS.name,
    type: "website",
    images: [{ url: BUSINESS.ogImage, width: 1200, height: 630, alt: `${BUSINESS.name} — Houston painting FAQ` }],
  },
}

const P = PRICES_2026
const W = BUSINESS.trust.warrantyYears
const HQ = BUSINESS.primaryAddress

// Areas in HQ-first order. Only the headquarters address is printed; the other
// locations are not owner-verified as staffed offices (brief 2026-10-25).
const officeSentence = OFFICE_PAGES.map((p) => {
  const o = officeForPage(p.slug)
  const addr = o ? publicAddressLine(o) : null
  return addr ? `${p.name}: ${addr}` : p.name
}).join("; ")

const hoursSentence = BUSINESS.hoursSummary.map((h) => `${h.label} ${h.value}`).join(", ")

type Group = {
  id: string
  title: string
  items: FAQItem[]
  related: { label: string; href: string }[]
}

const svc = (slug: string) => {
  const s = CORE_SERVICES.find((c) => c.slug === slug)!
  return { label: `${s.name} in Houston`, href: `/${s.slug}` }
}

// Answers are plain strings so the visible text and the FAQPage schema match word for word.
const GROUPS: Group[] = [
  {
    id: "cost",
    title: "Cost & pricing",
    items: [
      {
        q: "How much does it cost to paint a house in Houston in 2026?",
        a: `Interior painting runs about ${P.interiorPerSqFt} per square foot of floor area; exterior painting is priced per project. A 2,500 sq ft home costs ${P.fullInterior2500} for the interior and ${P.exterior2500TwoStory} for a two-story exterior. Our prices include labor, prep, and premium paint.`,
      },
      {
        q: "How much does it cost to paint one room in Houston?",
        a: `${P.singleRoom} for a 12×14 bedroom, including ceiling and trim.`,
      },
      {
        q: "How much does exterior house painting cost in Houston?",
        a: `Exterior prices are project-specific; most homes budget ${P.exteriorPerHome}. A 2,500 sq ft two-story home runs ${P.exterior2500TwoStory}. That includes pressure washing, scraping, caulking, priming, and two coats. Wood rot repair is priced separately.`,
      },
      {
        q: "How much does it cost to paint kitchen cabinets in Houston?",
        a: `${P.cabinetsPerKitchen} per kitchen. An average kitchen with 15–25 doors runs ${P.cabinetsAverage}. We spray cabinet enamel with the doors removed and finished flat.`,
      },
      {
        q: "Does the price include paint?",
        a: "Yes, ours does. Ask any painter whether product is included; some quote labor only.",
      },
      {
        q: "Is a low painting quote a red flag?",
        a: "Usually. Below $1.50/sq ft for an exterior or $2.50/sq ft for an interior typically means one coat, no primer, or no insurance.",
      },
      {
        q: "Is it better to paint or replace kitchen cabinets?",
        a: "Paint them when the cabinet boxes are solid and the layout works. Replace them only if the boxes are water-damaged or delaminating, or you need a different layout.",
      },
    ],
    related: [
      { label: "Houston painting cost guide", href: "/houston-painting-cost-guide" },
      { label: "Paint or replace your cabinets?", href: "/paint-or-replace-cabinets" },
      { label: "Interior painting cost in Houston", href: "/interior-painting-cost-houston" },
      { label: "Exterior house painting cost guide", href: "/exterior-house-painting-houston-cost-guide" },
      { label: "Cost to paint kitchen cabinets in Houston", href: "/blog/cost-to-paint-kitchen-cabinets-houston-tx" },
    ],
  },
  {
    id: "hiring",
    title: "Hiring, insurance & warranty",
    items: [
      {
        q: "Do painters need a license in Texas?",
        a: "No. Texas does not license painters, so any painter claiming a state painting license is misleading you. Verify insurance instead.",
      },
      {
        q: "Is Houston Superior Painting insured?",
        a: `Yes. We maintain business insurance, and current proof of insurance is available upon request. Ask for the certificate of insurance before any painter starts; ours is available upon request and is provided after a project is approved, according to the project requirements.`,
      },
      {
        q: `What does the ${W}-year warranty cover?`,
        a: `Our ${W}-year workmanship warranty covers peeling, blistering, and flaking caused by our workmanship on all painting. It does not cover damage from water intrusion, settling, or surfaces you asked us not to prep.`,
      },
      {
        q: "How many painting quotes should I get?",
        a: "Three. Compare prep and product, not just the total.",
      },
      {
        q: "Who owns Houston Superior Painting?",
        a: `${BUSINESS.founder.name} owns Houston Superior Painting. He founded the company in ${BUSINESS.founded} and runs it from the Cypress headquarters at ${HQ.street}, ${HQ.city}, ${HQ.state} ${HQ.zip}. Phone: ${BUSINESS.phone}.`,
      },
      {
        q: "Is houstonsuperiorpaintingmagnoliatx.com your website?",
        a: `No. ${BUSINESS.officialSiteDisclaimer}`,
      },
    ],
    related: [
      { label: "How to hire a painter in Houston", href: "/houston-painting-contractor-guide" },
      { label: `${W}-year painting warranty`, href: "/warranty" },
      { label: "About Houston Superior Painting", href: "/about" },
    ],
  },
  {
    id: "process",
    title: "Process & timing",
    items: [
      {
        q: "How long does a full interior repaint take?",
        a: "Three to five days for a 2,500 sq ft home with a crew of three.",
      },
      {
        q: "What prep do you do before painting?",
        a: "Prep is about 60% of the job in Houston. On exteriors we pressure wash to kill mildew, scrape and sand, replace rotted wood, caulk every gap, and prime bare surfaces. On interiors we patch, sand, caulk, and prime stains.",
      },
      {
        q: "How many coats of paint do you apply?",
        a: "Two full coats, sprayed and back-rolled on exteriors, cut and rolled on interiors.",
      },
      {
        q: "Will painted cabinets chip?",
        a: "Not when they are finished the right way. Wall paint brushed onto cabinets chips. We remove the doors, degrease, sand, apply a bonding primer and spray a cabinet-grade enamel. Any new finish needs gentle use while it cures.",
      },
      {
        q: "Can you repair drywall cracks before painting?",
        a: "Yes. We repair cracks, holes and water damage, match the texture, then prime and paint. A crack caused by foundation movement can come back if the movement continues.",
      },
      {
        q: "Do you work with HOAs?",
        a: "Yes. We pull the approved color list and submit the ARC form for Katy, Cypress, Sugar Land, and Woodlands communities.",
      },
      {
        q: "How does the job finish?",
        a: "With a walkthrough. You inspect every room or elevation with the crew lead before final payment.",
      },
    ],
    related: [
      svc("interior-painting-houston-tx"),
      svc("exterior-painting-houston-tx"),
      svc("cabinet-refinishing-houston-tx"),
      svc("drywall-repair-houston-tx"),
    ],
  },
  {
    id: "climate",
    title: "Houston climate & paint",
    items: [
      {
        q: "When is the best time to paint a house exterior in Houston?",
        a: "October through April. Summer afternoons are too hot and humid for paint to cure properly.",
      },
      {
        q: "Can you paint in Houston humidity?",
        a: "Within limits. We don't paint when humidity is above 85% or surfaces are above 90°F. Paint applied over damp or chalky surfaces peels within two years.",
      },
      {
        q: "Why is my exterior paint peeling after only two or three years?",
        a: "It is almost always a preparation or moisture problem, not the paint. The common causes in Houston are paint applied over chalky or mildewed siding, bare wood that was never primed, failed caulk that lets water in behind the paint, and painting over a damp surface. Repainting without fixing the cause gives the same result.",
      },
      {
        q: "Does fiber cement siding need repainting as often as wood?",
        a: "Usually not. Fiber cement, including James Hardie siding, does not swell or rot, so paint holds longer on it than on wood. The caulked joints and the wood trim around it wear out first, so check those before the siding itself.",
      },
      {
        q: "How often should I repaint my house in Houston?",
        a: "Exteriors every 5–7 years, interiors every 7–10 years.",
      },
      {
        q: "What paint do you use?",
        a: "Sherwin-Williams Duration and Emerald for exteriors, Benjamin Moore Aura or Regal Select for interiors, and Benjamin Moore Command or Sherwin-Williams Emerald Urethane Trim Enamel for cabinets, with Renner wood coatings on qualifying cabinet systems.",
      },
      {
        q: "Why do Houston exteriors cost more to paint than the national average?",
        a: "More prep. Humidity, mildew, and UV degrade surfaces faster than in dry climates, so washing, scraping, and priming take longer.",
      },
    ],
    related: [
      { label: "Best time to paint a house in Houston", href: "/blog/best-time-to-paint-house-houston" },
      svc("exterior-painting-houston-tx"),
      svc("soft-washing-houston-tx"),
      svc("limewash-brick-painting-houston-tx"),
    ],
  },
  {
    id: "offices",
    title: "Location & service area",
    items: [
      {
        q: "Where are you located?",
        a: `We are headquartered in Cypress and serve Greater Houston. Areas with their own Google Business Profile: ${officeSentence}. Call ${BUSINESS.phone}.`,
      },
      {
        q: "What areas do you serve?",
        a: "Greater Houston, including Houston, Katy, Cypress, Sugar Land, Magnolia, The Woodlands, Memorial, The Heights, Bellaire, Pearland, Richmond, Fulshear, Tomball, and Missouri City.",
      },
      {
        q: "What are your hours?",
        a: `${hoursSentence}.`,
      },
    ],
    related: OFFICE_PAGES.map((p) => ({
      label: `Painters in ${p.name.replace(" (HQ)", "")}, TX`,
      href: `/${p.slug}`,
    })),
  },
  {
    id: "estimates",
    title: "Estimates & payment",
    items: [
      {
        q: "How does payment work?",
        a: "The estimate is free. Your written estimate identifies the complete scope, total price, required deposit and payment schedule before you approve the project.",
      },
      {
        q: "Are painting estimates free?",
        a: "Yes. Estimates are free and there is no obligation.",
      },
      {
        q: "How do I get a painting estimate?",
        a: `Call ${BUSINESS.phone} or request an estimate online. After an on-site walkthrough you get a written scope listing square footage, product, and coat count.`,
      },
      {
        q: "What should a painting estimate include?",
        a: "The surfaces to be painted, the prep steps, any repairs, the paint line by name and the number of coats. It should also state the total price, the deposit, the payment schedule and the warranty terms. Ask for proof of insurance with it.",
      },
      {
        q: "Do you offer financing?",
        a: "Financing options may be available through a third-party provider. Availability, approval, loan amount, APR and repayment terms depend on the applicant and provider. Ask for current terms during your estimate.",
      },
    ],
    related: [
      { label: "Free painting estimate in Houston", href: ESTIMATE_PATH },
      { label: "Painting financing in Houston", href: "/painting-financing-houston" },
      { label: "Contact Houston Superior Painting", href: "/contact" },
    ],
  },
]

const ALL_ITEMS = GROUPS.flatMap((g) => g.items)

export default function FaqPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "FAQ", path: PAGE_PATH },
          ]),
        }}
      />
      {/* One FAQPage for the whole page, matching every visible Q&A word for word. */}
      <FAQ items={ALL_ITEMS} schemaOnly />

      <Header />
      <PageHero h1={H1} eyebrow="Frequently asked questions" />

      <QuickAnswer>
        {BUSINESS.name} is an insured Houston painting contractor founded in {BUSINESS.founded} by{" "}
        {BUSINESS.founder.name}, serving Greater Houston. Interior painting budgets run about{" "}
        {P.interiorPerSqFt} per sq ft of floor area; exterior prices are project-specific. {BUSINESS.insurance.short}{" "}
        {BUSINESS.paymentPolicy.sentence} {BUSINESS.warranty.summary} Call {BUSINESS.phone}.
      </QuickAnswer>

      <nav aria-label="FAQ topics" className="container mx-auto px-4 max-w-4xl mb-4">
        <ul className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="inline-block bg-card border border-border rounded-full px-4 py-1.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {GROUPS.map((g) => (
        <div key={g.id}>
          <FAQ id={g.id} title={g.title} items={g.items} injectSchema={false} variant="compact" />
          <p className="mx-auto max-w-2xl px-4 -mt-4 mb-6 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Related: </span>
            {g.related.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " · "}
                <Link href={l.href} className="text-primary font-medium hover:underline">
                  {l.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      ))}

      <div className="h-8" />
      <CtaBlock />
      <Footer />
    </main>
  )
}
