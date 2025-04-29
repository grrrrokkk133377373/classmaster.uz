"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, ChevronDown, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Import the CanvasHeader component at the top
import CanvasHeader from "./canvas-header"
// Import the Logo component at the top
import Logo from "./logo"

// Update the Header component to include more animations and design elements
export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Top bar */}
      <motion.div
        className="bg-gradient-to-r from-[#1e2a3b] to-[#2a3b4d] text-white py-2 px-4 relative"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <CanvasHeader className="z-0" />
        <div className="container mx-auto flex justify-between items-center relative z-10">
          <div className="flex items-center">
            <Phone className="h-4 w-4 mr-2 text-yellow-500" />
            <span className="text-sm">+998(33) 532-55-00</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm hidden md:inline-block">Pochta: ClassMaster@mail.ru</span>
            <div className="inline-flex gap-3">
              <Link href="https://instagram.com" className="hover:text-yellow-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
                </svg>
              </Link>
              <Link href="https://t.me" className="hover:text-yellow-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8.287 5.906c-.778.324-2.334.994-4.666 2.01-.378.15-.577.298-.595.442-.03.243.275.339.69.47l.175.055c.408.133.958.288 1.243.294.26.006.549-.1.868-.32 2.179-1.471 3.304-2.214 3.374-2.23.05-.012.12-.026.166.016.047.041.042.12.037.141-.03.129-1.227 1.241-1.846 1.817-.193.18-.33.307-.358.336a8.154 8.154 0 0 1-.188.186c-.38.366-.664.64.015 1.088.327.216.589.393.85.571.284.194.568.387.936.629.093.06.183.125.27.187.331.236.63.448.997.414.214-.02.435-.22.547-.82.265-1.417.786-4.486.906-5.751a1.426 1.426 0 0 0-.013-.315.337.337 0 0 0-.114-.217.526.526 0 0 0-.31-.093c-.3.005-.763.166-2.984 1.09z" />
                </svg>
              </Link>
              <Link href="https://youtube.com" className="hover:text-yellow-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.788 99.788 0 0 1 7.858 2h.193zM6.4 5.209v4.818l4.157-2.408L6.4 5.209z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main navigation */}
      <motion.div
        className={cn(
          "py-3 px-4 transition-all duration-300",
          scrolled ? "bg-white shadow-lg" : "bg-white bg-opacity-95 backdrop-blur-sm border-b border-gray-100",
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="container mx-auto flex justify-between items-center">
          {/* Replace the Image component with our Logo component */}
          <Link href="/" className="flex items-center">
            <Logo />
          </Link>

          <motion.nav
            className="hidden lg:flex space-x-1 text-[#1e2a3b] font-medium"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5, staggerChildren: 0.1 }}
          >
            <NavLink href="#about">
              BIZ HAQIMIZDA <ChevronDown className="h-4 w-4 ml-1" />
            </NavLink>
            <NavLink href="#courses">
              KURSLAR <ChevronDown className="h-4 w-4 ml-1" />
            </NavLink>
            <NavLink href="#team">JAMOA</NavLink>
            <NavLink href="#advantages">AFZALLIKLAR</NavLink>
            <NavLink href="#vacancies">VAKANSIYA</NavLink>
            <NavLink href="#contact">ALOQA</NavLink>
            <NavLink href="#cabinet" className="text-yellow-500 font-bold">
              KABINET
            </NavLink>
          </motion.nav>

          <div className="flex items-center space-x-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden md:block">
              <Button
                variant="outline"
                className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white font-semibold rounded-md shadow-md hover:shadow-yellow-500/20"
              >
                Kursga Yozilish
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden md:block">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-md shadow-md hover:shadow-yellow-500/40">
                Pay Online
              </Button>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-gray-600 hover:text-yellow-500 transition-colors lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="lg:hidden bg-white shadow-lg absolute w-full z-20"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto py-4 px-4">
              <div className="flex flex-col space-y-3">
                <Link href="#about" className="py-2 px-4 hover:bg-gray-100 rounded-md">
                  BIZ HAQIMIZDA
                </Link>
                <Link href="#courses" className="py-2 px-4 hover:bg-gray-100 rounded-md">
                  KURSLAR
                </Link>
                <Link href="#team" className="py-2 px-4 hover:bg-gray-100 rounded-md">
                  JAMOA
                </Link>
                <Link href="#advantages" className="py-2 px-4 hover:bg-gray-100 rounded-md">
                  AFZALLIKLAR
                </Link>
                <Link href="#vacancies" className="py-2 px-4 hover:bg-gray-100 rounded-md">
                  VAKANSIYA
                </Link>
                <Link href="#contact" className="py-2 px-4 hover:bg-gray-100 rounded-md">
                  ALOQA
                </Link>
                <Link href="#cabinet" className="py-2 px-4 bg-yellow-50 text-yellow-500 rounded-md">
                  KABINET
                </Link>

                <div className="flex flex-col space-y-2 pt-2">
                  <Button
                    variant="outline"
                    className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white"
                  >
                    Kursga Yozilish
                  </Button>
                  <Button className="bg-yellow-500 hover:bg-yellow-600 text-white">Pay Online</Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function NavLink({ href, children, className = "" }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative group">
      <Link
        href={href}
        className={cn(
          "flex items-center px-3 py-2 hover:text-yellow-500 transition-colors font-semibold text-sm",
          className,
        )}
      >
        {children}
      </Link>
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
    </motion.div>
  )
}
