import type { Metadata } from "next"
import Link from "next/link"
import { GeoServicePageTemplate } from "@/components/geo-service-page-template"
import { BUSINESS, PHONE_HREF, officeAddressLine, officeForPage } from "@/lib/business"

// Owner brief 2026-12-03: this is the page for "cabinet refinishing in Cypress".
// It answers who does the work, where, what the prep is, what the warranty is
// and how to book. No prices here: the price comes in the free written estimate.
// Only facts already approved in lib/business.ts and the two Cypress kitchen
// projects in lib/projects.ts (finished photos; products and colors unconfirmed).

const BOOKING_URL = BUSINESS.scheduler.embedUrl
const OFFICE = officeAddressLine(officeForPage("painters-cypress-tx")!)

const PAGE_META = {
  title: "Kitchen Cabinet Refinishing in Cypress, TX | Free Onsite Estimate",
  description:
    "Kitchen cabinet refinishing and painting in Cypress and Bridgeland, TX. See Cypress kitchens we painted. Free onsite estimate: (346) 594-5960.",
  alternates: {
    canonical: "https://houstonsuperiorpainting.com/cabinet-refinishing-cypress-bridgeland",
  },
}

// Own Open Graph block so link previews and og:url match this page, not the
// homepage defaults in app/layout.tsx (owner brief 2026-10-25, phase 11).
export const metadata: Metadata = {
  ...PAGE_META,
  openGraph: {
    title: PAGE_META.title,
    description: PAGE_META.description,
    url: PAGE_META.alternates.canonical,
    siteName: "Houston Superior Painting",
    type: "website",
    images: [
      {
        url: "https://houstonsuperiorpainting.com/images/projects/cypress-white-teal-kitchen/01-kitchen-through-arch.jpg",
        alt: "Cypress kitchen with white painted cabinets and a teal island, refinished by Houston Superior Painting",
      },
    ],
  },
}

const QUICK_ANSWER =
  `${BUSINESS.name} refinishes and paints kitchen and bathroom cabinets in Cypress, TX, including Bridgeland, Towne Lake, Fairfield and Coles Crossing. ` +
  `Our headquarters is in Cypress at ${OFFICE}. ` +
  `Doors and drawer fronts are removed, degreased, sanded, coated with a bonding primer and finished with a cabinet-grade enamel. ` +
  `${BUSINESS.insurance.short} ${BUSINESS.warranty.summary} ` +
  `Book a free onsite estimate online or call ${BUSINESS.phone}.`

