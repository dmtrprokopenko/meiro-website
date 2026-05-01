/* "AI magic works for everyone" — use cases 2x2 grid */

import Link from 'next/link'

/* Arrow icon from Framer inline SVG — white cross/arrow shape */
const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M 0 8.91 L 5.94 2.97 L 5.198 2.228 C 4.607 1.637 4.303 1.637 3.712 2.228 L 2.97 2.97 L 1.485 1.486 L 2.97 0 L 3.712 0.743 C 4.303 1.334 4.607 1.334 5.198 0.743 L 5.94 0.001 L 7.425 1.486 L 8.909 0.001 L 10.394 1.486 L 8.909 2.972 L 10.394 4.456 L 9.651 5.199 C 9.06 5.79 9.06 6.093 9.651 6.684 L 10.394 7.426 L 8.909 8.911 L 7.424 7.425 L 8.167 6.683 C 8.758 6.092 8.758 5.789 8.167 5.198 L 7.424 4.456 L 1.485 10.396 Z"
      fill="rgb(255,255,255)"
      transform="translate(1.803 1.801)"
    />
  </svg>
)

/* Gradient bullet icon — radial gradient D5FE52 → FFE0C9 → FED8E7 → DBCBFF */
const BulletIcon = () => (
  <svg width="12" height="24" viewBox="0 0 12 24" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
    <defs>
      <radialGradient id="bullet-g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(4 9 -9 4 4.5 7)">
        <stop offset="1.5%" stopColor="#D5FE52"/>
        <stop offset="30.2%" stopColor="#FFE0C9"/>
        <stop offset="57.2%" stopColor="#FED8E7"/>
        <stop offset="100%" stopColor="#DBCBFF"/>
      </radialGradient>
    </defs>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.636 6H5.364v1.493a3.87 3.87 0 0 1-3.87 3.871H0v1.272h1.493a3.871 3.871 0 0 1 3.871 3.87V18h1.272v-1.493a3.871 3.871 0 0 1 3.87-3.871H12v-1.272h-1.493a3.87 3.87 0 0 1-3.871-3.87V6Z"
      fill="url(#bullet-g)"
    />
  </svg>
)

interface UseCase {
  title: string
  href: string
  bullets: string[]
}

const useCases: UseCase[] = [
  {
    title: 'Marketing',
    href: '/use-cases/marketing',
    bullets: [
      'Gather more leads with better quality',
      'Improve conversion',
      'Increase brand awareness and outreach',
      'Collect new details about your customers',
    ],
  },
  {
    title: 'Human Resources',
    href: '/use-cases/hr',
    bullets: [
      'Assess candidates',
      'Launch onboarding and training for employees',
      'Check staff performance, progress, and compliance awareness',
    ],
  },
  {
    title: 'Education',
    href: '/use-cases/education',
    bullets: [
      'Reinforce learning material with interactive approach',
      'Give instant feedback to the students',
      'Let them learn at their own pace',
    ],
  },
  {
    title: 'Content Creators',
    href: '/use-cases/creators',
    bullets: [
      'Increase traffic and engagement',
      'Get insights on your subscribers',
      'Feed into new sponsored activations',
    ],
  },
]

function UseCaseCard({ useCase }: { useCase: UseCase }) {
  return (
    <Link
      href={useCase.href}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '12px',
        backgroundColor: '#171818',
        borderRadius: '30px',
        padding: '25px 30px 30px',
        textDecoration: 'none',
        cursor: 'pointer',
        width: '100%',
      }}
    >
      {/* Heading row */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          gap: '10px',
        }}
      >
        <h4
          style={{
            fontFamily: '"TT Hoves DemiBold", sans-serif',
            fontSize: '24px',
            fontWeight: 400,
            lineHeight: '140%',
            color: '#fff',
            margin: 0,
            flex: '1 0 0',
          }}
        >
          {useCase.title}
        </h4>
        {/* Arrow button */}
        <div
          style={{
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#202222',
            borderRadius: '12px',
            flexShrink: 0,
          }}
        >
          <ArrowIcon />
        </div>
      </div>

      {/* Bullet list */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          gap: '8px',
          width: '100%',
        }}
      >
        {useCase.bullets.map((bullet, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-start',
              gap: '10px',
              width: '100%',
            }}
          >
            <BulletIcon />
            <p
              style={{
                fontFamily: '"TT Hoves Regular", sans-serif',
                fontSize: '17px',
                fontWeight: 400,
                lineHeight: '145%',
                color: '#ced1d1',
                margin: 0,
                flex: '1 0 0',
              }}
            >
              {bullet}
            </p>
          </div>
        ))}
      </div>
    </Link>
  )
}

export default function UseCasesSection() {
  return (
    <section
      id="use-cases"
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
          AI magic works for everyone
          <br />
          <span style={{ color: '#787878' }}>Just bring us your cases</span>
        </h2>

        {/* 2x2 grid */}
        <div
          className="hidden md:grid"
          style={{
            gridTemplateColumns: 'repeat(2, minmax(50px, 1fr))',
            gridTemplateRows: 'repeat(2, min-content)',
            gap: '40px',
            width: '100%',
          }}
        >
          {useCases.map((uc) => (
            <UseCaseCard key={uc.title} useCase={uc} />
          ))}
        </div>

        {/* Mobile: stacked */}
        <div
          className="flex md:hidden"
          style={{
            flexDirection: 'column',
            gap: '20px',
            width: '100%',
          }}
        >
          {useCases.map((uc) => (
            <UseCaseCard key={uc.title} useCase={uc} />
          ))}
        </div>
      </div>
    </section>
  )
}
