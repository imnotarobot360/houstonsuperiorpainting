"use client"

import { useEffect, useId, useRef, useState } from "react"
import { CalendarDays, MessageSquare, Phone, X } from "lucide-react"
import { BUSINESS, PHONE_HREF } from "@/lib/business"
import { trackEvent, trackLeadCreated } from "@/lib/analytics"
import { getAttribution } from "@/lib/attribution"
import { FREE_ESTIMATE_COPY } from "@/lib/free-estimate-copy"
import { useHidesInterruptions } from "@/lib/focused-routes"
import { MESSAGE_BOX_SERVICES } from "@/lib/lead-forms"
import { formatUsPhone, isValidUsPhone, notifyOfficeOfLead } from "@/lib/lead-notify"
import { useFloatingShouldYield } from "@/lib/use-floating-should-yield"
import { useOverlapsContent } from "@/lib/use-overlaps-content"

/**
 * Site-wide "Message us" box (owner 2026-12-06). Replaces the LeadConnector
 * chat bubble with a short form that saves through /api/leads (service
 * "message"), so every message lands in the leads table, the office email and
 * InsightPaint like any other site lead, and counts as a Lead conversion.
 *
 * Built from the standalone Houston-Superior-Message-Box widget: same fields
 * (name, phone, ZIP, service, message, honeypot), same links. Differences: no
 * separate server or inbox, optional SMS consent (texts only with consent), and
 * it steps aside over forms / phone buttons / the footer and hides on the
 * focused ad routes, exactly like the chat button it replaces.
 */

const FORM_LOCATION = "message_box"

// Spanish copy for /es (owner 2026-12-06). Stored values (service, answers) stay
// English so the office reads one vocabulary.
const COPY = {
  en: {
    launcher: "Message us",
    title: "How can we help?",
    titleDone: "Message received",
    close: "Close message box",
    intro: "Tell us about your project and we'll follow up.",
    name: "Name",
    phone: "Phone",
    zip: "Project ZIP",
    service: "Service",
    choose: "Choose a service",
    message: "How can we help?",
    send: "Send message",
    sending: "Sending…",
    thanks: "Thanks! We received your message and will follow up.",
    book: "Book a free on-site estimate",
    call: "Call",
    errName: "Please enter your name.",
    errPhone: "Please enter a valid 10-digit phone number.",
    errZip: "Please enter your 5-digit ZIP code.",
    errService: "Please choose a service.",
    errMessage: "Please tell us a little about your project.",
    errSend: "We couldn't send that. Please call us or try again.",
    services: {} as Record<string, string>,
  },
  es: {
    launcher: "Envíenos un mensaje",
    title: "¿Cómo podemos ayudarle?",
    titleDone: "Mensaje recibido",
    close: "Cerrar",
    intro: "Cuéntenos sobre su proyecto y nos comunicaremos con usted.",
    name: "Nombre",
    phone: "Teléfono",
    zip: "Código postal",
    service: "Servicio",
    choose: "Elija un servicio",
    message: "¿Cómo podemos ayudarle?",
    send: "Enviar mensaje",
    sending: "Enviando…",
    thanks: "¡Gracias! Recibimos su mensaje y nos comunicaremos con usted.",
    book: "Reservar un estimado gratis en persona",
    call: "Llamar al",
    errName: "Escriba su nombre.",
    errPhone: "Escriba un número de teléfono válido de 10 dígitos.",
    errZip: "Escriba su código postal de 5 dígitos.",
    errService: "Elija un servicio.",
    errMessage: "Cuéntenos un poco sobre su proyecto.",
    errSend: "No pudimos enviarlo. Llámenos o inténtelo de nuevo.",
    services: {
      "Interior painting": "Pintura interior",
      "Exterior painting": "Pintura exterior",
      "Cabinet refinishing": "Pintura de gabinetes",
      "Drywall or texture": "Drywall o textura",
      "Limewash or brick painting": "Limewash o pintura de ladrillo",
      Other: "Otro",
    } as Record<string, string>,
  },
}

