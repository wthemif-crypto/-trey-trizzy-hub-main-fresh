import { Metadata } from 'next'
import { Footer } from '@/components/layout/footer'
import { getSiteSettings } from '@/lib/data-service'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    title: 'Privacy Policy',
    description: `Privacy policy for ${settings.artistName}`,
  }
}

export default function PrivacyPage() {
  return (
    <>
      <div className="pt-24 pb-16 md:pt-32">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-serif text-4xl font-bold italic sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
          
          <div className="mt-12 space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Information We Collect
              </h2>
              <p>
                We collect information you provide directly, such as your email address when signing up for our newsletter or creating an account. We also automatically collect certain information when you visit our site, including your IP address, browser type, and browsing behavior.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                How We Use Your Information
              </h2>
              <p>
                We use your information to provide and improve our services, send you updates about new music and content, process transactions, and communicate with you about your account.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Information Sharing
              </h2>
              <p>
                We do not sell your personal information. We may share your information with service providers who help us operate our website and services, or as required by law.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Your Rights
              </h2>
              <p>
                You have the right to access, correct, or delete your personal information. You can also opt out of marketing communications at any time by clicking the unsubscribe link in our emails.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Contact Us
              </h2>
              <p>
                If you have questions about this privacy policy, please contact us through our website.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
