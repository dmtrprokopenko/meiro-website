import Header from '@/components/Header'
import Footer from '@/components/Footer'
import UseCaseHeroSection from '@/components/UseCaseHeroSection'
import StatsBenefitsStrip from '@/components/StatsBenefitsStrip'
import FeaturesScrollSection from '@/components/FeaturesScrollSection'
import UnlimitedBanner from '@/components/UnlimitedBanner'
import FeaturesGridSection from '@/components/FeaturesGridSection'
import UseCasesSection from '@/components/UseCasesSection'

export const metadata = {
  title: 'Meiro for Education — AI-powered interactive content',
  description:
    'Uncover the magic of tests or quizzes to make education more fun and effective for your students.',
}

const STATS = [
  {
    number: '01',
    heading: 'Learning made fun',
    body: 'Quizzes and tests make the learning process more enjoyable and engaging for students',
  },
  {
    number: '02',
    heading: 'Enhanced memorizing',
    body: 'Interactivity enhances brain activity, resulting in better memory retention and recall',
  },
  {
    number: '03',
    heading: 'Immediate feedback',
    body: 'Tests and quizzes provide instant feedback, helping students learn from mistakes in real-time',
  },
]

export default function EducationUseCasePage() {
  return (
    <>
      <Header />

      <UseCaseHeroSection
        eyebrow="Meiro for Education"
        heading={<>Level up your education with<br />AI-powered interactive content</>}
        description="Uncover the magic of tests or quizzes to make education more fun and effective for your students"
        ctaHref="https://app.meiro.cc/login?utm_source=website&utm_term=education_page&utm_content=hero_block"
        image="/images/marketing-hero.webp"
        imageAlt="Meiro app screenshot"
        imageWidth={1590}
        imageHeight={862}
      />

      <StatsBenefitsStrip stats={STATS} />

      <FeaturesScrollSection />

      <UnlimitedBanner />

      <FeaturesGridSection />

      <UseCasesSection excludeHref="/use-cases/education" />

      <Footer />
    </>
  )
}
