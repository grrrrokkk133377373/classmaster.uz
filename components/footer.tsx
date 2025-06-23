"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, Instagram, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Facebook, Twitter } from "lucide-react"

export default function Footer() {
  const footerLinks = [
    {
      title: "Foydali havolalar",
      links: [
        { name: "Biz haqimizda", href: "#about" },
        { name: "Kurslar", href: "#courses" },
        { name: "Ustozlar", href: "#teachers" },
        { name: "Natijalar", href: "#results" },
        { name: "Yangiliklar", href: "#news" },
        { name: "Aloqa", href: "#contact" },
        { name: "Kursga yozilish", href: "#enroll" },
      ],
    },
    {
      title: "Aloqa",
      content: [
        { icon: <Phone className="h-5 w-5 text-yellow-500" />, text: "+998(33) 532-55-00" },
        {
          icon: <Mail className="h-5 w-5 text-yellow-500" />,
          text: "Kurslarimizda o'qish uchun anketa to'ldiring biz siz bilan tez orada bog'lanamiz!",
        },
      ],
    },
  ]

  const workingHours = [
    { day: "Du - Sha", hours: "08:00 - 20:00" },
    { day: "Yakshanba", hours: "" },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="mb-4 inline-block">
              <Image src="/logo-white.png" alt="ClassMaster" width={150} height={40} />
            </Link>
            <p className="text-gray-400">
              Biz bilan kelajagingizni quring. Sifatli ta'lim va zamonaviy metodlar.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Havolalar</h3>
            <ul className="space-y-2">
              <li><Link href="#features" className="text-gray-400 hover:text-white">Kurslar</Link></li>
              <li><Link href="#statistics" className="text-gray-400 hover:text-white">Statistika</Link></li>
              <li><Link href="#news" className="text-gray-400 hover:text-white">Yangiliklar</Link></li>
              <li><Link href="/admin" className="text-gray-400 hover:text-white">Admin</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Biz bilan aloqa</h3>
            <p className="text-gray-400">📍 To'rtko'l k. 52, Soliq idorasi yonida</p>
            <p className="text-gray-400">📞 335325500, 958995500</p>
            <p className="text-gray-400">✉️ classmaster@example.com</p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Yangiliklarga obuna bo'ling</h3>
            <div className="flex gap-2">
              <Input type="email" placeholder="Emailingiz" className="bg-gray-800 border-gray-700 text-white" />
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-white">Obuna</Button>
            </div>
            <div className="flex gap-4 mt-4">
              <Link href="#" className="text-gray-400 hover:text-white"><Facebook /></Link>
              <Link href="#" className="text-gray-400 hover:text-white"><Instagram /></Link>
              <Link href="#" className="text-gray-400 hover:text-white"><Twitter /></Link>
            </div>
          </div>
        </div>
        <Separator className="my-8 bg-gray-800" />
        <div className="text-center text-gray-500">
          © {new Date().getFullYear()} ClassMaster. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  )
}
