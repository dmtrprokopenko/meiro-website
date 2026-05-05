import Header from '@/components/Header'
import Footer from '@/components/Footer'
import UseCaseHeroSection from '@/components/UseCaseHeroSection'
import StatsBenefitsStrip from '@/components/StatsBenefitsStrip'
import FeaturesScrollSection from '@/components/FeaturesScrollSection'
import UnlimitedBanner from '@/components/UnlimitedBanner'
import FeaturesGridSection from '@/components/FeaturesGridSection'
import UseCasesSection from '@/components/UseCasesSection'

export const metadata = {
  title: 'Meiro for Content Creators — AI-powered interactive content',
  description:
    'Break new interactive ground to grow your audience, increase engagement and viewership, and promote your personal brand.',
}

const STATS = [
  {
    number: '01',
    heading: 'Grow subscriber base',
    body: 'Quizzes and tests effectively attract followers, enticing them to subscribe for new content',
  },
  {
    number: '02',
    heading: 'Create shareable content',
    body: 'Interactive activities are easily spread, amplifying your visibility on social media',
  },
  {
    number: '03',
    heading: 'Know your audience',
    body: 'Use quizzes and tests as a feedback mechanism to gauge audience preferences',
  },
]

export default function CreatorsUseCasePage() {
  return (
    <>
      <Header />

      <UseCaseHeroSection
        eyebrow="Meiro for Content creators"
        heading={<>Gain and engage followers with<br />AI-powered interactive content</>}
        description="Break new interactive ground to grow your audience, increase engagement and viewership, and promote your personal brand"
        ctaHref="https://app.meiro.cc/login?utm_source=website&utm_term=creators_page&utm_content=hero_block"
        image="/images/marketing-hero.webp"
        imageAlt="Meiro app screenshot"
        imageWidth={1590}
        imageHeight={862}
      />

      <StatsBenefitsStrip stats={STATS} />

      <FeaturesScrollSection />

      <UnlimitedBanner />

      <FeaturesGridSection />

      <UseCasesSection excludeHref="/use-cases/creators" />

      <Footer />
    </>
  )
}
