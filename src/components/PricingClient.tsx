'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

/* ── Icons ───────────────────────────────────────────────────────── */

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="flex-shrink-0">
    <circle cx="11" cy="11" r="9" fill="#D5FE52" />
    <path d="M6.8 11.2 9.5 13.9 15.2 8.2" stroke="#0e0f0f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
)

const CheckIconGradient = ({ uid }: { uid: string }) => (
  <svg width="22" height="22" fill="none" viewBox="0 0 22 22" className="flex-shrink-0">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.063 11A8.937 8.937 0 0 1 11 2.062 8.937 8.937 0 0 1 19.938 11 8.937 8.937 0 0 1 11 19.938 8.937 8.937 0 0 1 2.062 11Zm12.246-1.663a.687.687 0 1 0-1.118-.8l-2.966 4.153-1.49-1.488a.687.687 0 0 0-.97.971l2.062 2.063a.686.686 0 0 0 1.045-.086l3.437-4.813Z"
      fill={`url(#${uid})`}
    />
    <defs>
      <radialGradient id={uid} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(47.107 -2.872 6.206) scale(21.6179)">
        <stop offset=".015" stopColor="#D5FE52" />
        <stop offset=".302" stopColor="#FFE0C9" />
        <stop offset=".572" stopColor="#FED8E7" />
        <stop offset="1" stopColor="#DBCBFF" />
      </radialGradient>
    </defs>
  </svg>
)

const CrossIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="flex-shrink-0">
    <circle cx="11" cy="11" r="9" fill="#FF7C7C" />
    <path d="M7.8 7.8 14.2 14.2 M14.2 7.8 7.8 14.2" stroke="#0e0f0f" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
)

const InfoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0 opacity-50">
    <circle cx="7" cy="7" r="6" stroke="#808484" strokeWidth="1.2" />
    <circle cx="7" cy="4.5" r="0.7" fill="#808484" />
    <path d="M7 6.5v3.5" stroke="#808484" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
)

/* ── Data ────────────────────────────────────────────────────────── */

type Period = 'annual' | '3-month' | 'monthly'

interface PriceInfo {
  price: number
  saveAmount?: number
  totalAmount?: number
  totalLabel?: string
}

const periodTabs: { id: Period; label: string; discount?: string }[] = [
  { id: 'annual', label: 'Annual', discount: '-40%' },
  { id: '3-month', label: '3-month', discount: '-20%' },
  { id: 'monthly', label: 'Monthly' },
]

interface Feature {
  text: string
  subtitle?: string
  tooltip?: string
  included?: boolean
}

interface Plan {
  id: string
  name: string
  badge: string
  badgeStyle: 'outline' | 'solid' | 'gradient'
  description: string
  pricing: Record<Period, PriceInfo>
  features: Feature[]
  ctaHref: string
}

