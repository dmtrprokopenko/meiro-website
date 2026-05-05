/* "One platform, endless potential" — features grid section */

import Image from 'next/image'

/* Gradient icon SVG for Score-based card — radial gradient D5FE52 → DBCBFF */
const ScoreIcon = () => (
  <svg width="26" height="27" viewBox="0 0 26 26.001" fill="none" className="flex-shrink-0">
    <defs>
      <radialGradient id="score-g" cx="8.765%" cy="11.319%" r="120.937%">
        <stop offset="0%" stopColor="#D5FE52"/>
        <stop offset="100%" stopColor="#DBCBFF"/>
      </radialGradient>
    </defs>
    <path d="M 12.561 6.253 C 12.561 6.174 12.559 6.095 12.556 6.016 L 6.074 6.016 L 6.074 12.5 C 6.161 12.504 6.247 12.505 6.334 12.505 C 9.773 12.505 12.56 9.706 12.56 6.253 Z M 13.551 6.016 C 13.674 2.673 16.413 0 19.773 0 C 23.211 0 26 2.8 26 6.252 C 26 9.632 23.33 12.386 19.991 12.502 L 19.991 13.499 C 23.329 13.615 25.999 16.368 25.999 19.748 C 25.999 23.201 23.211 26.001 19.773 26.001 C 16.416 26.001 13.679 23.333 13.551 19.993 L 12.448 19.993 C 12.451 19.912 12.453 19.83 12.453 19.748 C 12.453 16.295 9.665 13.495 6.226 13.495 L 6.073 13.497 L 6.073 19.993 L 12.448 19.993 C 12.32 23.333 9.583 26.001 6.226 26.001 C 2.788 26.001 0 23.201 0 19.748 C 0 16.347 2.705 13.58 6.073 13.497 L 6.073 12.5 C 2.756 12.363 0.108 9.618 0.108 6.253 C 0.108 2.8 2.895 0 6.334 0 C 9.694 0 12.433 2.673 12.556 6.016 Z" fill="url(#score-g)"/>
  </svg>
)

/* Gradient icon SVG for Answer-based card — linear gradient D5FE52 → 82F9D9 */
const AnswerIcon = () => (
  <svg width="26" height="26" viewBox="0 0 25.9 25.9" fill="none" className="flex-shrink-0">
    <defs>
      <linearGradient id="answer-g" x1="0" x2="1" y1="0.302" y2="0.698">
        <stop offset="0%" stopColor="#D5FE52"/>
        <stop offset="100%" stopColor="#82F9D9"/>
      </linearGradient>
    </defs>
    <path d="M 15.7 10.4 C 18.572 10.4 20.9 8.072 20.9 5.2 C 20.9 2.328 18.572 0 15.7 0 C 12.828 0 10.5 2.328 10.5 5.2 L 15.7 5.2 Z" fill="url(#answer-g)"/>
    <path d="M 15.5 15.7 C 15.5 18.572 17.828 20.9 20.7 20.9 C 23.572 20.9 25.9 18.572 25.9 15.7 C 25.9 12.828 23.572 10.5 20.7 10.5 L 20.7 15.7 Z" fill="url(#answer-g)"/>
    <path d="M 10.4 10.2 C 10.4 7.328 8.072 5 5.2 5 C 2.328 5 0 7.328 0 10.2 C 0 13.072 2.328 15.4 5.2 15.4 L 5.2 10.2 Z" fill="url(#answer-g)"/>
    <path d="M 10.2 15.5 C 7.328 15.5 5 17.828 5 20.7 C 5 23.572 7.328 25.9 10.2 25.9 C 13.072 25.9 15.4 23.572 15.4 20.7 L 10.2 20.7 Z" fill="url(#answer-g)"/>
  </svg>
)

function Chip({ icon, label, soon }: { icon: string; label: string; soon?: boolean }) {
  return (
    <div className="relative inline-flex flex-row items-center gap-2.5 px-4 py-3 rounded-[14px] bg-m-700 overflow-hidden">
      <div className="relative w-5 h-5 flex-shrink-0">
        <Image src={icon} alt="" fill style={{ objectFit: 'contain' }} />
      </div>
      <span className="font-tt-medium text-[15px] leading-5 text-white whitespace-pre">
        {label}
      </span>
      {soon && (
        <span className="absolute top-1 right-1.5 font-tt-medium text-[9px] leading-3 text-meiro-red">
          Soon
        </span>
      )}
    </div>
  )
}

