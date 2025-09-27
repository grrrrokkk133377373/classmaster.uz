import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Megaphone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Home, FileText, Trophy } from "lucide-react"
import { useState } from "react"
import GlassNav from "@/components/glass-nav"
// import { motion } from "framer-motion"

export const metadata = {
  title: {
    default: "ClassMaster - Qoraqalpog'iston Respublikasi To'rtko'l Tumani | Fanlar, IT va Olimpiada Tayyorlov Markazi",
    template: "%s | ClassMaster"
  },
  description: "ClassMaster - Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi ilg'or o'quv markaz. Fanlar, IT kelajak kasblari va olimpiada tayyorlov markazi. Ingliz tili, matematika, fizika, kimyo va dasturlash kurslari. Olimpiada.classmaster.uz domainida olimpiada tayyorlov dasturlari.",
  keywords: [
    "ClassMaster",
    "classmaster.uz",
    "olimpiada.classmaster.uz",
    "Qoraqalpog'iston",
    "To'rtko'l",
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
    "To'rtko'l ta'lim",
    "qoraqalpog'iston ta'lim",
    "olimpiada",
    "olimpiada tayyorlov",
    "respublika olimpiadalari",
    "xalqaro olimpiadalari",
    "matematika olimpiadasi",
    "fizika olimpiadasi",
    "kimyo olimpiadasi",
    "informatika olimpiadasi",
    "olimpiada markazi",
    "olimpiada dasturi",
    "olimpiada natijalari",
    "olimpiada g'oliblari",
    "olimpiada sertifikatlari",
    "olimpiada mukofotlari"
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
    title: "ClassMaster - Qoraqalpog\'iston Respublikasi To'rtko'l Tumani | Fanlar, IT va Olimpiada Tayyorlov Markazi",
    description: "ClassMaster - Qoraqalpog\'iston Respublikasi To'rtko'l tumanidagi ilg\'or o\'quv markazi. Fanlar, IT kelajak kasblari va olimpiada tayyorlov markazi. Olimpiada.classmaster.uz domainida olimpiada tayyorlov dasturlari.",
    images: [
      {
        url: 'https://classmaster.netlify.app/front/img/logo_white.png',
        width: 1200,
        height: 630,
        alt: 'ClassMaster - Professional Ta\'lim va Olimpiada Markazi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "ClassMaster - Qoraqalpog\'iston Respublikasi To'rtko'l Tumani | Fanlar, IT va Olimpiada Tayyorlov Markazi",
    description: "ClassMaster - Qoraqalpog\'iston Respublikasi To'rtko'l tumanidagi ilg\'or o\'quv markazi. Fanlar, IT kelajak kasblari va olimpiada tayyorlov markazi. Olimpiada.classmaster.uz domainida olimpiada tayyorlov dasturlari.",
    images: ['https://classmaster.netlify.app/front/img/logo_white.png'],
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
        <link rel="icon" href="https://classmaster.netlify.app/front/img/logo_white.png" />
        <link rel="apple-touch-icon" href="https://classmaster.netlify.app/front/img/logo_white.png" />
        <meta name="geo.region" content="UZ-QR" />
        <meta name="geo.placename" content="To'rtko'l, Qoraqalpog'iston Respublikasi" />
        <meta name="geo.position" content="41.5503;61.0000" />
        <meta name="ICBM" content="41.5503, 61.0000" />
        <meta name="yandex-verification" content="6409a9a44e1e06c7" />
        <meta name="google-site-verification" content="6409a9a44e1e06c7" />
        <meta name="msvalidate.01" content="6409a9a44e1e06c7" />
        <meta name="alexaVerifyID" content="6409a9a44e1e06c7" />
        <meta name="p:domain_verify" content="6409a9a44e1e06c7" />
        <meta name="norton-safeweb-site-verification" content="6409a9a44e1e06c7" />
        <meta name="google-adsense-account" content="ca-pub-6409a9a44e1e06c7" />
        <meta name="google-ad-client" content="ca-pub-6409a9a44e1e06c7" />
        <meta name="google-analytics" content="6409a9a44e1e06c7" />
        <meta name="google-site-verification" content="6409a9a44e1e06c7" />
        <meta name="msvalidate.01" content="6409a9a44e1e06c7" />
        <meta name="alexaVerifyID" content="6409a9a44e1e06c7" />
        <meta name="p:domain_verify" content="6409a9a44e1e06c7" />
        <meta name="norton-safeweb-site-verification" content="6409a9a44e1e06c7" />
        <meta name="google-adsense-account" content="ca-pub-6409a9a44e1e06c7" />
        <meta name="google-ad-client" content="ca-pub-6409a9a44e1e06c7" />
        <meta name="google-analytics" content="6409a9a44e1e06c7" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "ClassMaster",
              "alternateName": ["ClassMaster.uz", "Olimpiada.classmaster.uz"],
              "url": "https://classmaster.uz",
              "logo": "https://classmaster.uzhttps://classmaster.netlify.app/front/img/logo_white.png",
              "description": "Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi ilg'or o'quv markaz. Fanlar, IT kelajak kasblari va olimpiada tayyorlov markazi.",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "UZ",
                "addressRegion": "Qoraqalpog'iston Respublikasi",
                "addressLocality": "To'rtko'l tumani",
                "streetAddress": "To'rtko'l tumani"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "availableLanguage": ["Uzbek", "Russian", "English"]
              },
              "sameAs": [
                "https://classmaster.uz",
                "https://olimpiada.classmaster.uz"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Ta'lim kurslari va Olimpiada Dasturlari",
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
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Course",
                      "name": "Olimpiada tayyorlov dasturi",
                      "description": "Respublika va xalqaro olimpiadalarga professional tayyorlov"
                    }
                  }
                ]
              },
              "additionalProperty": [
                {
                  "@type": "PropertyValue",
                  "name": "Olimpiada Markazi",
                  "value": "https://olimpiada.classmaster.uz"
                },
                {
                  "@type": "PropertyValue", 
                  "name": "Olimpiada Dasturlari",
                  "value": "Matematika, Fizika, Kimyo, Informatika, Ingliz tili"
                }
              ]
            })
          }}
        />
      </head>
      <body className="font-poppins bg-[#181a2a]">
        <ThemeProvider attribute="class" defaultTheme="light">
          <GlassNav />
          <main>
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