const plans: Plan[] = [
  {
    id: 'manual',
    name: 'Manual',
    badge: 'No AI',
    badgeStyle: 'outline',
    description: 'A great starting point for creating quizzes and tests using your imagination',
    pricing: {
      annual: { price: 12, saveAmount: 84, totalAmount: 144, totalLabel: 'per year' },
      '3-month': { price: 16, saveAmount: 9, totalAmount: 48, totalLabel: 'per 3 months' },
      monthly: { price: 19 },
    },
    features: [
      { text: 'Unlimited challenges' },
      { text: 'Unlimited views' },
      { text: 'Unlimited completions and leads' },
      { text: 'Lead form + reCAPTCHA' },
      { text: 'Real-time analytics' },
      { text: 'Customization' },
      { text: 'Embedding' },
      { text: 'AI generations from prompt', tooltip: 'Generate quizzes from a text prompt', included: false },
      { text: 'AI generations from your content', subtitle: 'Your text, file, link or video', tooltip: 'Generate quizzes from your existing content', included: false },
      { text: 'AI images', included: false },
      { text: 'Integrations', included: false },
      { text: 'Custom domains', included: false },
    ],
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=pricing_manual',
  },
  {
    id: 'ai-magic',
    name: 'AI Magic',
    badge: 'With AI',
    badgeStyle: 'solid',
    description: 'A perfect setup for creating challenges faster and easier using AI power',
    pricing: {
      annual: { price: 24, saveAmount: 180, totalAmount: 288, totalLabel: 'per year' },
      '3-month': { price: 32, saveAmount: 21, totalAmount: 96, totalLabel: 'per 3 months' },
      monthly: { price: 39 },
    },
    features: [
      { text: 'AI based on GPT-5 Mini', tooltip: 'Optimized for speed and quality' },
      { text: '50 credits for AI generations', subtitle: 'Per month', tooltip: 'Monthly allowance' },
      { text: '50 credits for AI images', subtitle: 'Per month', tooltip: 'Monthly allowance' },
      { text: 'AI generations from prompt', tooltip: 'Generate quizzes from a text prompt' },
      { text: 'AI generations from your content', subtitle: 'Your text, file, link or video', tooltip: 'Generate quizzes from your existing content', included: false },
      { text: '1 custom domain' },
      { text: 'Unlimited challenges' },
      { text: 'Unlimited views' },
      { text: 'Unlimited completions and leads' },
      { text: 'Lead form + reCAPTCHA' },
      { text: 'Real-time analytics' },
      { text: 'Customization' },
      { text: 'Embedding' },
      { text: 'Integrations with Google Sheets, Email, Webhooks, Zapier, and Make' },
      { text: 'Integration with Google Tag Manager', included: false },
    ],
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=pricing_ai_magic',
  },
  {
    id: 'ai-magic-max',
    name: 'AI Magic Max',
    badge: 'Most powerful',
    badgeStyle: 'gradient',
    description: 'The highest quality results with GPT-5.2 to bring your best ideas to life',
    pricing: {
      annual: { price: 42, saveAmount: 324, totalAmount: 504, totalLabel: 'per year' },
      '3-month': { price: 56, saveAmount: 39, totalAmount: 168, totalLabel: 'per 3 months' },
      monthly: { price: 69 },
    },
    features: [
      { text: 'AI based on GPT-5.1 / GPT-5.2', tooltip: 'Highest quality model' },
      { text: '100 credits for AI generations', subtitle: 'Per month', tooltip: 'Monthly allowance' },
      { text: '100 credits for AI images', subtitle: 'Per month', tooltip: 'Monthly allowance' },
      { text: 'AI generations from prompt', tooltip: 'Generate quizzes from a text prompt' },
      { text: 'AI generations from your content', subtitle: 'Your text, file, link or video', tooltip: 'Generate quizzes from your existing content' },
      { text: 'Unlimited custom domains' },
      { text: 'Unlimited challenges' },
      { text: 'Unlimited views' },
      { text: 'Unlimited completions and leads' },
      { text: 'Lead form + reCAPTCHA' },
      { text: 'Real-time analytics' },
      { text: 'Customization' },
      { text: 'Embedding' },
      { text: 'Integrations with Google Sheets, Email, Webhooks, Zapier, and Make' },
      { text: 'Integration with Google Tag Manager' },
    ],
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=pricing_ai_magic_max',
  },
]

/* ── Comparison table data ───────────────────────────────────────── */

type CellValue = boolean | string

interface CompareRow {
  feature: string
  tooltip?: string
  icon?: string
  values: [CellValue, CellValue, CellValue] // manual, ai-magic, ai-magic-max — order matches `plans`
}

interface CompareGroup {
  title: string
  rows: CompareRow[]
}

