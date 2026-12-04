// Frequently asked questions — single source for the /faq page and its
// FAQPage structured data (AEO: answer engines quote these directly).
// Every answer must stay TRUE: only facts confirmed by the business
// (Google Business Profile description, booking rules in booking-types.ts).
// Never add prices, deposits or rental durations here without Stefano's OK.

export interface FaqItem {
  q: string
  a: string
}

export const FAQ: FaqItem[] = [
  {
    q: 'Where is Mayller Bridal Italian Style located?',
    a: 'Our boutique is at 4054 W Penn Ave, Sinking Spring, PA 19608, in Berks County. Brides visit us from Reading, Wyomissing, Laureldale and across Berks County and the surrounding area.',
  },
  {
    q: 'What are your opening hours?',
    a: 'Monday to Friday 10:00 AM to 6:00 PM, Saturday 10:00 AM to 2:00 PM (last Saturday appointment starts at 2:00 PM), closed on Sunday. All times are Eastern Time. On Christmas Eve (December 24, 2026) we are open 10:00 AM to 1:00 PM only; we are closed on Christmas Day and New Year\'s Day.',
  },
  {
    q: 'Do I need an appointment?',
    a: 'Yes. Visits are by appointment, so every bride has our full attention. You can book online on our website, call (484) 638-6555 (answered 24/7, also after hours by Sofia, our virtual concierge) or message us on WhatsApp.',
  },
  {
    q: 'How long is a wedding dress appointment?',
    a: 'A Wedding Dress Consultation lasts 90 minutes. A Tuxedo Fitting lasts 60 minutes and an Alteration appointment lasts 30 minutes.',
  },
  {
    q: 'Which wedding dress designers do you carry?',
    a: 'We are the exclusive authorized Pennsylvania retailer of Michela Ferriero, Capri Sposa and Vela, three Italian bridal labels. We also design our own Mayller gowns.',
  },
  {
    q: 'Can I have a custom wedding dress made?',
    a: 'Yes. Our in-house stylist and seamstress design custom Mayller wedding dresses from scratch. Allow 4 to 6 months for a custom gown.',
  },
  {
    q: 'Do you rent wedding dresses?',
    a: 'Yes, we offer bridal gown rental. Our team will go over the rental options and availability with you during your appointment.',
  },
  {
    q: 'Do you sell or rent tuxedos?',
    a: 'Yes. Grooms and groomsmen can buy or rent their tuxedo with us, with fittings in house, so the whole wedding party is dressed in one place.',
  },
  {
    q: 'Are alterations included?',
    a: 'Alterations are free on every gown and tuxedo purchased at Mayller Bridal Italian Style.',
  },
  {
    q: 'Do you alter wedding dresses bought somewhere else?',
    a: 'Yes, we gladly alter wedding dresses bought elsewhere: hemming, bustles, resizing and restyling, plus tuxedo and suit tailoring and custom embroidery, all done in our in-house atelier.',
  },
  {
    q: 'Can I book an alteration on Saturday?',
    a: 'Alteration appointments are available Monday to Friday. On Saturdays we only offer wedding dress consultations and tuxedo fittings.',
  },
]
