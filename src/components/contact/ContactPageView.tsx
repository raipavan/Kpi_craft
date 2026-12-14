'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronDown, CircleAlert, Mail, MapPin, Phone } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Rule, SectionShell, Tag } from '@/components/ui/SectionShell'
import { PageCustomSections } from '@/components/sections/PageCustomSections'
import {
  findPageSection,
  getCustomPageSections,
  type PageSeoData,
} from '@/lib/strapi'

const RESERVED_KEYS = ['form-section']

type Status = 'idle' | 'submitting' | 'invalid' | 'cms-error' | 'success'

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  websiteUrl: '',
  service: 'Technical & Generative AI SEO',
  budget: '$5,000 - $10,000/mo',
  message: '',
}

interface PlanContext {
  plan: string
  billing: string
  price: string
}

const EMPTY_PLAN: PlanContext = {
  plan: '',
  billing: '',
  price: '',
}

type FormState = typeof INITIAL_FORM
type ValidatedKey = 'name' | 'email' | 'websiteUrl'

const REQUIRED_FIELDS: ValidatedKey[] = ['name', 'email', 'websiteUrl']

const FIELD_LABELS: Record<ValidatedKey, string> = {
  name: 'Your name',
  email: 'Business email',
  websiteUrl: 'Website URL',
}

const NO_ERRORS: Record<ValidatedKey, string> = { name: '', email: '', websiteUrl: '' }

const SERVICE_OPTIONS = [
  'Technical & Generative AI SEO',
  'Performance Paid Media & ROAS',
  'Conversion Rate Optimization (CRO)',
  'Email Signature & Lifecycle Marketing',
  'Brand Identity & Positioning',
]

const BUDGET_OPTIONS = [
  '$2,000 - $5,000/mo',
  '$5,000 - $10,000/mo',
  '$10,000 - $25,000/mo',
  '$25,000+/mo',
]

const CONTACT_EMAIL = 'info@kpikraft.com'
const CONTACT_PHONE = ''

const PROMISES = [
  'Zero sales fluff — audited by a Principal Growth Engineer',
  'Includes Core Web Vitals & LLM Citation Benchmark',
  'Quotes and audits route directly to info@kpikraft.com & our CMS Inbox',
]

const fieldId = (key: string) => `contact-${key}`

function isAcceptableUrl(value: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    return url.hostname.includes('.') && !url.hostname.startsWith('.') && !url.hostname.endsWith('.')
  } catch {
    return false
  }
}

function validateField(key: ValidatedKey, value: string, hasMessage = false): string {
  const trimmed = value.trim()

  if (key === 'websiteUrl') {
    if (!trimmed) {
      return hasMessage
        ? ''
        : 'Enter your website URL or include project details below so we can prepare your quote.'
    }
    if (!isAcceptableUrl(trimmed)) {
      return 'Enter the full site address, for example https://company.com.'
    }
    return ''
  }

  if (!trimmed) return `${FIELD_LABELS[key]} is required so we can route your audit.`
  if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(trimmed)) {
    return 'Enter a valid business email, for example alex@company.com.'
  }
  return ''
}

const controlClass = (invalid: boolean) =>
  `focus-ring block w-full border bg-paper px-4 py-3 text-sm text-ink-900 transition-colors duration-200 ease-editorial placeholder:text-ink-500 ${
    invalid ? 'border-ink-900' : 'border-line-strong hover:border-ink-500'
  }`

interface SharedFieldProps {
  id: string
  label: string
  optional?: boolean
  hint?: string
  error?: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  registerRef: (id: string, el: HTMLElement | null) => void
}

function FieldLabel({
  htmlFor,
  label,
  optional,
}: {
  htmlFor: string
  label: string
  optional?: boolean
}) {
  return (
    <label htmlFor={htmlFor} className="t-label mb-2 block">
      {label}
      {optional && (
        <span className="ml-1.5 font-semibold normal-case tracking-normal text-ink-500">
          (optional)
        </span>
      )}
    </label>
  )
}

