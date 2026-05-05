import Header from '@/components/Header'
import Footer from '@/components/Footer'
import UseCaseHeroSection from '@/components/UseCaseHeroSection'
import StatsBenefitsStrip from '@/components/StatsBenefitsStrip'
import FeaturesScrollSection from '@/components/FeaturesScrollSection'
import UnlimitedBanner from '@/components/UnlimitedBanner'
import FeaturesGridSection from '@/components/FeaturesGridSection'
import UseCasesSection from '@/components/UseCasesSection'

export const metadata = {
  title: 'Meiro for HR — AI-powered interactive content',
  description:
    'Power up your company for smarter hiring, riveting trainings, and fostering a thriving workplace.',
}

const STATS = [
  {
    number: '01',
    heading: 'Enhanced candidate assessment',
    body: 'Use tests and quizzes to screen candidates and evaluate their skills and knowledge',
  },
  {
    number: '02',
    heading: 'Improved onboarding process',
    body: 'Interactive tests can help new hires understand the company\'s policies more easily',
  },
  {
    number: '03',
    heading: 'Better performance tracking',
    body: 'Gamified quizzes can deliver more reliable insights on employee\'s productivity and wellness',
  },
]

export default function HRUseCasePage() {
  return (
    <>
      <Header />

      <UseCaseHeroSection
        eyebrow="Meiro for HR"
        heading={<>Build a dream team with<br />AI-powered interactive content</>}
        description="Power up your company for smarter hiring, riveting trainings, and fostering a thriving workplace"
        ctaHref="https://app.meiro.cc/login?utm_source=website&utm_term=hr_page&utm_content=hero_block"
        image="/images/marketing-hero.webp"
        imageAlt="Meiro app screenshot"
        imageWidth={1590}
        imageHeight={862}
      />

      <StatsBenefitsStrip stats={STATS} />

      <FeaturesScrollSection />

      <UnlimitedBanner />

      <FeaturesGridSection />

      <UseCasesSection excludeHref="/use-cases/hr" />

      <Footer />
    </>
  )
}
