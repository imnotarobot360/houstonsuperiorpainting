import type { Metadata } from "next"
import { SimpleFunnelPage } from "@/components/simple-funnel-page"
import { FREE_ESTIMATE_COPY } from "@/lib/free-estimate-copy"

// Free written estimate ad landing page, English (owner brief 2026-11-18).
// noindex + excluded from the sitemap (EXCLUDED_TREES 'offer'); Spanish twin
// at /offer/estimado-gratis. Leads go to /api/leads with service "free".
// Owner 2026-12-11: same one-page form as the /chatgpt pages
// (components/simple-funnel-page.tsx, "free" settings). The long landing
// (FreeEstimateLanding) still serves the Spanish twin.

const t = FREE_ESTIMATE_COPY.en

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  robots: { index: false, follow: false, nocache: true },
  alternates: { languages: { "en-US": "/offer/free-estimate", "es-US": "/offer/estimado-gratis" } },
}

export default function FreeEstimateOfferPage() {
  return <SimpleFunnelPage service="free" />
}
