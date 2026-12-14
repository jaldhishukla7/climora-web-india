"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useRef, useState, type ChangeEvent, type FormEvent } from "react"
import { AlertCircle, Loader2, Phone } from "lucide-react"
import { indianStates } from "@/lib/content"
import { enquiryProductOptions } from "@/lib/products-data"
import { company, whatsappLink } from "@/lib/site-config"
import { WhatsAppIcon } from "@/components/ui"

/**
 * Netlify Forms enquiry form.
 * Field names here must match public/__forms.html exactly.
 */
export const FORM_NAME = "india-enquiry"

interface Values {
  name: string
  company: string
  mobile: string
  email: string
  city: string
  state: string
  pincode: string
  product: string
  airflowValue: string
  airflowUnit: "m³/h" | "CFM"
  message: string
  consent: boolean
  botField: string
}

type FieldKey = Exclude<keyof Values, "botField" | "airflowUnit">
type Errors = Partial<Record<FieldKey, string>>

const emptyValues: Values = {
  name: "",
  company: "",
  mobile: "",
  email: "",
  city: "",
  state: "",
  pincode: "",
  product: "",
  airflowValue: "",
  airflowUnit: "m³/h",
  message: "",
  consent: false,
  botField: "",
}

/** Order used to move focus to the first field with an error. */
const fieldOrder: FieldKey[] = ["name", "company", "mobile", "email", "city", "state", "pincode", "product", "airflowValue", "message", "consent"]

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = "Please enter your name."
  const mobile = v.mobile.replace(/\D/g, "")
  if (!mobile) e.mobile = "Please enter your mobile number."
  else if (!/^[6-9]\d{9}$/.test(mobile)) e.mobile = "Enter a 10-digit mobile number starting with 6, 7, 8 or 9."
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address."
  if (!v.city.trim()) e.city = "Please enter your city."
  if (!v.state) e.state = "Please choose your state."
  if (v.pincode.trim() && !/^[1-9]\d{5}$/.test(v.pincode.trim())) e.pincode = "PIN code must be 6 digits."
  if (!v.product) e.product = "Please choose a product."
  if (v.airflowValue.trim() && !(Number(v.airflowValue.replace(/,/g, "")) > 0)) e.airflowValue = "Enter airflow as a number, e.g. 10000."
  if (!v.consent) e.consent = "Please tick this box so we can contact you."
  return e
}

function productLabel(value: string): string {
  return enquiryProductOptions.find((o) => o.value === value)?.label ?? value
}

function initialProduct(slug: string | null): string {
  if (!slug) return ""
  return enquiryProductOptions.some((o) => o.value === slug) ? slug : ""
}

const inputBase =
  "mt-1.5 block w-full min-h-11 rounded-xl border bg-white px-3.5 py-2 text-sm sm:text-base text-ink placeholder:text-gray-400 transition-all duration-200 focus:border-navy focus:ring-4 focus:ring-navy/10 focus:outline-none dark:bg-[#0e1429] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/15"
const labelBase = "block text-sm font-semibold text-ink dark:text-slate-200"

