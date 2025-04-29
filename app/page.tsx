"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import Features from "@/components/features"
import StudentResults from "@/components/student-results"
import News from "@/components/news"
import Statistics from "@/components/statistics"
import Enrollment from "@/components/enrollment"
import Footer from "@/components/footer"
import SocialSidebar from "@/components/social-sidebar"
import { AnimatePresence } from "framer-motion"
import LoadingScreen from "@/components/loading-screen"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="relative overflow-x-hidden">
      <AnimatePresence>
        {isLoading ? (
          <LoadingScreen key="loading" />
        ) : (
          <>
            <Header />
            <SocialSidebar />
            <HeroSection />
            <Features />
            <Statistics />
            <StudentResults />
            <News />
            <Enrollment />
            <Footer />
          </>
        )}
      </AnimatePresence>
    </main>
  )
}
