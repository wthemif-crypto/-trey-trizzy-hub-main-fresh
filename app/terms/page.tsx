import { Metadata } from 'next'
import { Footer } from '@/components/layout/footer'
import { getSiteSettings } from '@/lib/data-service'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    title: 'Terms of Service',
    description: `Terms of service for ${settings.artistName}`,
  }
}

export default function TermsPage() {
  return (
    <>
      <div className="pt-24 pb-16 md:pt-32">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-serif text-4xl font-bold italic sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
          
          <div className="mt-12 space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Acceptance of Terms
              </h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Use of Content
              </h2>
              <p>
                All content on this website, including music, videos, images, and text, is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works without explicit permission.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                User Accounts
              </h2>
              <p>
                If you create an account, you are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Purchases
              </h2>
              <p>
                All purchases made through our website are subject to our refund policy. Digital content is non-refundable once accessed. Physical merchandise may be returned within 30 days if unused and in original packaging.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Limitation of Liability
              </h2>
              <p>
                We provide this website and its contents &quot;as is&quot; without warranties of any kind. We are not liable for any damages arising from your use of our website or services.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Changes to Terms
              </h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of our website after changes constitutes acceptance of the new terms.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
