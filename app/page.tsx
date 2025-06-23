"use client"

import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center text-center p-4">
      <div className="animate-spin-slow mb-8">
        <Settings className="h-24 w-24 text-yellow-400" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Web sahifa ishlash jarayonida
      </h1>
      <p className="text-lg text-gray-300 mb-8 max-w-xl">
        Saytimiz tez orada to'liq ishga tushadi. Hozirda siz kurslarimizga ro'yxatdan o'tishingiz mumkin.
      </p>
      <Link href="/classmasterga-ariza-topshirish">
        <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-10 py-6 text-lg">
          Kursga Yozilish
        </Button>
      </Link>
    </main>
  )
}