export function MessageBox({ lang = "en" }: { lang?: "en" | "es" }) {
  const t = COPY[lang]
  const focusedRoute = useHidesInterruptions()
  const yieldToContent = useFloatingShouldYield()
  const launcherRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [open, setOpen] = useState(false)
  const overContent = useOverlapsContent(launcherRef, !focusedRoute && !open)
  const hideLauncher = yieldToContent || overContent

  const uid = useId()
  const id = (s: string) => `${uid}-${s}`
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [zip, setZip] = useState("")
  const [service, setService] = useState("")
  const [message, setMessage] = useState("")
  const [smsConsent, setSmsConsent] = useState(false)
  const [hp, setHp] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const opened = useRef(false)

  useEffect(() => {
    if (open) headingRef.current?.focus()
  }, [open, done])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      requestAnimationFrame(() => launcherRef.current?.focus())
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  if (focusedRoute) return null

  function show() {
    setOpen(true)
    if (!opened.current) {
      opened.current = true
      trackEvent("message_box_open", { event_category: "contact", event_label: FORM_LOCATION })
    }
  }

  function close() {
    setOpen(false)
    requestAnimationFrame(() => launcherRef.current?.focus())
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (submitting) return
    setError(null)
    if (name.trim().length < 2) return setError(t.errName)
    if (!isValidUsPhone(phone)) return setError(t.errPhone)
    if (!/^\d{5}$/.test(zip.trim())) return setError(t.errZip)
    if (!service) return setError(t.errService)
    if (!message.trim()) return setError(t.errMessage)

    setSubmitting(true)
    try {
      const body = new FormData()
      body.set("service", "message")
      body.set("lang", lang)
      body.set("name", name.trim())
      body.set("phone", phone)
      body.set("email", "")
      body.set("zip", zip.trim())
      body.set("smsConsent", String(smsConsent))
      body.set("website", hp)
      body.set("answers", JSON.stringify({ serviceRequested: service, message: message.trim().slice(0, 2000), ...(lang === "es" ? { language: "Spanish" } : {}) }))
      body.set("attribution", JSON.stringify({ ...getAttribution(), formLocation: FORM_LOCATION }))
      const res = await fetch("/api/leads", { method: "POST", body })
      const data = (await res.json()) as { ok?: boolean; publicToken?: string | null; error?: string }
      if (!res.ok || !data.ok) throw new Error(lang === "es" ? t.errSend : data.error || t.errSend)
      setDone(true)
      if (!data.publicToken) return // Honeypot tripped: show success, store and track nothing.

      void notifyOfficeOfLead({
        publicToken: data.publicToken,
        subject: `New Website Message: ${service}${lang === "es" ? " (SPANISH)" : ""}`,
        name: name.trim(),
        phone,
        fields: {
          service_requested: service,
          zip_or_city: zip.trim(),
          message: message.trim(),
          form_location: FORM_LOCATION,
          sms_consent: smsConsent ? "Yes" : "No",
          preferred_language: lang === "es" ? "Spanish" : undefined,
        },
      })
      void trackLeadCreated({
        formName: "message box",
        eventId: data.publicToken,
        zip: zip.trim(),
        gaParams: { service: "message", project_type: service, form_location: FORM_LOCATION, value: 1 },
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errSend)
    } finally {
      setSubmitting(false)
    }
  }

  const input =
    "w-full rounded-lg border border-[#8b8982] bg-white px-3 py-2 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  const label = "flex flex-col gap-1 text-sm font-semibold text-foreground"

  return (
    <div data-message-box>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          data-floating-ui
          onClick={show}
          aria-expanded={false}
          aria-controls={id("panel")}
          aria-hidden={hideLauncher ? true : undefined}
          tabIndex={hideLauncher ? -1 : undefined}
          aria-label={t.launcher}
          title={t.launcher}
          // Same 58px footprint and spot as the chat bubble it replaces, so it
          // steps aside no more often than that did.
          className={`${hideLauncher ? "pointer-events-none opacity-0" : "opacity-100"} fixed right-5 bottom-[calc(88px+env(safe-area-inset-bottom))] z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-lg transition-all duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:bottom-5`}
        >
          <MessageSquare className="h-6 w-6" aria-hidden="true" />
        </button>
      )}

      {open && (
        <section
          id={id("panel")}
          role="dialog"
          aria-labelledby={id("title")}
          className="fixed right-4 bottom-4 z-50 flex max-h-[calc(100dvh-32px)] w-[min(400px,calc(100vw-32px))] flex-col overflow-y-auto rounded-2xl bg-white text-foreground shadow-2xl"
        >
          <header className="relative bg-midnight px-5 pb-4 pt-5 pr-12 text-white">
            <p className="text-sm font-semibold text-gold">{BUSINESS.name}</p>
            <h2 id={id("title")} ref={headingRef} tabIndex={-1} className="mt-1 font-display text-2xl outline-none">
              {done ? t.titleDone : t.title}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          {done ? (
            <div className="flex flex-col gap-4 px-5 py-5" role="status">
              <p className="leading-relaxed">{t.thanks}</p>
              <Links book={t.book} call={t.call} />
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="relative flex flex-col gap-3 px-5 py-5">
              <p className="text-[15px] leading-relaxed text-muted-foreground">{t.intro}</p>

              {/* Honeypot: hidden from people, filled by bots. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor={id("website")}>Company website</label>
                <input id={id("website")} tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
              </div>

              <label className={label} htmlFor={id("name")}>
                {t.name}
                <input id={id("name")} className={input} autoComplete="name" maxLength={100} value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
              <div className="grid grid-cols-[1fr_7rem] gap-3">
                <label className={label} htmlFor={id("phone")}>
                  {t.phone}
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
                <label className={label} htmlFor={id("zip")}>
                  {t.zip}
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
              </div>
              <label className={label} htmlFor={id("service")}>
                {t.service}
                <select id={id("service")} className={input} value={service} onChange={(e) => setService(e.target.value)} required>
                  <option value="">{t.choose}</option>
                  {MESSAGE_BOX_SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {t.services[s] ?? s}
                    </option>
                  ))}
                </select>
              </label>
              <label className={label} htmlFor={id("message")}>
                {t.message}
                <textarea
                  id={id("message")}
                  className={`${input} min-h-[78px] resize-y`}
                  maxLength={2000}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </label>
              <label className="flex items-start gap-2.5 text-[12px] leading-snug text-muted-foreground">
                <input
                  type="checkbox"
                  className="mt-0.5 h-[18px] w-[18px] flex-none accent-secondary"
                  checked={smsConsent}
                  onChange={(e) => setSmsConsent(e.target.checked)}
                />
                <span>{FREE_ESTIMATE_COPY[lang].form.sms}</span>
              </label>

              {error && (
                <p role="alert" className="text-sm font-semibold text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-secondary px-5 text-base font-bold text-secondary-foreground hover:bg-secondary/90 disabled:opacity-70"
              >
                {submitting ? t.sending : t.send}
              </button>
              <Links book={t.book} call={t.call} />
            </form>
          )}
        </section>
      )}
    </div>
  )
}

function Links({ book, call }: { book: string; call: string }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
      <a
        href={BUSINESS.scheduler.embedUrl}
        target="_blank"
        rel="noopener"
        data-contact-location="message_box"
        className="inline-flex items-center gap-1.5 text-gold-deep underline underline-offset-4"
      >
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
        {book}
      </a>
      <a
        href={PHONE_HREF}
        data-contact-location="message_box"
        className="inline-flex items-center gap-1.5 text-gold-deep underline underline-offset-4"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        {call} {BUSINESS.phone}
      </a>
    </div>
  )
}