export default function CabinetRefinishingCypressPage() {
  return (
    <GeoServicePageTemplate
      service="Cabinet Refinishing"
      serviceSlug="cabinet-refinishing"
      zone="Cypress & Bridgeland, TX"
      zoneSlug="cypress-bridgeland"
      metaTitle={PAGE_META.title}
      metaDescription={PAGE_META.description}
      h1="Kitchen Cabinet Refinishing in Cypress, TX"
      heroSubheading="We repaint stained and painted kitchen cabinets in Cypress and Bridgeland from our Cypress headquarters. The onsite estimate is free and the scope comes in writing."
      quickAnswer={QUICK_ANSWER}
      hidePricing
      bookingHref={BOOKING_URL}
      projectPhotos
      introLocal="Houston Superior Painting is headquartered in Cypress, so Bridgeland, Towne Lake, Fairfield, Coles Crossing and the rest of the Cypress area are close to home for our crews. We refinish kitchen cabinets, islands and bathroom vanities. Many kitchens in the area's newer homes have builder-grade stained or white cabinets with solid boxes that are worth keeping, which makes them good candidates for painting rather than replacement."
      serviceOverview="We remove the doors, drawer fronts and hardware and label each piece. Every surface is degreased, sanded and primed with a bonding primer, then finished with a cabinet-grade enamel from Sherwin-Williams or Benjamin Moore. The cabinet boxes are masked and coated in place, and the doors are reinstalled once the finish has cured enough to handle. Your written estimate lists the door and drawer count, the product, the color and the schedule."
      whyChooseUs={[
        "Founded in 2019 by owner Juan Serra and headquartered in Cypress, TX.",
        "Degreasing, sanding and bonding primer on every surface: the steps that keep cabinet paint from chipping.",
        "Cabinet-grade enamel from Sherwin-Williams or Benjamin Moore, named in your written estimate.",
        BUSINESS.insurance.short,
        BUSINESS.warranty.short,
        "Free onsite estimate. Your written estimate identifies the complete scope, total price, required deposit and payment schedule before you approve the project.",
      ]}
      priceDetails="We do not quote cabinet work before seeing the kitchen. At the free onsite visit we count the doors and drawer fronts, check the condition of the boxes and the existing finish, and talk through color. You then receive a written estimate with the scope, products, total price, deposit and payment schedule."
      faqs={[
        {
          question: "Who refinishes kitchen cabinets in Cypress, TX?",
          answer: `${BUSINESS.name} refinishes and paints kitchen cabinets in Cypress, Bridgeland, Towne Lake, Fairfield and Coles Crossing. The company was founded in Cypress in 2019 and its headquarters is at ${OFFICE}. Call ${BUSINESS.phone} or book a free onsite estimate at ${BOOKING_URL}.`,
        },
        {
          question: "Do you have photos of cabinets you painted in Cypress?",
          answer:
            "Yes. Two Cypress kitchens are published on this site with photos of the finished work: a two-tone kitchen with blue lower cabinets and white uppers, and a white kitchen with a teal island. Both are linked on this page.",
        },
        {
          question: "Can you repaint stained kitchen cabinets?",
          answer:
            "Yes. Stained wood cabinets are degreased, sanded and coated with a bonding primer before the cabinet-grade enamel goes on, so the new finish bonds to the old one. Oak has open grain that shows through paint, so we offer grain filling before primer if you want a smooth surface.",
        },
        {
          question: "Does cabinet refinishing come with a written warranty?",
          answer: `${BUSINESS.warranty.summary} It is for workmanship issues such as peeling or flaking caused by how our crew prepared or applied the finish. It generally does not cover impact damage, moisture intrusion or leaks, or coating product defects. The terms are given to you in writing with your estimate.`,
        },
        {
          question: "Is the onsite estimate for cabinet painting free?",
          answer: `Yes. The onsite visit and the written estimate are free. We count the doors and drawer fronts at your home and send a written scope with the products and the schedule. Book at ${BOOKING_URL} or call ${BUSINESS.phone}.`,
        },
        {
          question: "How is cabinet refinishing priced?",
          answer:
            "By a written estimate after we see the kitchen. The price depends on the number of doors and drawer fronts, an island or built-ins, glass or detailed doors, and the color change. We do not give a price before the onsite visit.",
        },
        {
          question: "Should I paint my cabinets or replace them?",
          answer:
            "If the boxes are solid and the layout works for you, painting gives a new look without replacing the cabinets. If boxes are water-damaged or swollen, or you want a different layout, replacement is the better choice. We check this at the estimate.",
        },
        {
          question: "How long does cabinet refinishing take?",
          answer:
            "It depends on the size of the kitchen and the finish, because each coat needs time to dry before the next. Your written estimate includes the schedule, and you can keep using the kitchen, with some limits, while the work is under way.",
        },
        {
          question: "Can builder-grade or laminate cabinets be painted?",
          answer:
            "Solid wood and MDF doors paint well. Thermofoil or laminate that is peeling or lifting does not hold paint reliably, so we will tell you at the estimate if your cabinets are not good candidates.",
        },
      ]}
      testimonials={[
        {
          quote: "Our Bridgeland kitchen looks completely transformed. Amazing value.",
          name: "Rachel & Mark H.",
          location: "Bridgeland",
        },
        {
          quote: "Professional and efficient. The finish quality is exceptional.",
          name: "Kevin P.",
          location: "Towne Lake",
        },
        {
          quote: "Transformed our builder-grade cabinets beautifully. Highly recommend.",
          name: "Amy J.",
          location: "Fairfield",
        },
      ]}
      relatedPages={[
        { title: "Cabinet refinishing in Houston: process and products", href: "/cabinet-refinishing-houston-tx" },
        { title: "Painters in Cypress, TX (headquarters)", href: "/painters-cypress-tx" },
        { title: "Interior painting in Cypress & Bridgeland", href: "/interior-painting-cypress-bridgeland" },
        { title: "Cabinet refinishing in Katy & Cinco Ranch", href: "/cabinet-refinishing-katy-cinco-ranch" },
        { title: "Cabinet refinishing in Sugar Land", href: "/cabinet-refinishing-sugar-land" },
      ]}
      warrantyYears={5}
      warrantyType="Workmanship"
    >
      {/* Stained cabinets, warranty and booking: the questions Cypress homeowners ask. */}
      <section className="py-16 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Repainting Stained Kitchen Cabinets</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Stained cabinets can be painted when the boxes and doors are sound. Paint will not hold over cooking
                grease or a glossy old finish, so every surface is degreased and sanded first, then coated with a
                bonding primer made for slick finishes. Oak has open grain that shows through paint; if you want a
                smooth surface we fill the grain before priming. The full process is on our{" "}
                <Link href="/cabinet-refinishing-houston-tx" className="text-primary underline underline-offset-4">
                  cabinet refinishing page
                </Link>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Written Workmanship Warranty</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {BUSINESS.warranty.summary} It is for workmanship issues, such as peeling or flaking caused by how our
                crew prepared or applied the finish. It generally does not cover impact damage, moisture intrusion or
                leaks, or coating product defects. Read the{" "}
                <Link href="/warranty" className="text-primary underline underline-offset-4">
                  warranty summary
                </Link>
                ; the terms come in writing with your estimate.
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Book a Free Onsite Estimate</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We come to your home in Cypress, count the doors and drawer fronts, look at the existing finish and
                send a written estimate. The visit is free.{" "}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  Pick a time online
                </a>{" "}
                or call{" "}
                <a href={PHONE_HREF} className="text-primary underline underline-offset-4">
                  {BUSINESS.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </GeoServicePageTemplate>
  )
}
