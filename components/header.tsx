"use client"

import { Button } from "@/components/ui/button"
import { useMotionValueEvent, useScroll } from "framer-motion"
import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50)
  })

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center">
            <img 
              src={scrolled ? "/logo.png" : "/logo-white.png"} 
              alt="ClassMaster Logo" 
              className="transition-all h-12 w-auto"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className={cn("font-medium transition-colors", scrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-gray-200")}>
              Kurslar
            </Link>
            <Link href="#statistics" className={cn("font-medium transition-colors", scrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-gray-200")}>
              Statistika
            </Link>
            <Link href="#news" className={cn("font-medium transition-colors", scrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-gray-200")}>
              Yangiliklar
            </Link>
          </nav>
          <Link href="/classmasterga-ariza-topshirish">
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-white rounded-full px-6">
              Kursga Yozilish
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
