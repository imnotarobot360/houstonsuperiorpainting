import type { Metadata } from "next"
import { FunnelFooter } from "@/components/funnel-footer"
import { LandingViewTracker } from "@/components/landing-view-tracker"
import { SimpleFunnel } from "@/components/interior/simple-funnel"
import { FUNNELS } from "@/lib/funnel-config"

/**
 * Interior painting landing page for ChatGPT Ads.
 *
 * noindex: /interior-painting-houston-tx is the organic page for this topic and
 * already ranks. Indexing a second, conversion-written page for the same intent
 * would split signals between two of our own URLs.
 *
 * Owner 2026-12-11: replaced the price-first estimator (InteriorLanding, kept
 * in the repo for rollback) with a one-page form (SimpleFunnel): name, phone,
 * ZIP, optional email, what to paint. The other three services still use the
 * shared funnel. Metadata stays sourced from lib/funnel-config.ts.
 */
const CONFIG = FUNNELS.interior

export const metadata: Metadata = {
  title: CONFIG.metaTitle,
  description: CONFIG.metaDescription,
  robots: { index: false, follow: false, nocache: true },
}

export default function InteriorPaintingLandingPage() {
  return (
    <>
      <LandingViewTracker service="interior" />
      <SimpleFunnel />
      <FunnelFooter tone="midnight" />
    </>
  )
}
