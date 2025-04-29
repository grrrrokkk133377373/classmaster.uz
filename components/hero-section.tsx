"use client"

import { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ChevronRight, ChevronLeft, ArrowRight } from "lucide-react"
import CanvasCarousel from "./canvas-carousel"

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
    <section className="relative pt-24 min-h-screen flex items-center overflow-hidden">
      {/* Canvas Background */}
      <div className="absolute inset-0 z-0">
        <CanvasCarousel currentSlide={currentSlide} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${currentSlide}`}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="text-white"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <h2 className="text-xl md:text-2xl font-semibold mb-2 text-yellow-300 font-montserrat tracking-wider">
                  {slides[currentSlide].subtitle}
                </h2>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 font-montserrat drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                  {slides[currentSlide].title}
                </h1>
                <div className="w-20 h-1 bg-yellow-500 mb-6 rounded-full shadow-lg shadow-yellow-500/50"></div>
                <p className="text-lg md:text-xl mb-6 max-w-xl text-gray-100">{slides[currentSlide].description}</p>
                <p className="text-xl mb-8 flex items-center">
                  <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full inline-flex items-center">
                    <span className="text-yellow-300 mr-2">Tel:</span> {slides[currentSlide].phone}
                  </span>
                </p>
                <div className="flex space-x-4">
                  <Button
                    className="bg-white text-[#1e2a3b] hover:bg-yellow-500 hover:text-white px-8 py-6 text-lg font-semibold rounded-md shadow-lg hover:shadow-yellow-500/30 transition-all duration-300"
                    onClick={() => (window.location.href = "#about")}
                  >
                    {slides[currentSlide].buttonText}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-[#1e2a3b] px-8 py-6 text-lg font-semibold rounded-md backdrop-blur-sm transition-all duration-300"
                    onClick={() => (window.location.href = "#courses")}
                  >
                    Kurslar
                  </Button>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              key={`image-${currentSlide}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:flex justify-center items-center"
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-white/20 backdrop-blur-sm animate-pulse-slow"></div>
                <div className="relative z-10 overflow-hidden rounded-2xl shadow-2xl border-4 border-white/30">
                  <Image
                    src={slides[currentSlide].image || "/placeholder.svg"}
                    alt={slides[currentSlide].title}
                    width={500}
                    height={500}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg z-20 animate-bounce">
                  <span className="font-bold text-white text-lg">NEW!</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-10 left-0 right-0 z-10 flex justify-center">
        <div className="flex items-center space-x-6 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
          <button
            onClick={goToPrevSlide}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-yellow-500 w-8 shadow-md shadow-yellow-500/50"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNextSlide}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
