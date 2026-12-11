"use client"

import Image from "next/image"
import Link from "next/link"
import { useId, useRef, useState } from "react"
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react"
import { BUSINESS, PHONE_HREF } from "@/lib/business"
import { trackEvent, trackLeadCreated } from "@/lib/analytics"
import { getAttribution } from "@/lib/attribution"
import { FREE_ESTIMATE_COPY } from "@/lib/free-estimate-copy"
import { formatUsPhone, isValidUsPhone, notifyOfficeOfLead } from "@/lib/lead-notify"
import { cn } from "@/lib/utils"

/**
 * One-page lead form for the ChatGPT Ads landing pages (owner 2026-12-11,
 * all four /chatgpt pages: "make a simple funnel like this", modelled on a one-screen
 * Fillout form). Logo, one headline, a short form, submit. No quiz, no price
 * screen.
 *
 * Deliberately NOT copied from the model: a discount headline (site rule: no
 * discounts or urgency on ad pages) and a required street address + email
 * (the address step is what lost every Meta-ad scheduler click). ZIP only;
 * email optional.
 *
 * Same lead pipeline as the other site forms: /api/leads with the page's own service
 * (database, office email, InsightPaint pull), Lead conversion to GA4 / Meta /
 * ChatGPT Ads with eventId = publicToken, fired once after the save succeeds.
 */

// Labels the visitor taps → values the office reads (painting ad pages).
export const PAINTING_CHOICES = [
  { label: "Interior painting", value: "Interior painting" },
  { label: "Exterior painting", value: "Exterior painting" },
  { label: "Cabinet painting", value: "Cabinets" },
  { label: "Drywall / texture", value: "Drywall & texture" },
  { label: "Other", value: "Other" },
]

export interface SimpleFunnelProps {
  /** Lead service key (lib/funnel-config.ts). Kept per page so InsightPaint routes the division. */
  service: "interior" | "exterior" | "cabinets" | "epoxy" | "free"
  headline: string
  /** Answer key the choice is stored under; must be one of the service's question ids. */
  choiceKey: string
  choiceQuestion: string
  choices: { label: string; value: string }[]
  multi: boolean
  defaultChoices?: string[]
  trust: string[]
  image: { src: string; alt: string }
  /** Defaults to chatgpt_<service>. */
  formLocation?: string
  /** Lead source in the office email subject. Defaults to "ChatGPT Ads". */
  sourceLabel?: string
  /** Optional link to a translated twin, shown in the header. */
  langLink?: { href: string; label: string; ariaLabel: string; hrefLang: string }
}

