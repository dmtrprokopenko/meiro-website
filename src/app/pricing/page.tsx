import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PricingClient from '@/components/PricingClient'

export const metadata = {
  title: 'Pricing — Meiro',
  description:
    'Simple and affordable pricing. Easily start creating unlimited interactive content. No extra charges. No hidden fees.',
}

export default function PricingPage() {
  return (
    <>
      <Header />
      <PricingClient />
      <Footer />
    </>
  )
}