function Req() {
  return (
    <span className="text-red-700" aria-hidden="true">
      {" "}*
    </span>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

/** Reads ?product=<slug> from the URL. Must sit inside <Suspense>. */
export function EnquiryForm() {
  const params = useSearchParams()
  const slug = initialProduct(params.get("product"))
  return <EnquiryFormFields key={slug} initialProductSlug={slug} />
}

export function EnquiryFormFields({ initialProductSlug = "" }: { initialProductSlug?: string }) {
  const router = useRouter()
  const [values, setValues] = useState<Values>(() => ({ ...emptyValues, product: initialProductSlug }))
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle")
  const formRef = useRef<HTMLFormElement>(null)

  function update(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target
    const key = (name === "bot-field" ? "botField" : name) as keyof Values
    const next = type === "checkbox" ? (e.target as HTMLInputElement).checked : value
    setValues((v) => ({ ...v, [key]: next }))
    if (key in errors) {
      setErrors((old) => {
        const copy = { ...old }
        delete copy[key as FieldKey]
        return copy
      })
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === "sending") return

    const found = validate(values)
    setErrors(found)
    const first = fieldOrder.find((k) => found[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus("sending")
    const mobileDigits = values.mobile.replace(/\D/g, "")
    const body = new URLSearchParams({
      "form-name": FORM_NAME,
      "bot-field": values.botField,
      name: values.name.trim(),
      company: values.company.trim(),
      mobile: `+91 ${mobileDigits}`,
      email: values.email.trim(),
      city: values.city.trim(),
      state: values.state,
      pincode: values.pincode.trim(),
      product: productLabel(values.product),
      airflowValue: values.airflowValue.trim(),
      airflowUnit: values.airflowValue.trim() ? values.airflowUnit : "",
      message: values.message.trim(),
      consent: "Yes - agreed to be contacted about this enquiry",
    })

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(`Form error ${res.status}`)
      router.push("/thank-you")
    } catch {
      // Keep everything the user typed and show other ways to reach us.
      setStatus("error")
    }
  }

  const err = (k: FieldKey) => errors[k]
  const describedBy = (k: FieldKey, hint?: string) =>
    [hint, errors[k] ? `${k}-error` : undefined].filter(Boolean).join(" ") || undefined
  const border = (k: FieldKey) =>
    errors[k]
      ? "border-red-700 ring-2 ring-red-700/15 dark:border-red-400"
      : "border-slate-300 hover:border-slate-400 dark:border-white/15 dark:hover:border-white/30"

  return (
    <form
      ref={formRef}
      name={FORM_NAME}
      method="POST"
      action="/__forms.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p className="hidden">
        <label>
          Leave this empty: <input name="bot-field" value={values.botField} onChange={update} tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <p className="text-xs text-muted dark:text-slate-400">
        Fields marked <span className="text-red-700 dark:text-red-400">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={labelBase}>
            Name<Req />
          </label>
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={update}
            aria-invalid={Boolean(err("name"))}
            aria-describedby={describedBy("name")}
            className={`${inputBase} ${border("name")}`}
          />
          <FieldError id="name-error" message={err("name")} />
        </div>

        <div>
          <label htmlFor="f-company" className={labelBase}>
            Company
          </label>
          <input
            id="f-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={update}
            className={`${inputBase} border-slate-300 dark:border-white/15`}
          />
        </div>

        <div>
          <label htmlFor="f-mobile" className={labelBase}>
            Mobile<Req />
          </label>
          <div className="flex">
            <span
              className="mt-1.5 inline-flex min-h-11 items-center rounded-l-xl border border-r-0 border-slate-300 bg-slate-50 px-3.5 text-sm font-semibold text-navy dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              aria-hidden="true"
            >
              +91
            </span>
            <input
              id="f-mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={11}
              required
              placeholder="98765 43210"
              value={values.mobile}
              onChange={update}
              aria-invalid={Boolean(err("mobile"))}
              aria-describedby={describedBy("mobile", "mobile-hint")}
              className={`${inputBase} rounded-l-none ${border("mobile")}`}
            />
          </div>
          <p id="mobile-hint" className="mt-1 text-xs text-muted dark:text-slate-400">
            10-digit Indian mobile number (+91).
          </p>
          <FieldError id="mobile-error" message={err("mobile")} />
        </div>

        <div>
          <label htmlFor="f-email" className={labelBase}>
            Email
          </label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update}
            aria-invalid={Boolean(err("email"))}
            aria-describedby={describedBy("email")}
            className={`${inputBase} ${border("email")}`}
          />
          <FieldError id="email-error" message={err("email")} />
        </div>

        <div>
          <label htmlFor="f-city" className={labelBase}>
            City<Req />
          </label>
          <input
            id="f-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            required
            value={values.city}
            onChange={update}
            aria-invalid={Boolean(err("city"))}
            aria-describedby={describedBy("city")}
            className={`${inputBase} ${border("city")}`}
          />
          <FieldError id="city-error" message={err("city")} />
        </div>

        <div>
          <label htmlFor="f-state" className={labelBase}>
            State<Req />
          </label>
          <select
            id="f-state"
            name="state"
            required
            autoComplete="address-level1"
            value={values.state}
            onChange={update}
            aria-invalid={Boolean(err("state"))}
            aria-describedby={describedBy("state")}
            className={`${inputBase} ${border("state")}`}
          >
            <option value="">Choose state</option>
            {indianStates.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <FieldError id="state-error" message={err("state")} />
        </div>

        <div>
          <label htmlFor="f-pincode" className={labelBase}>
            PIN code
          </label>
          <input
            id="f-pincode"
            name="pincode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            value={values.pincode}
            onChange={update}
            aria-invalid={Boolean(err("pincode"))}
            aria-describedby={describedBy("pincode")}
            className={`${inputBase} ${border("pincode")}`}
          />
          <FieldError id="pincode-error" message={err("pincode")} />
        </div>

        <div>
          <label htmlFor="f-product" className={labelBase}>
            Product<Req />
          </label>
          <select
            id="f-product"
            name="product"
            required
            value={values.product}
            onChange={update}
            aria-invalid={Boolean(err("product"))}
            aria-describedby={describedBy("product")}
            className={`${inputBase} ${border("product")}`}
          >
            <option value="">Choose product</option>
            {enquiryProductOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError id="product-error" message={err("product")} />
        </div>
      </div>

      <fieldset>
        <legend className={labelBase}>Airflow (optional)</legend>
        <div className="mt-1.5 flex gap-2">
          <div className="flex-1">
            <label htmlFor="f-airflow" className="sr-only">
              Airflow value
            </label>
            <input
              id="f-airflow"
              name="airflowValue"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 10000"
              value={values.airflowValue}
              onChange={update}
              aria-invalid={Boolean(err("airflowValue"))}
              aria-describedby={describedBy("airflowValue")}
              className={`${inputBase} mt-0 ${border("airflowValue")}`}
            />
          </div>
          <div className="w-32">
            <label htmlFor="f-airflow-unit" className="sr-only">
              Airflow unit
            </label>
            <select
              id="f-airflow-unit"
              name="airflowUnit"
              value={values.airflowUnit}
              onChange={update}
              className={`${inputBase} mt-0 border-slate-300 dark:border-white/15`}
            >
              <option value="m³/h">m³/h</option>
              <option value="CFM">CFM</option>
            </select>
          </div>
        </div>
        <FieldError id="airflowValue-error" message={err("airflowValue")} />
      </fieldset>

      <div>
        <label htmlFor="f-message" className={labelBase}>
          Message
        </label>
        <textarea
          id="f-message"
          name="message"
          rows={4}
          placeholder="Size, quantity, site details or any question"
          value={values.message}
          onChange={update}
          className={`${inputBase} border-slate-300 dark:border-white/15`}
        />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="f-consent"
            name="consent"
            type="checkbox"
            required
            checked={values.consent}
            onChange={update}
            aria-invalid={Boolean(err("consent"))}
            aria-describedby={describedBy("consent")}
            className="mt-1 h-6 w-6 shrink-0 accent-brand"
          />
          <label htmlFor="f-consent" className="text-sm text-ink dark:text-slate-200">
            I agree that Climora may contact me about this enquiry.<Req />{" "}
            <span className="text-xs text-muted dark:text-slate-400">
              See our{" "}
              <Link href="/privacy" className="font-semibold text-brand underline dark:text-emerald-400">
                privacy notice
              </Link>{" "}
              (DPDP Act, 2023).
            </span>
          </label>
        </div>
        <FieldError id="consent-error" message={err("consent")} />
      </div>

      {status === "error" ? (
        <div role="alert" className="rounded-xl border-2 border-red-700 bg-red-50 p-4">
          <p className="font-semibold text-red-800">Sorry, your enquiry could not be sent.</p>
          <p className="mt-1 text-ink">Your details are still here. Please try again, or call or WhatsApp us.</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a
              href={company.phones[0].href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-navy bg-white px-4 font-semibold text-navy"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {company.phones[0].display}
            </a>
            <a
              href={whatsappLink(values.product ? productLabel(values.product) : "")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-brand bg-white px-4 font-semibold text-brand"
            >
              <WhatsAppIcon />
              WhatsApp us
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm sm:text-base font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Send enquiry"
        )}
      </button>
    </form>
  )
}