function FieldMessage({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-ink-500">
          {hint}
        </p>
      )}
      <p
        id={`${id}-error`}
        role="alert"
        aria-live="polite"
        className={`flex items-start gap-1.5 text-xs font-semibold leading-relaxed text-ink-900 ${
          error ? 'mt-2' : 'm-0'
        }`}
      >
        {error && (
          <>
            <CircleAlert aria-hidden className="mt-px h-3.5 w-3.5 shrink-0" />
            <span>{error}</span>
          </>
        )}
      </p>
    </>
  )
}

function describedBy(id: string, hint: string | undefined, error: string | undefined) {
  return [hint && !error ? `${id}-hint` : null, `${id}-error`].filter(Boolean).join(' ')
}

function TextField({
  id,
  label,
  optional,
  hint,
  error,
  value,
  onChange,
  onBlur,
  registerRef,
  type = 'text',
  autoComplete,
  inputMode,
  placeholder,
}: SharedFieldProps & {
  type?: string
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'url' | 'tel'
  placeholder?: string
}) {
  const invalid = Boolean(error)

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} optional={optional} />
      <input
        id={id}
        ref={(el) => {
          registerRef(id, el)
        }}
        type={type}
        name={id}
        value={value}
        aria-required={optional ? undefined : true}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy(id, hint, error)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className={controlClass(invalid)}
      />
      <FieldMessage id={id} hint={hint} error={error} />
    </div>
  )
}

function SelectField({
  id,
  label,
  optional,
  hint,
  error,
  value,
  onChange,
  onBlur,
  registerRef,
  options,
  numeric,
}: SharedFieldProps & { options: string[]; numeric?: boolean }) {
  const invalid = Boolean(error)

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} optional={optional} />
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          aria-required={optional ? undefined : true}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy(id, hint, error)}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          ref={(el) => {
            registerRef(id, el)
          }}
          className={`${controlClass(invalid)} appearance-none pr-11 ${numeric ? 't-num' : ''}`}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
        />
      </div>
      <FieldMessage id={id} hint={hint} error={error} />
    </div>
  )
}

function TextAreaField({
  id,
  label,
  optional,
  hint,
  error,
  value,
  onChange,
  onBlur,
  registerRef,
  placeholder,
  rows = 4,
}: SharedFieldProps & { placeholder?: string; rows?: number }) {
  const invalid = Boolean(error)

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} optional={optional} />
      <textarea
        id={id}
        name={id}
        rows={rows}
        value={value}
        aria-required={optional ? undefined : true}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy(id, hint, error)}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        ref={(el) => {
          registerRef(id, el)
        }}
        className={`${controlClass(invalid)} resize-y`}
      />
      <FieldMessage id={id} hint={hint} error={error} />
    </div>
  )
}

