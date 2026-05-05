/* "AI magic works for everyone" — use cases grid */

import Link from 'next/link'

/* Cross/arrow icon — color via currentColor, rotation/color from parent .group:hover */
const ArrowIcon = () => (
  <svg
    width="14" height="14" viewBox="0 0 14 14" fill="none"
    className="transition-transform duration-200 ease-in-out group-hover:rotate-45 text-white group-hover:text-lime-primary"
  >
    <path
      d="M 0 8.91 L 5.94 2.97 L 5.198 2.228 C 4.607 1.637 4.303 1.637 3.712 2.228 L 2.97 2.97 L 1.485 1.486 L 2.97 0 L 3.712 0.743 C 4.303 1.334 4.607 1.334 5.198 0.743 L 5.94 0.001 L 7.425 1.486 L 8.909 0.001 L 10.394 1.486 L 8.909 2.972 L 10.394 4.456 L 9.651 5.199 C 9.06 5.79 9.06 6.093 9.651 6.684 L 10.394 7.426 L 8.909 8.911 L 7.424 7.425 L 8.167 6.683 C 8.758 6.092 8.758 5.789 8.167 5.198 L 7.424 4.456 L 1.485 10.396 Z"
      fill="currentColor"
      transform="translate(1.803 1.801)"
      className="transition-colors duration-200"
    />
  </svg>
)

/* Gradient bullet icon — radial gradient D5FE52 → FFE0C9 → FED8E7 → DBCBFF */
const BulletIcon = () => (
  <svg width="12" height="24" viewBox="0 0 12 24" fill="none" className="flex-shrink-0 mt-0.5">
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

/* Full card — shown on home page (4 cards, 2×2 grid), with bullet list */
function UseCaseCard({ useCase }: { useCase: UseCase }) {
  return (
    <Link
      href={useCase.href}
      className="group flex flex-col items-start gap-3 w-full p-[25px] pb-[30px] rounded-[30px] bg-m-800 hover:bg-[#1d1e1e] transition-colors duration-200 cursor-pointer"
    >
      {/* Heading row */}
      <div className="flex flex-row items-center justify-between w-full gap-2.5">
        <h4 className="font-tt-demibold text-[24px] leading-[140%] text-white m-0 flex-1">
          {useCase.title}
        </h4>
        <div className="w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0 bg-m-700 group-hover:bg-m-600 transition-colors duration-200">
          <ArrowIcon />
        </div>
      </div>

      {/* Bullet list */}
      <div className="flex flex-wrap items-start gap-2 w-full">
        {useCase.bullets.map((bullet, i) => (
          <div key={i} className="flex flex-row items-start gap-2.5 w-full">
            <BulletIcon />
            <p className="font-tt-regular text-[17px] leading-[145%] text-m-100 m-0 flex-1">
              {bullet}
            </p>
          </div>
        ))}
      </div>
    </Link>
  )
}

/* Compact card — shown on use-case pages (3 cards, 3-column row), title + arrow only */
function UseCaseCardCompact({ useCase }: { useCase: UseCase }) {
  return (
    <Link
      href={useCase.href}
      className="group flex flex-row items-center justify-between gap-2.5 w-full pl-[30px] pr-[25px] py-[25px] rounded-3xl bg-m-800 hover:bg-[#1d1e1e] transition-colors duration-200 cursor-pointer"
    >
      <h4 className="font-tt-demibold text-[24px] leading-[140%] text-white m-0 flex-1">
        {useCase.title}
      </h4>
      <div className="w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0 bg-m-700 group-hover:bg-m-600 transition-colors duration-200">
        <ArrowIcon />
      </div>
    </Link>
  )
}

export default function UseCasesSection({ excludeHref }: { excludeHref?: string } = {}) {
  const filtered = excludeHref ? useCases.filter((uc) => uc.href !== excludeHref) : useCases
  const compact = !!excludeHref

  return (
    <section
      id="use-cases"
      className="px-3 md:px-6 bg-m-900 w-full flex flex-col items-center gap-10 pt-[120px] pb-[120px]"
    >
      <div className="w-[1280px] max-w-full flex flex-col items-start gap-[50px]">
        {/* Heading */}
        <h2 className="font-tt-demibold text-[28px] leading-[140%] text-white m-0 md:text-[40px]">
          AI magic works for everyone
          <br />
          <span className="text-m-300">Just bring us your cases</span>
        </h2>

        {compact ? (
          /* Use-case pages: 3 cards in a row on desktop, stacked on mobile */
          <div className="grid grid-cols-1 gap-5 w-full md:grid-cols-3">
            {filtered.map((uc) => (
              <UseCaseCardCompact key={uc.title} useCase={uc} />
            ))}
          </div>
        ) : (
          /* Home page: 4 cards in 2×2 on desktop, stacked on mobile */
          <div className="grid grid-cols-1 gap-5 w-full md:grid-cols-2 md:auto-rows-min">
            {filtered.map((uc) => (
              <UseCaseCard key={uc.title} useCase={uc} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
