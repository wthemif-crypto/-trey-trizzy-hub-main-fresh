import { Metadata } from 'next'
import { MerchComingSoon } from '@/components/merch/merch-coming-soon'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Merch',
  description: 'Official Trey Trizzy merchandise. Premium apparel and accessories.',
}

export default function MerchPage() {
  // TODO: When products are available, show ProductGrid
  // const products = await getProducts()
  
  return (
    <>
      <MerchComingSoon />
      <Footer />
    </>
  )
}