export function ContactPageView({
  h1Override,
  pageContent,
}: {
  h1Override?: string
  pageContent?: PageSeoData
}) {
  const hero = pageContent?.hero
  const formSection = findPageSection(pageContent?.sections, 'form-section', 'sections.rich-text')
  const extraSections = getCustomPageSections(pageContent?.sections, RESERVED_KEYS)
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM)
  const [planContext, setPlanContext] = useState<PlanContext>(EMPTY_PLAN)
  const [errors, setErrors] = useState<Record<ValidatedKey, string>>(NO_ERRORS)
  const [status, setStatus] = useState<Status>('idle')

  const fieldRefs = useRef<Record<string, HTMLElement | null>>({})
  const successRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const plan = params.get('plan')?.trim() || ''
    const billing = params.get('billing')?.trim() || ''
    const price = params.get('price')?.trim() || ''

    if (!plan && !billing && !price) return

    setPlanContext({ plan, billing, price })
    const numericPrice = Number(price)
    if (!Number.isNaN(numericPrice) && numericPrice > 0) {
      let matchedBudget = BUDGET_OPTIONS[0]
      if (numericPrice >= 25000) matchedBudget = BUDGET_OPTIONS[3]
      else if (numericPrice >= 10000) matchedBudget = BUDGET_OPTIONS[2]
      else if (numericPrice >= 5000) matchedBudget = BUDGET_OPTIONS[1]
      setFormData((prev) => ({
        ...prev,
        budget: matchedBudget,
        message:
          prev.message ||
          `Requesting a quote for the ${plan}${billing ? ` (${billing})` : ''} tier ($${numericPrice.toLocaleString()}/mo).`,
      }))
    }
  }, [])

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const registerRef = (id: string, el: HTMLElement | null) => {
    fieldRefs.current[id] = el
  }

  const update = (key: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
    if (key === 'message' && value.trim() && errors.websiteUrl && !formData.websiteUrl.trim()) {
      setErrors((prev) => ({ ...prev, websiteUrl: '' }))
    }
  }

  const handleBlur = (key: ValidatedKey) => {
    const next = {
      ...errors,
      [key]: validateField(key, formData[key], Boolean(formData.message.trim())),
    }
    setErrors(next)
    if (status === 'invalid' && !REQUIRED_FIELDS.some((field) => next[field])) setStatus('idle')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const hasMessage = Boolean(formData.message.trim())
    const nextErrors: Record<ValidatedKey, string> = {
      name: validateField('name', formData.name, hasMessage),
      email: validateField('email', formData.email, hasMessage),
      websiteUrl: validateField('websiteUrl', formData.websiteUrl, hasMessage),
    }
    setErrors(nextErrors)

    const firstInvalid = REQUIRED_FIELDS.find((key) => nextErrors[key])
    if (firstInvalid) {
      setStatus('invalid')
      requestAnimationFrame(() => fieldRefs.current[fieldId(firstInvalid)]?.focus())
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ...planContext,
          source: planContext.plan ? 'pricing-quote' : 'contact-page',
        }),
      })
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean
        emailed?: boolean
      } | null

      if (!response.ok || !result?.ok || !result?.emailed) {
        setStatus('cms-error')
        return
      }

      setStatus('success')
      setFormData(INITIAL_FORM)
      setPlanContext(EMPTY_PLAN)
      setErrors(NO_ERRORS)
    } catch {
      setStatus('cms-error')
    }
  }

  const invalidCount = REQUIRED_FIELDS.filter((key) => errors[key]).length

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Free KPI & SEO audit — ${formData.company.trim() || formData.name.trim() || 'Website enquiry'}`
  )}&body=${encodeURIComponent(
    [
      `Name: ${formData.name || '—'}`,
      `Email: ${formData.email || '—'}`,
      `Company: ${formData.company || '—'}`,
      `Website: ${formData.websiteUrl || '—'}`,
      `Primary objective: ${formData.service}`,
      `Monthly budget: ${formData.budget}`,
      '',
      formData.message || 'No additional notes supplied.',
    ].join('\n')
  )}`

  return (
    <div className="flex min-h-screen flex-col surface-paper text-ink-700">
      <Navbar />

      <main id="main" className="flex-1">
        <section className="surface-paper">
          <div className="mx-auto w-full max-w-measure px-5 pb-16 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
            <Rule className="rule-draw mb-10" />

            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex items-baseline gap-4 lg:col-span-3">
                <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">01</span>
                <span className="t-label pt-1">{hero?.eyebrow || 'Direct growth engineering'}</span>
              </div>

              <div className="lg:col-span-9">
                <Tag>{hero?.badgeText || 'Reply within 48 hours'}</Tag>
                <h1 className="t-display mt-6 text-[2.125rem] sm:text-[3rem] lg:text-[3.5rem]">
                  {h1Override || hero?.headline || (
                    <>
                      Claim your <span className="t-editorial">free KPI &amp; SEO audit</span>
                    </>
                  )}
                </h1>
                <p className="t-body mt-6 max-w-2xl">
                  {hero?.subheadline ||
                    'Receive a bespoke video teardown of your Google AI Overview rankings, paid search acquisition gaps, and conversion friction points within 48 hours.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        <SectionShell
          index="02"
          label={formSection?.eyebrow || 'Audit request'}
          tone="tint"
          title={formSection?.heading || 'Tell us what you need to fix'}
          lede={
            formSection?.body ||
            "Everything below goes straight to the senior squad's leads inbox. Fields marked (optional) can be left blank."
          }
        >
          <div aria-live="polite" aria-atomic="true">
            {status === 'submitting' && (
              <div className="mb-8 border-l-2 border-line-strong py-3 pl-4">
                <p className="font-display text-sm font-bold text-ink-900">Sending your request…</p>
                <p className="mt-1 text-sm text-ink-500">
                  Submitting your enquiry to the KPI Kraft leads inbox.
                </p>
              </div>
            )}

            {status === 'invalid' && (
              <div className="mb-8 border-l-2 border-signal-deep py-3 pl-4">
                <p className="font-display text-sm font-bold text-ink-900">
                  <span className="t-num">{invalidCount}</span>{' '}
                  {invalidCount === 1 ? 'field needs' : 'fields need'} attention
                </p>
                <p className="mt-1 text-sm text-ink-500">
                  The problem is described under each field. Focus moved to the first one so you can
                  correct it.
                </p>
              </div>
            )}

            {status === 'cms-error' && (
              <div className="mb-8 border-l-2 border-signal-deep py-3 pl-4">
                <p className="font-display text-sm font-bold text-ink-900">
                  We couldn&apos;t reach the CMS
                </p>
                <p className="mt-1 text-sm text-ink-500">
                  Nothing you typed was lost. Send the request again below, or email{' '}
                  <a
                    href={mailtoHref}
                    className="focus-ring font-semibold text-ink-900 underline decoration-signal underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>{' '}
                  with your audit details.
                </p>
              </div>
            )}

            {status === 'success' && (
              <div
                ref={(el) => {
                  successRef.current = el
                }}
                tabIndex={-1}
                className="border border-line bg-paper p-6 sm:p-8"
              >
                <span className="inline-flex items-center gap-2 border border-ink-900 px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-900">
                  <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                  Sent to info@kpikraft.com
                </span>
                <h3 className="t-display mt-5 text-[1.5rem]">Quote &amp; audit request received</h3>
                <p className="t-body mt-3 text-sm">
                  Your inquiry has been delivered to info@kpikraft.com and logged with our growth
                  team. We will review your search footprint and reply within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="focus-ring mt-6 inline-flex items-center gap-2.5 border-b border-line-strong pb-1 font-display text-xs font-bold uppercase tracking-[0.08em] text-ink-900 transition-colors duration-200 ease-editorial hover:border-ink-900"
                >
                  Send another inquiry
                  <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {status !== 'success' && (
            <form noValidate onSubmit={handleSubmit} className="border border-line bg-paper">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="t-label">New enquiry</span>
                  {planContext.plan && (
                    <span className="inline-flex items-center gap-1.5 border border-ink-900 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-ink-900">
                      Plan: {planContext.plan}
                      {planContext.billing ? ` (${planContext.billing})` : ''}
                    </span>
                  )}
                </div>
                <span className="text-xs text-ink-500">Delivered straight to info@kpikraft.com</span>
              </div>

              <div className="divide-y divide-line">
                <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
                  <TextField
                    id={fieldId('name')}
                    label="Your name"
                    value={formData.name}
                    error={errors.name}
                    autoComplete="name"
                    placeholder="Alex Rivera"
                    onChange={(value) => update('name', value)}
                    onBlur={() => handleBlur('name')}
                    registerRef={registerRef}
                  />
                  <TextField
                    id={fieldId('email')}
                    label="Business email"
                    type="email"
                    inputMode="email"
                    value={formData.email}
                    error={errors.email}
                    autoComplete="email"
                    placeholder="alex@company.com"
                    onChange={(value) => update('email', value)}
                    onBlur={() => handleBlur('email')}
                    registerRef={registerRef}
                  />
                </div>

                <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
                  <TextField
                    id={fieldId('phone')}
                    label="Phone / WhatsApp"
                    optional
                    type="tel"
                    inputMode="tel"
                    value={formData.phone}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    onChange={(value) => update('phone', value)}
                    registerRef={registerRef}
                  />
                  <TextField
                    id={fieldId('company')}
                    label="Company name"
                    optional
                    value={formData.company}
                    autoComplete="organization"
                    placeholder="Acme Technologies"
                    onChange={(value) => update('company', value)}
                    registerRef={registerRef}
                  />
                </div>

                <div className="p-5 sm:p-7">
                  <TextField
                    id={fieldId('websiteUrl')}
                    label="Website URL (for the SEO audit)"
                    optional
                    type="url"
                    inputMode="url"
                    value={formData.websiteUrl}
                    error={errors.websiteUrl}
                    hint="Optional if you include project details below — otherwise we crawl this URL for your benchmark."
                    autoComplete="url"
                    placeholder="https://company.com"
                    onChange={(value) => update('websiteUrl', value)}
                    onBlur={() => handleBlur('websiteUrl')}
                    registerRef={registerRef}
                  />
                </div>

                <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
                  <SelectField
                    id={fieldId('service')}
                    label="Primary objective"
                    value={formData.service}
                    options={SERVICE_OPTIONS}
                    onChange={(value) => update('service', value)}
                    registerRef={registerRef}
                  />
                  <SelectField
                    id={fieldId('budget')}
                    label="Monthly marketing budget"
                    value={formData.budget}
                    options={BUDGET_OPTIONS}
                    numeric
                    onChange={(value) => update('budget', value)}
                    registerRef={registerRef}
                  />
                </div>

                <div className="p-5 sm:p-7">
                  <TextAreaField
                    id={fieldId('message')}
                    label="Growth objectives & current friction"
                    optional
                    rows={4}
                    value={formData.message}
                    hint="Current ad spend, organic targets, or the funnel step that leaks."
                    placeholder="Organic traffic is flat while CAC climbs and our category terms never surface in AI Overviews…"
                    onChange={(value) => update('message', value)}
                    registerRef={registerRef}
                  />
                </div>
              </div>

              <div className="border-t border-line p-5 sm:p-7">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="focus-ring btn btn-signal w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    'Sending…'
                  ) : (
                    <>
                      <span>Request free KPI &amp; SEO audit</span>
                      <ArrowRight aria-hidden className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </SectionShell>

        <SectionShell
          index="03"
          label="Straight to the pod"
          tone="paper"
          title="Prefer to skip the form?"
          lede="Reach a growth lead directly. Same 48-hour response, no gatekeeping."
        >
          <ul className="divide-y divide-line border-y border-line">
            {PROMISES.map((promise, index) => (
              <li key={promise} className="flex items-start gap-4 py-4">
                <span className="t-num t-label pt-0.5">{String(index + 1).padStart(2, '0')}</span>
                <Check
                  aria-hidden
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-900"
                  strokeWidth={2.5}
                />
                <span className="text-sm leading-relaxed text-ink-700">{promise}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-12 grid divide-y divide-line border border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              {
                term: 'Email',
                icon: <Mail aria-hidden className="h-4 w-4" />,
                node: (
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="focus-ring inline-flex items-center gap-2 font-display text-sm font-bold text-ink-900 transition-colors duration-200 ease-editorial hover:text-ink-500"
                  >
                    {CONTACT_EMAIL}
                  </a>
                ),
              },
              {
                term: 'Phone',
                icon: <Phone aria-hidden className="h-4 w-4" />,
                node: (
                  <a
                    href={`tel:${CONTACT_PHONE.replace(/[^\d+]/g, '')}`}
                    className="focus-ring t-num inline-flex items-center gap-2 font-display text-sm font-bold text-ink-900 transition-colors duration-200 ease-editorial hover:text-ink-500"
                  >
                    {CONTACT_PHONE}
                  </a>
                ),
              },
              {
                term: 'Studios',
                icon: <MapPin aria-hidden className="h-4 w-4" />,
                node: (
                  <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-ink-900">
                    8th main, 13 th  A Cross, Judical Layout, GKVK Post Bengaluru - 560065
                  </span>
                ),
              },
            ].map((channel) => (
              <div key={channel.term} className="p-5 surface-paper">
                <dt className="t-label flex items-center gap-2">
                  {channel.icon}
                  {channel.term}
                </dt>
                <dd className="mt-3 break-words">{channel.node}</dd>
              </div>
            ))}
          </dl>
        </SectionShell>
        <PageCustomSections blocks={extraSections} />
      </main>

      <Footer />
    </div>
  )
}