const comparison: CompareGroup[] = [
  {
    title: 'Core features',
    rows: [
      { feature: 'Unlimited challenges', values: [true, true, true] },
      { feature: 'Unlimited views', values: [true, true, true] },
      { feature: 'Unlimited completions and leads', values: [true, true, true] },
      { feature: 'Lead form + reCAPTCHA', values: [true, true, true] },
      { feature: 'Real-time analytics', values: [true, true, true] },
      { feature: 'Customization', values: [true, true, true] },
      { feature: 'Embedding', values: [true, true, true] },
      { feature: 'Custom domains', values: [false, '1 domain', 'Unlimited'] },
    ],
  },
  {
    title: 'AI features',
    rows: [
      { feature: 'AI model', values: [false, 'GPT-5 Mini', 'GPT-5.1 / GPT-5.2'] },
      { feature: 'AI generation credits / month', values: [false, '50', '100'] },
      { feature: 'AI image credits / month', values: [false, '50', '100'] },
      { feature: 'AI generations from prompt', values: [false, true, true] },
      { feature: 'AI generations from your content', tooltip: 'Your text, file, link or video', values: [false, false, true] },
    ],
  },
  {
    title: 'Integrations',
    rows: [
      { feature: 'Google Sheets', icon: '/images/icon-google-sheets.svg', values: [false, true, true] },
      { feature: 'Email', icon: '/images/icon-email.svg', values: [false, true, true] },
      { feature: 'Webhooks', icon: '/images/icon-webhook.svg', values: [false, true, true] },
      { feature: 'Zapier', icon: '/images/icon-zapier.svg', values: [false, true, true] },
      { feature: 'Make', icon: '/images/icon-make.svg', values: [false, true, true] },
      { feature: 'Google Tag Manager', icon: '/images/icon-gtm.svg', values: [false, false, true] },
    ],
  },
]

/* ── Tooltip ─────────────────────────────────────────────────────── */

function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <span className="tooltip-wrap">
      {children}
      <span className="tooltip-box">{text}</span>
    </span>
  )
}

/* ── Helpers ─────────────────────────────────────────────────────── */

const GRADIENT_BG = 'linear-gradient(90deg, #D5FE52 0%, #FFE0C9 35.45%, #FED8E7 71.68%, #DBCBFF 100%)'

const BADGE_BASE = 'inline-flex items-center px-3 py-1.5 rounded-[10px] font-tt-medium text-[13px] leading-[18px] whitespace-nowrap'

function PlanBadge({ label, style }: { label: string; style: Plan['badgeStyle'] }) {
  if (style === 'gradient') {
    return (
      <span className={`${BADGE_BASE} text-m-900`} style={{ background: GRADIENT_BG }}>
        {label}
      </span>
    )
  }
  if (style === 'solid') {
    return <span className={`${BADGE_BASE} bg-m-700 text-white`}>{label}</span>
  }
  return <span className={`${BADGE_BASE} bg-transparent border border-m-600 text-m-200`}>{label}</span>
}

const PILL_BASE = 'inline-flex items-center px-2.5 py-[3px] rounded-full font-tt-medium text-[12px] leading-[18px]'

function DiscountPill({ text, active }: { text: string; active: boolean }) {
  if (active) {
    return <span className={`${PILL_BASE} bg-m-900 text-white`}>{text}</span>
  }
  return (
    <span className={`${PILL_BASE} text-m-900`} style={{ background: GRADIENT_BG }}>
      {text}
    </span>
  )
}

/* ── Main component ──────────────────────────────────────────────── */