export function SimpleFunnel({
  service,
  headline,
  choiceKey,
  choiceQuestion,
  choices,
  multi,
  defaultChoices = [],
  trust,
  image,
  formLocation,
  sourceLabel = "ChatGPT Ads",
  langLink,
}: SimpleFunnelProps) {
  const FORM_LOCATION = formLocation ?? `chatgpt_${service}`
  const uid = useId()
  const id = (s: string) => `${uid}-${s}`
  const t = FREE_ESTIMATE_COPY.en.form

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [zip, setZip] = useState("")
  const [email, setEmail] = useState("")
  const [services, setServices] = useState<string[]>(defaultChoices)
  const [smsConsent, setSmsConsent] = useState(false)
  const [hp, setHp] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const started = useRef(false)

  function markStarted() {
    if (started.current) return
    started.current = true
    trackEvent("quick_estimate_start", { form_location: FORM_LOCATION })
  }

  function toggle(value: string) {
    markStarted()
    setServices((prev) => (multi ? (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]) : [value]))
  }

  function fail(message: string) {
    setError(message)
    trackEvent("quick_estimate_error", { form_location: FORM_LOCATION, error: message.slice(0, 80) })
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (submitting) return
    setError(null)
    if (name.trim().length < 2) return fail("Please enter your name.")
    if (!isValidUsPhone(phone)) return fail("Please enter a valid 10-digit phone number.")
    if (!/^\d{5}$/.test(zip.trim())) return fail("Please enter your 5-digit ZIP code.")
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return fail("Please check your email address.")
    if (!services.length) return fail(multi ? "Please choose at least one option." : "Please choose one option.")

    setSubmitting(true)
    try {
      const projectType = services.join(", ")
      const body = new FormData()
      body.set("service", service)
      body.set("lang", "en")
      body.set("name", name.trim())
      body.set("phone", phone)
      body.set("email", email.trim())
      body.set("zip", zip.trim())
      body.set("smsConsent", String(smsConsent))
      body.set("website", hp)
      body.set("answers", JSON.stringify({ [choiceKey]: projectType }))
      body.set("attribution", JSON.stringify({ ...getAttribution(), formLocation: FORM_LOCATION }))
      const res = await fetch("/api/leads", { method: "POST", body })
      const data = (await res.json()) as { ok?: boolean; publicToken?: string | null; error?: string }
      if (!res.ok || !data.ok) throw new Error(data.error || t.errGeneric)
      setDone(true)
      if (!data.publicToken) return // Honeypot tripped: show success, store and track nothing.

      void notifyOfficeOfLead({
        publicToken: data.publicToken,
        subject: `New ${sourceLabel} Lead (${service}): ${projectType}`,
        name: name.trim(),
        phone,
        email: email.trim() || undefined,
        fields: {
          service_requested: projectType,
          zip_or_city: zip.trim(),
          preferred_contact: "Phone call",
          form_location: FORM_LOCATION,
          sms_consent: smsConsent ? "Yes" : "No",
        },
      })
      trackEvent("quick_estimate_submit", { form_location: FORM_LOCATION, project_type: projectType })
      void trackLeadCreated({
        formName: `${FORM_LOCATION} simple form`,
        eventId: data.publicToken,
        email: email.trim() || undefined,
        zip: zip.trim(),
        gaParams: { service, project_type: projectType, form_location: FORM_LOCATION, value: 1 },
      })
    } catch (err) {
      fail(err instanceof Error ? err.message : t.errGeneric)
    } finally {
      setSubmitting(false)
    }
  }

  const input =
    "w-full min-h-[46px] rounded-lg border border-[#a39d90] bg-white px-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  const label = "flex flex-col gap-1 text-[15px] font-semibold text-foreground"

  return (
    <div className="min-h-screen bg-soft-white">
      <header className="bg-midnight">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-5 py-3">
          <Image src="/images/logo-dark.png" alt={BUSINESS.name} width={127} height={48} priority className="h-10 w-auto" />
          <div className="flex items-center gap-2">
          {langLink && (
            <Link
              href={langLink.href}
              hrefLang={langLink.hrefLang}
              aria-label={langLink.ariaLabel}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/40 px-3 text-sm font-bold text-white hover:bg-white/10"
            >
              {langLink.label}
            </Link>
          )}
          <a
            href={PHONE_HREF}
            data-contact-location="chatgpt_simple_header"
            data-contact-service={service}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white px-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            Call
          </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-xl flex-col gap-5 px-4 pb-12 pt-4 sm:pt-6">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="font-display text-[clamp(28px,7vw,40px)] font-extrabold leading-[1.1] text-midnight text-balance">
            {headline}
          </h1>
          <p className="text-[15px] leading-snug text-muted-foreground text-pretty">
            We&apos;ll call to set up a free visit and a written, line-item price.
          </p>
        </div>

        {done ? (
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-6 text-center shadow-sm" role="status" aria-live="polite">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" aria-hidden="true" />
            <h2 className="font-display text-2xl leading-tight text-midnight">
              Got it! We&apos;ll call you shortly to set up your free estimate.
            </h2>
            <a
              href={PHONE_HREF}
              data-contact-location="chatgpt_simple_thank_you"
              data-contact-service={service}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-secondary px-6 text-base font-bold text-secondary-foreground hover:bg-secondary/90"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call now {BUSINESS.phone}
            </a>
            <a
              href={BUSINESS.scheduler.embedUrl}
              target="_blank"
              rel="noopener"
              className="text-[15px] font-semibold text-gold-deep underline-offset-4 hover:underline"
            >
              Or pick a time now →
            </a>
          </div>
        ) : (
          <form
            onSubmit={submit}
            onFocus={markStarted}
            noValidate
            className="relative flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-sm sm:gap-4 sm:p-6"
          >
            {/* Honeypot: hidden from people, filled by bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor={id("website")}>Website</label>
              <input id={id("website")} tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
            </div>

            <label className={label} htmlFor={id("name")}>
              What&apos;s your name?
              <input id={id("name")} className={input} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>

            <label className={label} htmlFor={id("phone")}>
              Best phone number to reach you?
              <input
                id={id("phone")}
                className={input}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(formatUsPhone(e.target.value))}
                required
              />
            </label>

            <div className="grid grid-cols-[8rem_1fr] gap-3">
              <label className={label} htmlFor={id("zip")}>
                ZIP code
                <input
                  id={id("zip")}
                  className={input}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                  required
                />
              </label>
              <label className={label} htmlFor={id("email")}>
                <span>
                  Email <span className="font-normal text-muted-foreground">(optional)</span>
                </span>
                <input id={id("email")} className={input} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-1 text-[15px] font-semibold text-foreground">{choiceQuestion}</legend>
              <div className="grid grid-cols-2 gap-2">
                {choices.map((s) => {
                  const selected = services.includes(s.value)
                  return (
                    <button
                      key={s.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggle(s.value)}
                      className={cn(
                        "min-h-10 rounded-full border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected ? "border-midnight bg-midnight text-white" : "border-[#a39d90] bg-white text-foreground hover:border-midnight",
                      )}
                    >
                      {s.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <label className="flex items-start gap-2.5 text-[12px] leading-snug text-muted-foreground">
              <input
                type="checkbox"
                className="mt-0.5 h-[18px] w-[18px] flex-none accent-secondary"
                checked={smsConsent}
                onChange={(e) => setSmsConsent(e.target.checked)}
              />
              <span>{t.sms}</span>
            </label>

            {error && (
              <p role="alert" className="text-sm font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[54px] items-center justify-center rounded-lg bg-secondary px-6 text-[17px] font-bold text-secondary-foreground hover:bg-secondary/90 disabled:opacity-70"
            >
              {submitting ? t.sending : "Get My Free Estimate"}
            </button>
            <p className="text-center text-xs text-muted-foreground">Free estimate · No obligation · No payment to book</p>
          </form>
        )}

        <ul className="flex flex-col gap-2.5 text-sm text-midnight">
          {trust.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 flex-none text-gold-deep" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <Image
          src={image.src}
          alt={image.alt}
          width={900}
          height={600}
          sizes="(min-width: 640px) 576px, 100vw"
          className="h-auto w-full rounded-xl"
        />
      </main>
    </div>
  )
}
