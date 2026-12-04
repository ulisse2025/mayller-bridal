import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import "./globals.css"
import { SiteAnalytics } from "@/components/analytics/site-analytics"
import WhatsAppButton from "@/components/WhatsAppButton"
import { SPECIAL_HOURS, STORE_CLOSURES } from "@/lib/booking-types"

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
})

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://mayllerbridal.com"),
  title: {
    default: "MAYLLER — Italian Bridal Boutique in Pennsylvania",
    template: "%s · MAYLLER",
  },
  description:
    "Luxury wedding dresses designed by Mayller and crafted in Italy, with master alterations in our Sinking Spring, Pennsylvania atelier. Custom bridal design. Book your private appointment.",
  applicationName: "MAYLLER",
  appleWebApp: {
    capable: true,
    title: "MAYLLER",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: true,
    address: false,
    email: false,
  },
  openGraph: {
    title: "MAYLLER — Italian Bridal Boutique in Pennsylvania",
    description:
      "Luxury Italian bridal experience in Sinking Spring, PA. Wedding dresses designed by Mayller and crafted in Italy, master alterations and one-on-one fittings — by appointment.",
    url: "https://mayllerbridal.com",
    siteName: "MAYLLER Bridal Italian Style",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mayller Bridal Italian Style — luxury wedding dresses in Pennsylvania",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MAYLLER — Italian Bridal Boutique in Pennsylvania",
    description:
      "Luxury Italian wedding dresses & master alterations in Sinking Spring, PA. By appointment.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#faf8f4",
}

// Holiday closures and early closes, from the same source as the booking
// system (booking-types.ts), so Google and answer engines see the real
// hours. Only dates that are still ahead at build time are listed.
const todayET = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" })
const specialOpeningHoursSpecification = [
  ...STORE_CLOSURES.filter((c) => c.to >= todayET).map((c) => ({
    "@type": "OpeningHoursSpecification",
    name: c.reason,
    validFrom: c.from,
    validThrough: c.to,
    opens: "00:00",
    closes: "00:00",
  })),
  ...SPECIAL_HOURS.filter((h) => h.date >= todayET).map((h) => ({
    "@type": "OpeningHoursSpecification",
    name: h.reason,
    validFrom: h.date,
    validThrough: h.date,
    opens: "10:00",
    closes: `${String(Math.floor(h.closeMin / 60)).padStart(2, "0")}:${String(h.closeMin % 60).padStart(2, "0")}`,
  })),
]

const areaServed = ["Sinking Spring", "Reading", "Wyomissing", "Laureldale", "Berks County"].map(
  (name) => ({ "@type": name === "Berks County" ? "AdministrativeArea" : "City", name: name === "Berks County" ? "Berks County, PA" : `${name}, PA` }),
)

const service = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description },
})

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "@id": "https://mayllerbridal.com/#boutique",
  name: "Mayller Bridal Italian Style",
  alternateName: "MAYLLER",
  description:
    "Luxury Italian bridal boutique in Sinking Spring, Pennsylvania. Wedding dresses designed by Mayller and crafted in Italy, tuxedos, master alterations, custom design and accessories.",
  url: "https://mayllerbridal.com",
  telephone: "+14846386555",
  image: "https://mayllerbridal.com/og-image.jpg",
  priceRange: "$$$",
  foundingDate: "2022-02-07",
  hasMap: "https://maps.google.com/?cid=5380723138298512909",
  areaServed,
  brand: [
    { "@type": "Brand", name: "Michela Ferriero" },
    { "@type": "Brand", name: "Capri Sposa" },
    { "@type": "Brand", name: "Vela" },
    { "@type": "Brand", name: "Mayller" },
  ],
  knowsAbout: [
    "Wedding dresses",
    "Italian bridal gowns",
    "Custom wedding dress design",
    "Bridal alterations",
    "Tuxedo rental",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Bridal and formalwear services",
    itemListElement: [
      service("Wedding dress sales", "Italian wedding dresses by Michela Ferriero, Capri Sposa, Vela and Mayller. Exclusive authorized Pennsylvania retailer."),
      service("Custom wedding dress design", "Mayller gowns designed from scratch by our in-house stylist and seamstress. Allow 4 to 6 months."),
      service("Bridal gown rental", "Rent your wedding dress."),
      service("Tuxedo sale and rental", "Buy or rent tuxedos for the groom and groomsmen, fitted in house."),
      service("Bridal and tuxedo alterations", "Free on gowns and tuxedos purchased here. Wedding dresses bought elsewhere are also altered."),
    ],
  },
  potentialAction: {
    "@type": "ReserveAction",
    target: "https://mayllerbridal.com/#appointment",
    name: "Book an appointment",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "4054 W Penn Ave",
    addressLocality: "Sinking Spring",
    addressRegion: "PA",
    postalCode: "19608",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.3252,
    longitude: -76.0255,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "14:00",
    },
  ],
  specialOpeningHoursSpecification,
  sameAs: [
    "https://www.instagram.com/mayller_bridal_italianstyle/",
    "https://www.facebook.com/p/Mayller-Bridal-Italian-Style-100091294175941/",
    "https://www.tiktok.com/@maylleritalianstyle",
    "https://www.youtube.com/channel/UCrmwEBnV2avhQkGDu_NoAsw",
    "https://twitter.com/mayllerh",
    "https://maps.google.com/?cid=5380723138298512909",
  ],
}

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://mayllerbridal.com/#website",
  url: "https://mayllerbridal.com",
  name: "Mayller Bridal Italian Style",
  alternateName: "MAYLLER",
  inLanguage: "en-US",
  publisher: { "@id": "https://mayllerbridal.com/#boutique" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="antialiased">
        <SiteAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
