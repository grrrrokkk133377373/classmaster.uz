"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X, Home, FileText, Trophy } from "lucide-react"
import { useState } from "react"

export default function GlassNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="relative flex items-center justify-between px-4 md:px-10 py-3 bg-white/10 backdrop-blur-xl shadow-2xl rounded-b-2xl border-b border-white/20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Image src="/logo-white.png" alt="ClassMaster" width={44} height={44} className="rounded-xl shadow group-hover:scale-110 transition-transform" />
          <span className="text-xl md:text-2xl font-black bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg group-hover:scale-105 transition-transform">ClassMaster</span>
        </Link>
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-base text-gray-100 hover:bg-yellow-300/20 hover:text-yellow-300 transition-all shadow hover:scale-105">
            <Home className="w-5 h-5" /> Asosiy
          </Link>
          <Link href="/olimpiada" className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-base text-gray-100 hover:bg-blue-300/20 hover:text-blue-300 transition-all shadow hover:scale-105">
            <Trophy className="w-5 h-5" /> Olimpiada
          </Link>
        </div>
        {/* Ariza Button */}
        <Link href="/classmasterga-ariza-topshirish" className="hidden md:inline-flex items-center gap-2 px-6 py-2 rounded-full font-bold text-lg bg-gradient-to-r from-yellow-300 via-pink-300 to-blue-400 text-gray-900 shadow-xl hover:scale-110 hover:from-pink-300 hover:to-yellow-400 transition-all">
          <FileText className="w-5 h-5" /> Ariza
        </Link>
        {/* Mobile Hamburger */}
        <button className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition" onClick={() => setOpen(true)}>
          <Menu className="w-7 h-7 text-yellow-300" />
        </button>
        {/* Mobile Modal */}
        {open && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center" onClick={() => setOpen(false)}>
            <div className="bg-white/90 rounded-2xl shadow-2xl p-8 flex flex-col gap-6 min-w-[220px] relative" onClick={e => e.stopPropagation()}>
              <button className="absolute top-3 right-3" onClick={() => setOpen(false)}><X className="w-7 h-7 text-gray-700" /></button>
              <Link href="/" className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-base text-gray-900 hover:bg-yellow-300/20 hover:text-yellow-400 transition-all shadow hover:scale-105" onClick={() => setOpen(false)}>
                <Home className="w-5 h-5" /> Asosiy
              </Link>
              <Link href="/olimpiada" className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-base text-gray-900 hover:bg-blue-300/20 hover:text-blue-400 transition-all shadow hover:scale-105" onClick={() => setOpen(false)}>
                <Trophy className="w-5 h-5" /> Olimpiada
              </Link>
              <Link href="/classmasterga-ariza-topshirish" className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-base bg-gradient-to-r from-yellow-300 via-pink-300 to-blue-400 text-gray-900 shadow-xl hover:scale-110 hover:from-pink-300 hover:to-yellow-400 transition-all" onClick={() => setOpen(false)}>
                <FileText className="w-5 h-5" /> Ariza
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}