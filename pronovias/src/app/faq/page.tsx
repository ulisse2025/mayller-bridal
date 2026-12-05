import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader, MobileActionBar } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { FAQ } from '@/lib/faq-content'

export const metadata: Metadata = {
  title: 'Bridal FAQ — Appointments, Designers, Rentals & Alterations',
  description:
    'Answers about Mayller Bridal Italian Style in Sinking Spring, PA: hours, appointments, Italian designers (Michela Ferriero, Capri Sposa, Vela), custom gowns, dress and tuxedo rental, free alterations.',
  alternates: { canonical: 'https://mayllerbridal.com/faq' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://mayllerbridal.com/faq#faq',
  about: { '@id': 'https://mayllerbridal.com/#boutique' },
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-ivory pt-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <section className="mx-auto max-w-4xl px-6 pb-24 pt-16 lg:px-12 lg:pt-24">
          <p className="eyebrow">Questions &amp; Answers</p>
          <h1 className="font-display mt-4 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-tight text-nero">
            Frequently Asked Questions
          </h1>
          <p className="mt-6 text-lg font-light leading-relaxed text-taupe">
            Everything brides and grooms ask us most about Mayller Bridal Italian Style, the Italian
            bridal boutique in Sinking Spring, Pennsylvania.
          </p>

          <div className="mt-14 divide-y divide-line border-y border-line">
            {FAQ.map((item) => (
              <section key={item.q} className="py-8">
                <h2 className="font-display text-2xl font-medium text-nero">{item.q}</h2>
                <p className="mt-3 text-base font-light leading-relaxed text-taupe">{item.a}</p>
              </section>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            <Link
              href="/#appointment"
              className="bg-nero px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-champagne-dark"
            >
              Book Appointment
            </Link>
            <Link
              href="/contact"
              className="border border-champagne px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-nero transition-colors hover:bg-champagne/10"
            >
              Contact &amp; Directions
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  )
}
