import { Metadata } from 'next'
import { FanAccessGate } from '@/components/fan-access/fan-access-gate'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Fan Access',
  description: 'Exclusive member area for Trey Trizzy fans. Get early access, exclusive content, and more.',
}

export default function FanAccessPage() {
  // TODO: Check auth status and show appropriate content
  // const user = await getUser()
  
  return (
    <>
      <FanAccessGate />
      <Footer />
    </>
  )
}
