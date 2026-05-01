/* "One platform, endless potential" — features grid section */

import Image from 'next/image'

/* Gradient icon SVG for Score-based card — radial gradient D5FE52 → DBCBFF */
const ScoreIcon = () => (
  <svg width="26" height="27" viewBox="0 0 26 26.001" fill="none" style={{ flexShrink: 0 }}>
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
  <svg width="26" height="26" viewBox="0 0 25.9 25.9" fill="none" style={{ flexShrink: 0 }}>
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
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: '#202222',
        borderRadius: '14px',
        padding: '12px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ width: '20px', height: '20px', position: 'relative', flexShrink: 0 }}>
        <Image src={icon} alt="" fill style={{ objectFit: 'contain' }} />
      </div>
      <span
        style={{
          fontFamily: '"TT Hoves Medium", sans-serif',
          fontSize: '15px',
          fontWeight: 400,
          lineHeight: '20px',
          color: '#fff',
          whiteSpace: 'pre',
        }}
      >
        {label}
      </span>
      {soon && (
        <span
          style={{
            position: 'absolute',
            top: '4px',
            right: '6px',
            fontFamily: '"TT Hoves Medium", sans-serif',
            fontSize: '9px',
            lineHeight: '12px',
            color: 'rgb(255, 124, 124)',
          }}
        >
          Soon
        </span>
      )}
    </div>
  )
}

function IntegrationChip({ icon, label }: { icon: string; label: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: '#202222',
        borderRadius: '14px',
        padding: '12px 14px',
      }}
    >
      <div style={{ width: '24px', height: '24px', position: 'relative', flexShrink: 0 }}>
        <Image src={icon} alt="" fill style={{ objectFit: 'contain' }} />
      </div>
      <span
        style={{
          fontFamily: '"TT Hoves Medium", sans-serif',
          fontSize: '15px',
          fontWeight: 400,
          lineHeight: '120%',
          color: '#fff',
          whiteSpace: 'pre',
        }}
      >
        {label}
      </span>
    </div>
  )
}

function SmallChip({ label }: { label: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        backgroundColor: '#202222',
        borderRadius: '14px',
        padding: '8px 14px',
        height: '36px',
      }}
    >
      <span
        style={{
          fontFamily: '"TT Hoves Medium", sans-serif',
          fontSize: '15px',
          fontWeight: 400,
          lineHeight: '20px',
          color: '#fff',
          whiteSpace: 'pre',
        }}
      >
        {label}
      </span>
    </div>
  )
}

const CARD_BG = '#171818'
const CARD_RADIUS = '30px'

