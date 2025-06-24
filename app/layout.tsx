import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Megaphone } from "lucide-react"

export const metadata = {
  title: {
    default: "ClassMaster - Qoraqalpog'iston Respublikasi Turtkul Tumani | Fanlar va IT Kelajak Kasblari",
    template: "%s | ClassMaster"
  },
  description: "ClassMaster - Qoraqalpog'iston Respublikasi Turtkul tumanidagi ilg'or o'quv markaz. Fanlar va IT kelajak kasblarini o'qituvchi professional ta'lim markazi. Ingliz tili, matematika, fizika, kimyo va dasturlash kurslari.",
  keywords: [
    "ClassMaster",
    "classmaster.uz",
    "Qoraqalpog'iston",
    "Turtkul",
    "o'quv markazi",
    "ta'lim markazi",
    "ingliz tili",
    "IT kurslar",
    "dasturlash",
    "matematika",
    "fizika",
    "kimyo",
    "fanlar",
    "kelajak kasblari",
    "qabulga topshirish",
    "classmasterga ariza",
    "turtkul ta'lim",
    "qoraqalpog'iston ta'lim"
  ],
  authors: [{ name: "ClassMaster" }],
  creator: "ClassMaster",
  publisher: "ClassMaster",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://classmaster.uz'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'uz_UZ',
    url: 'https://classmaster.uz',
    siteName: 'ClassMaster',
    title: 'ClassMaster - Qoraqalpog\'iston Respublikasi Turtkul Tumani | Fanlar va IT Kelajak Kasblari',
    description: 'ClassMaster - Qoraqalpog\'iston Respublikasi Turtkul tumanidagi ilg\'or o\'quv markazi. Fanlar va IT kelajak kasblarini o\'qituvchi professional ta\'lim markazi.',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'ClassMaster - Professional Ta\'lim Markazi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClassMaster - Qoraqalpog\'iston Respublikasi Turtkul Tumani | Fanlar va IT Kelajak Kasblari',
    description: 'ClassMaster - Qoraqalpog\'iston Respublikasi Turtkul tumanidagi ilg\'or o\'quv markazi. Fanlar va IT kelajak kasblarini o\'qituvchi professional ta\'lim markazi.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '6409a9a44e1e06c7',
    yandex: '6409a9a44e1e06c7',
  },
  category: 'education',
  classification: 'Educational Services',
  generator: 'classmaster.uz'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="geo.region" content="UZ-QR" />
        <meta name="geo.placename" content="Turtkul, Qoraqalpog'iston Respublikasi" />
        <meta name="geo.position" content="41.5503;61.0000" />
        <meta name="ICBM" content="41.5503, 61.0000" />
        <meta name="yandex-verification" content="6409a9a44e1e06c7" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "ClassMaster",
              "alternateName": "ClassMaster.uz",
              "url": "https://classmaster.uz",
              "logo": "https://classmaster.netlify.app/front/img/logo_white.png",
              "description": "Qoraqalpog'iston Respublikasi Turtkul tumanidagi ilg'or o'quv markaz. Fanlar va IT kelajak kasblarini o'qituvchi professional ta'lim markazi.",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "UZ",
                "addressRegion": "Qoraqalpog'iston Respublikasi",
                "addressLocality": "Turtkul tumani",
                "streetAddress": "Turtkul tumani"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "availableLanguage": ["Uzbek", "Russian", "English"]
              },
              "sameAs": [
                "https://classmaster.uz"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Ta'lim kurslari",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Course",
                      "name": "Ingliz tili kurslari",
                      "description": "Professional ingliz tili o'qitish"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Course",
                      "name": "IT va dasturlash kurslari",
                      "description": "Kelajak kasblari - dasturlash va IT"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Course",
                      "name": "Fanlar kurslari",
                      "description": "Matematika, fizika, kimyo va boshqa fanlar"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body className="font-poppins">
        <ThemeProvider attribute="class" defaultTheme="light">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