function IntegrationChip({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="inline-flex flex-row items-center gap-2 px-3.5 py-3 rounded-[14px] bg-m-700">
      <div className="relative w-6 h-6 flex-shrink-0">
        <Image src={icon} alt="" fill style={{ objectFit: 'contain' }} />
      </div>
      <span className="font-tt-medium text-[15px] leading-[120%] text-white whitespace-pre">
        {label}
      </span>
    </div>
  )
}

function SmallChip({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center h-9 px-3.5 py-2 rounded-[14px] bg-m-700">
      <span className="font-tt-medium text-[15px] leading-5 text-white whitespace-pre">
        {label}
      </span>
    </div>
  )
}

/* Shared classes — desktop card, mobile card, headings */
const CARD_DESKTOP = 'flex flex-col items-start bg-m-800 rounded-[30px] px-[30px] pt-[25px] pb-[30px]'
const CARD_DESKTOP_NO_PB = 'flex flex-col items-start bg-m-800 rounded-[30px] px-[30px] pt-[25px]'
const CARD_MOBILE = 'flex flex-col bg-m-800 rounded-3xl px-6 pt-[22px] pb-6'
const H_DESKTOP = 'font-tt-demibold text-[24px] leading-[140%] text-white m-0'
const H_MOBILE = 'font-tt-demibold text-[20px] leading-[140%] text-white m-0'
const P_DESKTOP = 'font-tt-regular text-[17px] leading-[145%] text-m-100 m-0'
const P_MOBILE = 'font-tt-regular text-[15px] leading-[145%] text-m-100 m-0'

