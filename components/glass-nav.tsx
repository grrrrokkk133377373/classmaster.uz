"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X, Home, BookOpen, Sparkles, GraduationCap, Phone } from "lucide-react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function GlassNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Asosiy", icon: Home },
    { href: "#courses", label: "Kurslar", icon: BookOpen },
    { href: "#about", label: "Biz haqimizda", icon: GraduationCap },
    { href: "/contact", label: "Aloqa", icon: Phone },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled
        ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20"
        : "bg-transparent"
        }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Image
              src="/logo.png"
              alt="ClassMaster"
              width={50}
              height={50}
              className="object-contain drop-shadow-sm group-hover:drop-shadow-md transition-all"
            />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-white/50 backdrop-blur-sm p-1.5 rounded-full border border-white/20 shadow-sm">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.href.startsWith('#') && pathname === '/');
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('#')) {
                    e.preventDefault();
                    const element = document.querySelector(link.href);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 relative cursor-pointer ${isActive
                  ? "text-primary bg-white shadow-sm"
                  : "text-gray-600 hover:text-primary hover:bg-white/50"
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white rounded-full shadow-sm -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className="w-4 h-4" />
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Ariza Button */}
        <div className="hidden md:block">
          <Link href="/classmasterga-ariza-topshirish">
            <Button
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-lg shadow-primary/20 rounded-full px-6 transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Ariza Topshirish
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/80 hover:bg-white transition shadow-sm border border-gray-100"
          onClick={() => setOpen(true)}
        >
          <Menu className="w-5 h-5 text-gray-700" />
        </button>

        {/* Mobile Modal */}
        <AnimatePresence>
          {open && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-white/60 backdrop-blur-md"
                onClick={() => setOpen(false)}
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 z-50 w-[280px] bg-white shadow-2xl p-6 flex flex-col gap-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-800">Menu</span>
                  <button
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition"
                    onClick={() => setOpen(false)}
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href || (link.href.startsWith('#') && pathname === '/');
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => {
                          setOpen(false);
                          if (link.href.startsWith('#')) {
                            e.preventDefault();
                            const element = document.querySelector(link.href);
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth' });
                            }
                          }
                        }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all cursor-pointer ${isActive
                          ? "bg-primary/10 text-primary"
                          : "text-gray-600 hover:bg-gray-50"
                          }`}
                      >
                        <Icon className="w-5 h-5" />
                        {link.label}
                      </a>
                    );
                  })}
                </div>

                <div className="mt-auto">
                  <Link
                    href="/classmasterga-ariza-topshirish"
                    onClick={() => setOpen(false)}
                  >
                    <Button className="w-full bg-gradient-to-r from-primary to-accent text-white rounded-xl py-6 shadow-lg shadow-primary/20">
                      Ariza Topshirish
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