export default function PricingClient() {
  const [period, setPeriod] = useState<Period>('annual')

  return (
    <main className="bg-m-900 min-h-screen">
      {/* Hero */}
      <section className="px-3 md:px-6 pt-[160px] pb-10 w-full flex flex-col items-center">
        <div className="w-[1280px] max-w-full flex flex-col items-center gap-6 text-center">
          <span className="font-tt-medium text-[17px] leading-[140%] text-lime-primary">
            Pricing
          </span>

          <h1 className="font-tt-demibold text-[36px] leading-[120%] text-white m-0 md:text-[56px]">
            Simple and affordable
          </h1>

          <p className="font-tt-regular text-[16px] leading-[150%] text-m-100 m-0 md:text-[20px]">
            Easily start creating unlimited interactive content.
            <br className="hidden md:block" />
            {' '}No extra charges. No hidden fees.
          </p>

          <div className="flex flex-row flex-wrap justify-center items-center gap-x-7 gap-y-3 mt-2">
            <div className="flex items-center gap-2">
              <CheckIconGradient uid="pchk1" />
              <span className="font-tt-regular text-[15px] text-m-100">10-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIconGradient uid="pchk2" />
              <span className="font-tt-regular text-[15px] text-m-100">No credit card needed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Period switcher */}
      <section className="px-3 md:px-6 w-full flex justify-center pt-5 pb-10">
        <div
          role="tablist"
          aria-label="Billing period"
          className="flex bg-transparent rounded-full p-1.5 gap-1 border border-m-600 w-full sm:w-auto"
        >
          {periodTabs.map((tab) => {
            const active = tab.id === period
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setPeriod(tab.id)}
                className={[
                  'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-none cursor-pointer font-tt-medium leading-5 transition-colors duration-200',
                  'flex-1 sm:flex-none text-[14px] sm:text-[15px]',
                  active
                    ? 'bg-lime-primary text-m-900'
                    : 'bg-transparent text-white hover:bg-white/5',
                ].join(' ')}
              >
                {tab.label}
                {tab.discount && (active
                  ? <DiscountPill text={tab.discount} active={active} />
                  : <span className="hidden sm:contents"><DiscountPill text={tab.discount} active={active} /></span>
                )}
              </button>
            )
          })}
        </div>
      </section>

      {/* Plan cards */}
      <section className="px-3 md:px-6 w-full flex justify-center pb-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-[1280px] max-w-full">
          {plans.map((plan, planIndex) => {
            const price = plan.pricing[period]
            const isFeatured = plan.id === 'ai-magic-max'
            // On mobile: reverse order (AI Magic Max first), on desktop: natural order
            const mobileOrder = plans.length - planIndex
            return (
              <div
                key={plan.id}
                className={[
                  'flex flex-col gap-6 relative border-none bg-m-800',
                  'p-4 lg:p-8 rounded-[20px] lg:rounded-[32px] lg:!order-none',
                  isFeatured ? 'pricing-featured-card' : '',
                ].join(' ')}
                style={{ order: mobileOrder }}
              >
                {/* Header */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-row items-center justify-between gap-3">
                    <h3 className="font-tt-demibold text-[24px] leading-[140%] text-white m-0">
                      {plan.name}
                    </h3>
                    <PlanBadge label={plan.badge} style={plan.badgeStyle} />
                  </div>

                  <p className="font-tt-regular text-[15px] leading-[145%] text-m-100 m-0 min-h-[44px]">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline gap-1">
                    <span className="font-tt-demibold text-[48px] leading-[110%] text-white">
                      ${price.price}
                    </span>
                    <span className="font-tt-medium text-[17px] text-m-100">
                      /month
                    </span>
                  </div>

                  <div className="font-tt-regular text-[14px] leading-5 min-h-5">
                    {price.saveAmount !== undefined ? (
                      <>
                        <span className="text-lime-primary">Save ${price.saveAmount}</span>
                        <span className="text-m-200">
                          {' '}· ${price.totalAmount} {price.totalLabel}
                        </span>
                      </>
                    ) : (
                      <span className="text-m-200">Billed monthly</span>
                    )}
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={plan.ctaHref}
                  target="_blank"
                  rel="noopener"
                  className={[
                    'flex items-center justify-center h-[52px] rounded-2xl font-tt-medium text-[17px] transition-colors duration-150',
                    isFeatured
                      ? 'bg-lime-primary text-m-900 hover:bg-lime-300'
                      : 'bg-m-700 text-white hover:bg-[#2a2c2c]',
                  ].join(' ')}
                >
                  Start for free
                </Link>

                {/* Divider */}
                <div className="h-px bg-m-600 w-full" />

                {/* Features */}
                <ul className="list-none p-0 m-0 flex flex-col gap-3.5">
                  {plan.features.map((feature, i) => {
                    const included = feature.included !== false
                    return (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-px">
                          {included ? <CheckIcon /> : <CrossIcon />}
                        </div>
                        <div className="flex flex-col gap-0.5 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={[
                                'font-tt-regular text-[15px] leading-[145%]',
                                included ? 'text-white' : 'text-m-200',
                              ].join(' ')}
                            >
                              {feature.text}
                            </span>
                            {feature.tooltip && (
                              <Tooltip text={feature.tooltip}><InfoIcon /></Tooltip>
                            )}
                          </div>
                          {feature.subtitle && (
                            <span className="font-tt-regular text-[13px] leading-[145%] text-m-200">
                              {feature.subtitle}
                            </span>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      {/* Divider between plan cards and comparison */}
      <div className="px-3 md:px-6 w-full flex justify-center">
        <div className="h-px bg-m-600 w-[1280px] max-w-full" />
      </div>

      {/* ── Comparison ─────────────────────────────────────────────── */}

      {/* Mobile: plan picker + feature checklist */}
      <section className="block md:hidden w-full pt-[60px] pb-[100px]">
        <MobileComparison period={period} />
      </section>

      {/* Tablet/Desktop: comparison */}
      <section className="hidden md:flex w-full flex-col items-center pt-[60px] px-6 pb-[120px]">
        <div className="w-[1280px] max-w-full flex flex-col gap-6">
          <CompareGroupedCards period={period} />
        </div>
      </section>
    </main>
  )
}

function CompareCell({ value }: { value: CellValue }) {
  if (value === true) return <CheckIcon />
  if (value === false) return <CrossIcon />
  return <span className="font-tt-medium text-[14px] text-white">{value}</span>
}

function FeatureLabel({ row }: { row: CompareRow }) {
  return (
    <div className="flex items-center gap-2.5">
      {row.icon && (
        <div className="relative w-5 h-5 flex-shrink-0">
          <Image src={row.icon} alt="" fill style={{ objectFit: 'contain' }} />
        </div>
      )}
      <span>{row.feature}</span>
      {row.tooltip && (
        <Tooltip text={row.tooltip}><InfoIcon /></Tooltip>
      )}
    </div>
  )
}

/* ── Comparison: grouped cards ────────────────────────────────────── */

const COL_TEMPLATE = 'minmax(200px, 1.6fr) repeat(3, minmax(120px, 1fr))'

function CompareGroupedCards({ period }: { period: Period }) {
  return (
    <div className="flex flex-col gap-5">
      <CompareHeader period={period} />

      {comparison.map((group, gi) => (
        <GroupedCard key={gi} group={group} />
      ))}

      {/* CTA row */}
      <div
        className="grid gap-2.5 items-center"
        style={{ gridTemplateColumns: COL_TEMPLATE }}
      >
        <div />
        {plans.map((plan) => (
          <Link
            key={plan.id}
            href={plan.ctaHref}
            target="_blank"
            rel="noopener"
            className="flex items-center justify-center h-12 rounded-2xl bg-m-800 text-white font-tt-medium text-[15px] transition-colors duration-150 hover:bg-m-700"
          >
            Start for free
          </Link>
        ))}
      </div>
    </div>
  )
}

/* ── Compare header ───────────────────────────────────────────────── */

function CompareHeader({ period }: { period: Period }) {
  return (
    <div className="sticky top-[72px] md:top-[84px] z-[5] bg-[rgba(14,15,15,0.95)] backdrop-blur-[12px] py-3">
      <div
        className="grid gap-2.5 items-stretch"
        style={{ gridTemplateColumns: COL_TEMPLATE }}
      >
        <div className="flex items-center pl-1 font-tt-demibold text-[24px] leading-[140%] text-white">
          Compare plans
        </div>
        {plans.map((plan) => {
          const price = plan.pricing[period]
          return (
            <div
              key={plan.id}
              className="bg-transparent border border-m-600 rounded-full px-4 py-2.5 flex items-center justify-between gap-2.5 min-w-0"
            >
              <span className="font-tt-demibold text-[15px] text-white whitespace-nowrap overflow-hidden text-ellipsis">
                {plan.name}
              </span>
              <span className="font-tt-regular text-[15px] text-m-200 flex-shrink-0">
                ${price.price}/mo
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}


function GroupedCard({ group }: { group: CompareGroup }) {
  return (
    <div className="bg-m-800 rounded-3xl px-4 pt-4 pb-2 md:px-5 md:pt-5">
      <h3 className="font-tt-demibold text-[18px] text-white mt-0 mb-3 mx-0">
        {group.title}
      </h3>

      {group.rows.map((row, ri) => (
        <div
          key={ri}
          className={`grid items-center ${ri > 0 ? 'border-t border-white/[0.04]' : ''}`}
          style={{ gridTemplateColumns: COL_TEMPLATE }}
        >
          <div className="py-3 pl-0 pr-3 font-tt-regular text-[15px] text-m-100">
            <FeatureLabel row={row} />
          </div>
          {row.values.map((v, ci) => (
            <div key={ci} className="py-3 px-3 flex justify-center">
              <CompareCell value={v} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/* ── Mobile comparison: plan picker + checklist ──────────────────── */

function MobileComparison({ period }: { period: Period }) {
  const [planIdx, setPlanIdx] = useState(2) // default AI Magic Max
  const plan = plans[planIdx]
  const price = plan.pricing[period]

  return (
    <div className="px-3 flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="font-tt-medium text-[12px] text-lime-primary">
          Compare plans
        </span>
        <h2 className="font-tt-demibold text-[26px] leading-[140%] text-white m-0">
          Pick a plan to see what&apos;s included
        </h2>
      </div>

      {/* Sticky plan picker — pills with stroke container */}
      <div className="sticky top-[72px] md:top-[84px] z-[5] bg-[rgba(14,15,15,0.95)] backdrop-blur-[12px] pt-2 pb-1">
        <div role="tablist" className="flex gap-2">
          {[...plans].reverse().map((p, displayIdx) => {
            const i = plans.length - 1 - displayIdx
            const active = i === planIdx
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={active}
                onClick={() => setPlanIdx(i)}
                className={[
                  'flex-1 px-2 py-2.5 rounded-full cursor-pointer font-tt-medium text-[13px] leading-[18px] whitespace-nowrap overflow-hidden text-ellipsis transition-colors duration-150',
                  active
                    ? 'bg-lime-primary text-m-900 border-none'
                    : 'bg-transparent text-white border border-m-600',
                ].join(' ')}
              >
                {p.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* Feature groups */}
      {comparison.map((group) => (
        <div key={group.title} className="bg-m-800 rounded-[20px] p-4 flex flex-col gap-3.5">
          <h3 className="font-tt-demibold text-[16px] text-white m-0">
            {group.title}
          </h3>
          <div className="flex flex-col gap-2.5">
            {group.rows.map((row, ri) => {
              const value = row.values[planIdx]
              const isText = typeof value === 'string'
              return (
                <div key={ri} className="flex items-start gap-3 py-1">
                  <div className="mt-px">
                    {value === true && <CheckIcon />}
                    {value === false && <CrossIcon />}
                    {isText && <CheckIcon />}
                  </div>
                  <div className="flex-1 flex flex-col gap-0.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={[
                          'font-tt-regular text-[15px] leading-[145%]',
                          value === false ? 'text-m-200' : 'text-white',
                        ].join(' ')}
                      >
                        {row.feature}
                      </span>
                      {row.tooltip && (
                        <Tooltip text={row.tooltip}><InfoIcon /></Tooltip>
                      )}
                    </div>
                    {isText && (
                      <span className="font-tt-medium text-[13px] text-lime-primary">
                        {value}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}

      {/* Price + CTA at the bottom */}
      <div className="flex items-center justify-between gap-4 pt-3 px-1">
        <div className="flex items-baseline gap-1.5">
          <span className="font-tt-demibold text-[28px] text-white">
            ${price.price}
          </span>
          <span className="font-tt-regular text-[14px] text-m-200">
            /month
          </span>
        </div>
        <Link
          href={plan.ctaHref}
          target="_blank"
          rel="noopener"
          className="px-6 py-3.5 rounded-2xl bg-m-800 text-white font-tt-medium text-[15px]"
        >
          Start for free
        </Link>
      </div>
    </div>
  )
}
