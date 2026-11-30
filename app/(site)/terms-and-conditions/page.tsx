import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BUSINESS } from "@/lib/business"

const PAGE_META = {
  alternates: {
    canonical: 'https://houstonsuperiorpainting.com/terms-and-conditions',
  },
  title: "Terms and Conditions | Houston Superior Painting",
  description: "Terms and Conditions for Houston Superior Painting services. Read our service agreement, warranties, and policies.",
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
    images: [{ url: "https://houstonsuperiorpainting.com/images/og-cover.jpg", width: 1200, height: 630, alt: "Houston Superior Painting" }],
  },
}

export default function TermsAndConditionsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-12 lg:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Terms and Conditions
            </h1>
            <p className="text-primary-foreground/80">
              Last updated: May 10, 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-foreground prose-headings:mt-10 prose-headings:mb-4 prose-h2:text-2xl prose-h2:font-bold prose-p:text-foreground/80 prose-p:leading-7 prose-p:mb-5 prose-li:text-foreground/80 prose-li:leading-7 prose-ul:my-5 prose-ul:pl-6">
            
            <p>
              Please read these Terms and Conditions (&quot;Terms&quot;) carefully before using the services of Houston Superior Painting (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By engaging our services, you agree to be bound by these Terms.
            </p>

            <h2>Services</h2>
            <p>
              Houston Superior Painting provides professional painting and related services including interior painting, exterior painting, cabinet refinishing, drywall repair, pressure washing, limewash application, and remodeling services for residential and commercial properties in the Houston metropolitan area.
            </p>

            <h2>Estimates and Pricing</h2>
            <ul>
              <li>All estimates are provided free of charge and are valid for 30 days from the date of issue.</li>
              <li>Estimates are based on the information provided and conditions observed during the initial assessment.</li>
              <li>Final pricing may be adjusted if unforeseen conditions are discovered during the project (e.g., hidden damage, additional repairs needed).</li>
              <li>Any changes to the scope of work must be agreed upon in writing before additional work begins.</li>
            </ul>

            <h2>Payment Terms</h2>
            <ul>
              {/* TODO(juan): make sure the signed contract states the same payment terms. */}
              <li>Estimates are free. No payment is collected before you approve the written estimate.</li>
              <li>Upon your written approval, a down payment is due to schedule the project.</li>
              <li>The balance is due upon completion of the project and the final walkthrough.</li>
              <li>We accept cash, check, credit cards, and electronic payment methods.</li>
              <li>For larger projects, a payment schedule may be arranged and outlined in the project agreement.</li>
            </ul>

            <h2>Scheduling and Access</h2>
            <ul>
              <li>Project start dates are scheduled based on mutual availability and weather conditions (for exterior work).</li>
              <li>The customer agrees to provide reasonable access to the work area during scheduled work hours.</li>
              <li>We will make reasonable efforts to minimize disruption to your daily activities.</li>
              <li>Weather delays for exterior projects do not constitute a breach of contract.</li>
            </ul>

            <h2>Preparation and Protection</h2>
            <ul>
              <li>We will protect floors, furniture, fixtures, and landscaping as appropriate for each project.</li>
              <li>Customers are responsible for removing or securing valuable, fragile, or irreplaceable items from work areas.</li>
              <li>We are not responsible for pre-existing damage or conditions not caused by our work.</li>
            </ul>

            <h2>Warranty</h2>
            <ul>
              <li>Qualifying painting projects include a five-year written workmanship warranty, subject to the coverage, exclusions and conditions in the signed estimate or warranty document.</li>
              <li>The workmanship warranty addresses peeling, blistering and flaking caused by our workmanship under normal conditions, as defined in the signed warranty.</li>
              <li>Warranties do not cover damage from accidents, abuse, settling, structural movement, or acts of nature.</li>
            </ul>

            <h2>Project Completion and Warranty</h2>
            <p>
              We walk through the finished project with you. Please tell us about any concern within 7 days of project
              completion so we can review it with you. {BUSINESS.warranty.summary}
            </p>

            <h2>Cancellation Policy</h2>
            <ul>
              <li>Projects may be cancelled without penalty if written notice is provided at least 48 hours before the scheduled start date.</li>
              <li>Cancellations made less than 48 hours before the start date may incur a scheduling fee.</li>
              <li>Once work has begun, the customer is responsible for payment for completed portions of the project.</li>
            </ul>

            <h2>Insurance and Registration</h2>
            <p>
              Houston Superior Painting is operated by Houston Superior Groups LLC, a registered Texas business that maintains business insurance. Current proof of insurance is available upon request. The State of Texas does not issue an occupational license for residential painting contractors, and we make no claim to hold one.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              Our liability is limited to the cost of the services provided. We are not liable for indirect, incidental, or consequential damages. Our maximum liability shall not exceed the total amount paid for the specific project.
            </p>

            <h2>Dispute Resolution</h2>
            <p>
              Any disputes arising from our services will first be addressed through good-faith negotiation. If a resolution cannot be reached, disputes will be resolved through mediation or arbitration in Harris County, Texas, in accordance with Texas law.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective upon posting to our website. Continued use of our services constitutes acceptance of modified Terms.
            </p>

            <h2>Contact Information</h2>
            <p>
              For questions about these Terms and Conditions, please contact us:
            </p>
            <ul>
              <li>Phone: (346) 594-5960</li>
              <li>Email: info@houstonsuperiorpainting.com</li>
              <li>Address (headquarters): {BUSINESS.primaryAddress.street}, {BUSINESS.primaryAddress.city}, {BUSINESS.primaryAddress.state} {BUSINESS.primaryAddress.zip}</li>
            </ul>

          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
