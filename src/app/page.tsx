import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import ReviewsSection from '@/components/ReviewsSection'
import FeaturesScrollSection from '@/components/FeaturesScrollSection'
import UnlimitedBanner from '@/components/UnlimitedBanner'
import FeaturesGridSection from '@/components/FeaturesGridSection'
import UseCasesSection from '@/components/UseCasesSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <ReviewsSection />
      <div
        style={{
          height: '1px',
          backgroundColor: '#202222',
          width: '83%',
          margin: '0 auto',
        }}
      />
      <FeaturesScrollSection />
      <UnlimitedBanner />
      <FeaturesGridSection />
      <UseCasesSection />
      <Footer />
    </main>
  )
}
