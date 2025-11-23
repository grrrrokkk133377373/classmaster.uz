import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import GlassNav from "@/components/glass-nav"
import CanvasBackground from "@/components/canvas-background"

import TelegramFloat from "@/components/telegram-float"

export const metadata = {
  title: {
    default: "ClassMaster - Zamonaviy Ta'lim Markazi",
    template: "%s | ClassMaster"
  },
  description: "ClassMaster - To'rtko'l tumanidagi eng zamonaviy o'quv markazi. Ingliz tili, IT va fanlar bo'yicha professional kurslar.",
  keywords: ["ClassMaster", "o'quv markazi", "To'rtko'l", "ingliz tili", "IT kurslar", "dasturlash"],
  authors: [{ name: "ClassMaster" }],
  creator: "ClassMaster",
  publisher: "ClassMaster",
  metadataBase: new URL('https://classmaster.uz'),
  openGraph: {
    type: 'website',
    locale: 'uz_UZ',
    url: 'https://classmaster.uz',
    siteName: 'ClassMaster',
    title: "ClassMaster - Zamonaviy Ta'lim Markazi",
    description: "ClassMaster - To'rtko'l tumanidagi eng zamonaviy o'quv markazi.",
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'ClassMaster',
      },
    ],
  },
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
      </head>
      <body className="font-poppins bg-background text-foreground antialiased overflow-x-hidden selection:bg-primary/20 selection:text-primary">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <div className="fixed inset-0 -z-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background opacity-60"></div>
          <div className="fixed inset-0 -z-30 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background opacity-60"></div>
          <CanvasBackground />
          <GlassNav />
          <TelegramFloat />
          <main className="relative min-h-screen flex flex-col">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