export default function FeaturesGridSection() {
  return (
    <section
      id="platform"
      className="px-3 md:px-6 bg-m-900 w-full flex flex-col items-center gap-10 pt-[120px]"
    >
      <div className="w-[1280px] max-w-full flex flex-col items-start gap-[50px]">
        {/* Heading */}
        <h2 className="font-tt-demibold text-[28px] leading-[140%] text-white m-0 md:text-[40px]">
          One platform, endless potential
          <br />
          <span className="text-m-300">All features you need included</span>
        </h2>

        {/* Desktop Grid */}
        <div className="hidden lg:flex flex-col items-start gap-6 w-full">
          {/* Row 1: Score-based + Answer-based */}
          <div className="flex flex-row items-stretch gap-6 w-full">
            <div className={`${CARD_DESKTOP} flex-1 gap-3`}>
              <div className="flex flex-row items-center gap-3 w-full">
                <ScoreIcon />
                <h4 className={H_DESKTOP}>Score-based</h4>
              </div>
              <p className={P_DESKTOP}>
                Each question can be assigned points for a correct answer, and the results are based on the number of correct answers
              </p>
            </div>

            <div className={`${CARD_DESKTOP} flex-1 gap-3`}>
              <div className="flex flex-row items-center gap-3 w-full">
                <AnswerIcon />
                <h4 className={H_DESKTOP}>Answer-based</h4>
              </div>
              <p className={P_DESKTOP}>
                Questions won&apos;t be assigned points, and the results will be based on user responses. Suitable for personality quizzes
              </p>
            </div>
          </div>

          {/* Row 2: Six block types + Lead form */}
          <div className="flex flex-row items-stretch gap-6 w-full">
            <div className={`${CARD_DESKTOP} w-[530px] flex-shrink-0 gap-[25px]`}>
              <h4 className={H_DESKTOP}>Six types of blocks</h4>
              <div className="flex flex-wrap gap-2.5">
                <Chip icon="/images/icon-single-choice.svg" label="Single choice" />
                <Chip icon="/images/icon-multiple-choice.svg" label="Multiple choice" />
                <Chip icon="/images/icon-lead-form.svg" label="Lead form" />
                <Chip icon="/images/icon-result.svg" label="Result" />
                <Chip icon="/images/icon-picture-choice.svg" label="Picture choice" soon />
                <Chip icon="/images/icon-fill-gaps.svg" label="Fill in the gaps" soon />
              </div>
            </div>

            <div className={`${CARD_DESKTOP} flex-1 gap-[25px]`}>
              <h4 className={H_DESKTOP}>Fully-equipped lead form</h4>
              <div className="flex flex-wrap gap-2.5">
                <Chip icon="/images/icon-name.svg" label="Name" />
                <Chip icon="/images/icon-email.svg" label="Email" />
                <Chip icon="/images/icon-phone.svg" label="Phone number" />
                <Chip icon="/images/icon-text-field.svg" label="Text field" />
                <Chip icon="/images/icon-number.svg" label="Number" />
                <Chip icon="/images/icon-country.svg" label="Country" />
                <Chip icon="/images/icon-link.svg" label="Link" />
                <Chip icon="/images/icon-hidden-field.svg" label="Hidden field" />
                <Chip icon="/images/icon-privacy.svg" label="Privacy" />
                <Chip icon="/images/icon-recaptcha.svg" label="reCAPTCHA" />
              </div>
            </div>
          </div>

          {/* Row 3: Embedding + Custom domains */}
          <div className="flex flex-row items-stretch gap-6 w-full">
            {/* Embedding card */}
            <div className={`${CARD_DESKTOP_NO_PB} flex-1 gap-[25px] h-[310px] overflow-hidden relative`}>
              <h4 className={`${H_DESKTOP} flex-shrink-0 relative z-[1]`}>Embedding</h4>
              <div className="absolute bottom-0 left-4 -right-[7px] top-[79px] overflow-hidden rounded-t-xl z-[1]">
                <Image
                  src="/images/feature-embed.webp"
                  alt="Embedding"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top left' }}
                />
              </div>
            </div>

            {/* Custom domains card */}
            <div className={`${CARD_DESKTOP_NO_PB} flex-1 gap-[25px] h-[310px] overflow-hidden relative`}>
              <h4 className={`${H_DESKTOP} flex-shrink-0`}>Custom domains</h4>
              <div className="absolute bottom-0 left-0 right-0 top-[79px] overflow-hidden rounded-t-xl border border-m-600 bg-m-800">
                {[
                  'myrd.com/quiz',
                  'quiz.mybrand.com',
                  'mybrand.com/tests/onboarding',
                  'mybrand.meiro.cc/challenge',
                ].map((domain, i) => (
                  <div
                    key={i}
                    className={`px-5 py-3.5 font-tt-regular text-[14px] leading-5 text-m-100 ${i < 3 ? 'border-b border-m-600' : ''}`}
                  >
                    {domain}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 4: Protection + Integrations */}
          <div className="flex flex-row items-stretch gap-6 w-full">
            {/* Protection against retries */}
            <div className={`${CARD_DESKTOP} w-[34%] flex-shrink-0 gap-5`}>
              <h4 className={H_DESKTOP}>Protection against retries</h4>
              <div className="flex flex-col gap-3 w-full">
                <span className="font-tt-regular text-[16px] leading-6 text-white">Based on</span>
                <div className="flex flex-wrap gap-2">
                  <SmallChip label="Fingerprint" />
                  <SmallChip label="User IP" />
                  <SmallChip label="User-Agent" />
                </div>
              </div>
            </div>

            {/* Integrations */}
            <div className={`${CARD_DESKTOP} flex-1 gap-[25px]`}>
              <h4 className={H_DESKTOP}>Integrations</h4>
              <div className="flex flex-wrap gap-2.5">
                <IntegrationChip icon="/images/icon-google-sheets.svg" label="Google Sheets" />
                <IntegrationChip icon="/images/icon-webhook.svg" label="Webhook" />
                <IntegrationChip icon="/images/icon-zapier.svg" label="Zapier" />
                <IntegrationChip icon="/images/icon-make.svg" label="Make" />
                <IntegrationChip icon="/images/icon-email.svg" label="Email" />
                <IntegrationChip icon="/images/icon-gtm.svg" label="Google Tag Manager" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: stacked cards */}
        <div className="flex lg:hidden flex-col gap-4 w-full">
          {/* Score-based */}
          <div className={`${CARD_MOBILE} gap-3`}>
            <div className="flex items-center gap-3">
              <ScoreIcon />
              <h4 className={H_MOBILE}>Score-based</h4>
            </div>
            <p className={P_MOBILE}>
              Each question can be assigned points for a correct answer, and the results are based on the number of correct answers
            </p>
          </div>

          {/* Answer-based */}
          <div className={`${CARD_MOBILE} gap-3`}>
            <div className="flex items-center gap-3">
              <AnswerIcon />
              <h4 className={H_MOBILE}>Answer-based</h4>
            </div>
            <p className={P_MOBILE}>
              Questions won&apos;t be assigned points, and the results will be based on user responses. Suitable for personality quizzes
            </p>
          </div>

          {/* Six types of blocks */}
          <div className={`${CARD_MOBILE} gap-5`}>
            <h4 className={H_MOBILE}>Six types of blocks</h4>
            <div className="flex flex-wrap gap-2.5">
              <Chip icon="/images/icon-single-choice.svg" label="Single choice" />
              <Chip icon="/images/icon-multiple-choice.svg" label="Multiple choice" />
              <Chip icon="/images/icon-lead-form.svg" label="Lead form" />
              <Chip icon="/images/icon-result.svg" label="Result" />
              <Chip icon="/images/icon-picture-choice.svg" label="Picture choice" soon />
              <Chip icon="/images/icon-fill-gaps.svg" label="Fill in the gaps" soon />
            </div>
          </div>

          {/* Fully-equipped lead form */}
          <div className={`${CARD_MOBILE} gap-5`}>
            <h4 className={H_MOBILE}>Fully-equipped lead form</h4>
            <div className="flex flex-wrap gap-2.5">
              <Chip icon="/images/icon-name.svg" label="Name" />
              <Chip icon="/images/icon-email.svg" label="Email" />
              <Chip icon="/images/icon-phone.svg" label="Phone number" />
              <Chip icon="/images/icon-text-field.svg" label="Text field" />
              <Chip icon="/images/icon-number.svg" label="Number" />
              <Chip icon="/images/icon-country.svg" label="Country" />
              <Chip icon="/images/icon-link.svg" label="Link" />
              <Chip icon="/images/icon-hidden-field.svg" label="Hidden field" />
              <Chip icon="/images/icon-privacy.svg" label="Privacy" />
              <Chip icon="/images/icon-recaptcha.svg" label="reCAPTCHA" />
            </div>
          </div>

          {/* Embedding */}
          <div className="bg-m-800 rounded-3xl px-6 pt-[22px] h-[280px] overflow-hidden relative">
            <h4 className={`${H_MOBILE} relative z-[1]`}>Embedding</h4>
            <div className="absolute bottom-0 left-3 -right-1 top-[68px] overflow-hidden rounded-t-xl z-[1]">
              <Image src="/images/feature-embed.webp" alt="Embedding" fill style={{ objectFit: 'cover', objectPosition: 'top left' }} />
            </div>
          </div>

          {/* Custom domains */}
          <div className="bg-m-800 rounded-3xl px-6 pt-[22px] h-[280px] overflow-hidden relative">
            <h4 className={H_MOBILE}>Custom domains</h4>
            <div className="absolute bottom-0 left-0 right-0 top-[68px] overflow-hidden rounded-t-xl border border-m-600 bg-m-800">
              {['myrd.com/quiz', 'quiz.mybrand.com', 'mybrand.com/tests/onboarding', 'mybrand.meiro.cc/challenge'].map((domain, i) => (
                <div
                  key={i}
                  className={`px-4 py-3 font-tt-regular text-[13px] leading-5 text-m-100 ${i < 3 ? 'border-b border-m-600' : ''}`}
                >
                  {domain}
                </div>
              ))}
            </div>
          </div>

          {/* Protection against retries */}
          <div className={`${CARD_MOBILE} gap-5`}>
            <h4 className={H_MOBILE}>Protection against retries</h4>
            <div className="flex flex-col gap-3">
              <span className="font-tt-regular text-[15px] leading-6 text-white">Based on</span>
              <div className="flex flex-wrap gap-2">
                <SmallChip label="Fingerprint" />
                <SmallChip label="User IP" />
                <SmallChip label="User-Agent" />
              </div>
            </div>
          </div>

          {/* Integrations */}
          <div className={`${CARD_MOBILE} gap-5`}>
            <h4 className={H_MOBILE}>Integrations</h4>
            <div className="flex flex-wrap gap-2.5">
              <IntegrationChip icon="/images/icon-google-sheets.svg" label="Google Sheets" />
              <IntegrationChip icon="/images/icon-webhook.svg" label="Webhook" />
              <IntegrationChip icon="/images/icon-zapier.svg" label="Zapier" />
              <IntegrationChip icon="/images/icon-make.svg" label="Make" />
              <IntegrationChip icon="/images/icon-email.svg" label="Email" />
              <IntegrationChip icon="/images/icon-gtm.svg" label="Google Tag Manager" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
