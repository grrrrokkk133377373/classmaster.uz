import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Megaphone } from "lucide-react"

export const metadata = {
  title: "ClassMaster - Ingliz tili biz bilan oson!",
  description: "ClassMaster - Professional ta'lim markazi",
    generator: 'v0.dev'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-poppins">
        <ThemeProvider attribute="class" defaultTheme="light">
          <Alert className="bg-yellow-400 border-none rounded-none text-center text-black">
            <Megaphone className="h-4 w-4" />
            <AlertTitle>Test Rejimi!</AlertTitle>
            <AlertDescription>
              Bu sayt hozirda test rejimida ishlamoqda va ma'lumotlar to'liq emas.
            </AlertDescription>
          </Alert>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
