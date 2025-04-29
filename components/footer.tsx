"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, Instagram, Youtube } from "lucide-react"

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
    { day: "Yakshanba", hours: "MASTERKLASLAR" },
  ]

  return (
    <footer className="bg-[#1e2a3b] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Logo and Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="inline-block mb-6">
              <Image src="/logo.png" alt="ClassMaster" width={150} height={50} className="h-12 w-auto" />
            </Link>
            <p className="mb-6 text-gray-400">ClassMaster - Ingliz tili biz bilan oson!</p>
            <h3 className="text-lg font-bold mb-4">Ish kunlari</h3>
            <div className="space-y-2">
              {workingHours.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span>{item.day}</span>
                  <span className={index === 1 ? "text-yellow-500 font-bold" : ""}>{item.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 * sectionIndex }}
            >
              <h3 className="text-lg font-bold mb-4">{section.title}</h3>
              {section.links && (
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-yellow-500 transition-colors flex items-center"
                      >
                        <span className="mr-2">»</span> {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {section.content && (
                <div className="space-y-4">
                  {section.content.map((item, contentIndex) => (
                    <div key={contentIndex} className="flex">
                      <div className="mr-3 mt-1">{item.icon}</div>
                      <div className="text-gray-400">{item.text}</div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-gray-800">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-400 text-sm">© 2021-2022 ClassMaster. | Barcha huquqlar himoya qilingan.</p>
          </motion.div>
          <motion.div
            className="flex space-x-4 mt-4 md:mt-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link href="https://instagram.com" className="text-gray-400 hover:text-yellow-500 transition-colors">
              <Instagram className="h-6 w-6" />
            </Link>
            <Link href="https://t.me" className="text-gray-400 hover:text-yellow-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8.287 5.906c-.778.324-2.334.994-4.666 2.01-.378.15-.577.298-.595.442-.03.243.275.339.69.47l.175.055c.408.133.958.288 1.243.294.26.006.549-.1.868-.32 2.179-1.471 3.304-2.214 3.374-2.23.05-.012.12-.026.166.016.047.041.042.12.037.141-.03.129-1.227 1.241-1.846 1.817-.193.18-.33.307-.358.336a8.154 8.154 0 0 1-.188.186c-.38.366-.664.64.015 1.088.327.216.589.393.85.571.284.194.568.387.936.629.093.06.183.125.27.187.331.236.63.448.997.414.214-.02.435-.22.547-.82.265-1.417.786-4.486.906-5.751a1.426 1.426 0 0 0-.013-.315.337.337 0 0 0-.114-.217.526.526 0 0 0-.31-.093c-.3.005-.763.166-2.984 1.09z" />
              </svg>
            </Link>
            <Link href="https://youtube.com" className="text-gray-400 hover:text-yellow-500 transition-colors">
              <Youtube className="h-6 w-6" />
            </Link>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
