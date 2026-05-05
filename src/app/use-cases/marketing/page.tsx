import Header from '@/components/Header'
import Footer from '@/components/Footer'
import UseCaseHeroSection from '@/components/UseCaseHeroSection'
import StatsBenefitsStrip from '@/components/StatsBenefitsStrip'
import FeaturesScrollSection from '@/components/FeaturesScrollSection'
import UnlimitedBanner from '@/components/UnlimitedBanner'
import FeaturesGridSection from '@/components/FeaturesGridSection'
import UseCasesSection from '@/components/UseCasesSection'

export const metadata = {
  title: 'Meiro for Marketing — AI-powered interactive content',
  description:
    'Gather leads with AI-powered interactive content. Discover new ways to connect with your audience, increase engagement, drive traffic, and generate leads.',
}

const STATS = [
  {
    number: '01',
    heading: 'More leads at lower costs',
    body: 'Interactive forms bring you 5× more users than static content for the same price',
  },
  {
    number: '02',
    heading: 'Share of Buzz',
    body: 'Test or quiz viral effect effortlessly increases brand awareness and outreach',
  },
  {
    number: '03',
    heading: 'Get richer data',
    body: 'Interactive content improves the user data collection by 60%',
  },
]

export default function MarketingUseCasePage() {
  return (
    <>
      <Header />

      <UseCaseHeroSection
        eyebrow="Meiro for Marketing"
        heading={<>Gather leads with<br />AI-powered interactive content</>}
        description="Discover new ways to connect with your audience, increase engagement, drive traffic to your website, and generate leads"
        ctaHref="https://app.meiro.cc/login?utm_source=website&utm_content=marketing_usecase"
        image="/images/marketing-hero.webp"
        imageAlt="Meiro app screenshot"
        imageWidth={1590}
        imageHeight={862}
      />

      <StatsBenefitsStrip stats={STATS} />

      <FeaturesScrollSection />

      <UnlimitedBanner />

      <FeaturesGridSection />

      <UseCasesSection excludeHref="/use-cases/marketing" />

      <Footer />
    </>
  )
}