export default function FeaturesGridSection() {
  return (
    <section
      id="platform"
      style={{
        backgroundColor: '#0e0f0f',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '40px',
        padding: '100px 0 0',
      }}
    >
      <div
        style={{
          width: '1200px',
          maxWidth: 'calc(100% - 48px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '50px',
        }}
      >
        {/* Heading */}
        <h2
          style={{
            fontFamily: '"TT Hoves DemiBold", sans-serif',
            fontSize: '40px',
            fontWeight: 400,
            lineHeight: '140%',
            color: '#fff',
            margin: 0,
          }}
        >
          One platform, endless potential
          <br />
          <span style={{ color: '#787878' }}>All features you need included</span>
        </h2>

        {/* Grid */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '28px',
          }}
        >
          {/* Row 1: Score-based + Answer-based */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '28px', width: '100%' }}>
            <div
              style={{
                flex: '1 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '12px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 30px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', width: '100%' }}>
                <ScoreIcon />
                <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0 }}>
                  Score-based
                </h4>
              </div>
              <p style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '17px', fontWeight: 400, lineHeight: '145%', color: '#ced1d1', margin: 0 }}>
                Each question can be assigned points for a correct answer, and the results are based on the number of correct answers
              </p>
            </div>

            <div
              style={{
                flex: '1 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '12px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 30px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', width: '100%' }}>
                <AnswerIcon />
                <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0 }}>
                  Answer-based
                </h4>
              </div>
              <p style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '17px', fontWeight: 400, lineHeight: '145%', color: '#ced1d1', margin: 0 }}>
                Questions won&apos;t be assigned points, and the results will be based on user responses. Suitable for personality quizzes
              </p>
            </div>
          </div>

          {/* Row 2: Six block types + Lead form */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '28px', width: '100%' }}>
            <div
              style={{
                width: '480px',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '25px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 30px',
              }}
            >
              <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0 }}>
                Six types of blocks
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <Chip icon="/images/icon-single-choice.svg" label="Single choice" />
                <Chip icon="/images/icon-multiple-choice.svg" label="Multiple choice" />
                <Chip icon="/images/icon-lead-form.svg" label="Lead form" />
                <Chip icon="/images/icon-result.svg" label="Result" />
                <Chip icon="/images/icon-picture-choice.svg" label="Picture choice" soon />
                <Chip icon="/images/icon-fill-gaps.svg" label="Fill in the gaps" soon />
              </div>
            </div>

            <div
              style={{
                flex: '1 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '25px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 30px',
              }}
            >
              <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0 }}>
                Fully-equipped lead form
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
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
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '28px', width: '100%' }}>
            {/* Embedding card */}
            <div
              style={{
                flex: '1 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '25px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 0',
                height: '310px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0, flexShrink: 0, position: 'relative', zIndex: 1 }}>
                Embedding
              </h4>
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '16px',
                  right: '-7px',
                  top: '79px',
                  overflow: 'hidden',
                  borderRadius: '12px 12px 0 0',
                  zIndex: 1,
                }}
              >
                <Image
                  src="/images/feature-embed.webp"
                  alt="Embedding"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top left' }}
                />
              </div>
            </div>

            {/* Custom domains card */}
            <div
              style={{
                flex: '1 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '25px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 0',
                height: '310px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0, flexShrink: 0 }}>
                Custom domains
              </h4>
              {/* Custom domains UI illustration */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  top: '79px',
                  overflow: 'hidden',
                  borderRadius: '12px 12px 0 0',
                  border: '1px solid #2e3030',
                  backgroundColor: '#171818',
                  margin: '0 0 0 0',
                }}
              >
                {[
                  'myrd.com/quiz',
                  'quiz.mybrand.com',
                  'mybrand.com/tests/onboarding',
                  'mybrand.meiro.cc/challenge',
                ].map((domain, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '14px 20px',
                      borderBottom: i < 3 ? '1px solid #2e3030' : 'none',
                      fontFamily: '"TT Hoves Regular", sans-serif',
                      fontSize: '14px',
                      lineHeight: '20px',
                      color: '#ced1d1',
                    }}
                  >
                    {domain}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 4: Protection + Integrations */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '28px', width: '100%' }}>
            {/* Protection against retries card */}
            <div
              style={{
                width: '34%',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '20px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 30px',
              }}
            >
              <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0 }}>
                Protection against retries
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
                <span style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '16px', lineHeight: '24px', color: '#fff' }}>
                  Based on
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <SmallChip label="Fingerprint" />
                  <SmallChip label="User IP" />
                  <SmallChip label="User-Agent" />
                </div>
              </div>
            </div>

            {/* Integrations card */}
            <div
              style={{
                flex: '1 0 0',
                alignSelf: 'stretch',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '25px',
                backgroundColor: CARD_BG,
                borderRadius: CARD_RADIUS,
                padding: '25px 30px 30px',
              }}
            >
              <h4 style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '24px', fontWeight: 400, lineHeight: '140%', color: '#fff', margin: 0 }}>
                Integrations
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <IntegrationChip icon="/images/icon-google-sheets.svg" label="Google Sheets" />
                <IntegrationChip icon="/images/icon-webhook.svg" label="Webhook" />
                <IntegrationChip icon="/images/icon-zapier.svg" label="Zapier" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
