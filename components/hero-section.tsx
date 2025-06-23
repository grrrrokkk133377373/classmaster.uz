"use client"

import { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ChevronRight, ChevronLeft, ArrowRight } from "lucide-react"
import CanvasCarousel from "@/components/canvas-carousel"
import Link from "next/link"

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const intervalRef = useRef(null)

  const slides = [
    {
      title: "CLASSMASTER",
      subtitle: "INGLIZ TILI BIZ BILAN OSON!",
      description:
        "Zamonaviy o'qitish uslublari va professional o'qituvchilar bilan ingliz tilini tez va samarali o'rganing.",
      phone: "+998(33) 532-55-00",
      buttonText: "Batafsil",
      image: "/hero-student.png",
    },
    {
      title: "CLASSMASTER",
      subtitle: "PROFESSIONAL TA'LIM MARKAZI",
      description: "Bizning markazimizda siz IELTS, CEFR va boshqa xalqaro imtihonlarga tayyorlanishingiz mumkin.",
      phone: "+998(33) 532-55-00",
      buttonText: "Batafsil",
      image: "/hero-classroom.png",
    },
    {
      title: "IELTS / PRE-IELTS",
      subtitle: "3-15 YILLIK TAJRIBAGA EGA O'QITUVCHILAR",
      description: "Tajribali o'qituvchilarimiz bilan IELTS imtihoniga tayyorlaning va yuqori ball to'plang.",
      phone: "+998(33) 532-55-00",
      buttonText: "Batafsil",
      image: "/hero-certificate.png",
    },
  ]

  const startAutoplay = () => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
  }

  const stopAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  useEffect(() => {
    startAutoplay()
    return () => stopAutoplay()
  }, [slides.length])

  const goToSlide = (index) => {
    stopAutoplay()
    setCurrentSlide(index)
    startAutoplay()
  }

  const goToPrevSlide = () => {
    stopAutoplay()
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
    startAutoplay()
  }

  const goToNextSlide = () => {
    stopAutoplay()
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    startAutoplay()
  }

  return (
    <section className="relative bg-gray-900 text-white h-screen flex items-center justify-center">
      <CanvasCarousel currentSlide={1} />
      <div className="relative z-10 text-center container mx-auto px-4">
        <h1 className="text-sm md:text-base font-bold tracking-widest text-yellow-400 uppercase">
          Professional Ta'lim Markazi
        </h1>
        <p className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight">
          CLASSMASTER
        </p>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
          Bizning markazimizda siz IELTS, CEFR va boshqa xalqaro imtihonlarga tayyorlanishingiz mumkin.
        </p>
        <div className="mt-4">
            <p className="text-lg text-gray-200">
                Tel: +998(33) 532-55-00
            </p>
        </div>
      </div>
    </section>
  )
}
