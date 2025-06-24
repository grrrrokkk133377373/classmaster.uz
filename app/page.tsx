"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { GraduationCap, Code, Globe, MapPin, Phone } from "lucide-react"

const features = [
  {
    icon: <GraduationCap className="h-8 w-8 text-yellow-400" />, 
    title: "Professional O'qituvchilar",
    desc: "Har bir kursda tajribali va sertifikatlangan ustozlar."
  },
  {
    icon: <Code className="h-8 w-8 text-yellow-400" />, 
    title: "IT va Zamonaviy Fanlar",
    desc: "Dasturlash, ingliz tili, matematika va boshqa yo'nalishlar."
  },
  {
    icon: <Globe className="h-8 w-8 text-yellow-400" />, 
    title: "Kelajak Kasblari",
    desc: "Zamonaviy kasblarga tayyorlov va amaliy bilimlar."
  },
]

const courses = [
  {
    title: "Ingliz tili",
    img: "/vibrant-language-launch.png",
  },
  {
    title: "IT va Dasturlash",
    img: "/proud-ielts-graduate.png",
  },
  {
    title: "Matematika",
    img: "/successful-student-ielts.png",
  },
  {
    title: "Fizika & Kimyo",
    img: "/celebrating-achievements.png",
  },
]

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Canvas/SVG Animated Background */}
      <div className="absolute inset-0 -z-10">
        <svg width="100%" height="100%" className="w-full h-full">
          <defs>
            <radialGradient id="bg1" cx="50%" cy="50%" r="80%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="70%" cy="30%" r="400" fill="url(#bg1)" />
        </svg>
        <div className="absolute top-0 left-0 w-full h-full backdrop-blur-2xl" />
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Image src="/logo-white.png" alt="ClassMaster" width={180} height={70} className="mx-auto drop-shadow-xl" priority />
          <h1 className="mt-8 text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg">
            ClassMaster
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto font-medium drop-shadow">
            Turtkul tumanidagi zamonaviy o'quv markazi: ingliz tili, IT, matematika va kelajak kasblari uchun eng yaxshi tanlov!
          </p>
          <Link href="/classmasterga-ariza-topshirish">
            <Button size="lg" className="mt-8 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold shadow-xl px-10 py-6 text-lg rounded-full">
              Ariza Topshirish
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8 z-10 relative">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center border border-yellow-100/20 hover:scale-105 transition-transform"
          >
            <div className="mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold text-yellow-300 mb-2 drop-shadow">{f.title}</h3>
            <p className="text-gray-200 text-base">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Courses Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-white mb-10 drop-shadow-lg">
          Yo'nalishlarimiz
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {courses.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="bg-white/10 rounded-2xl shadow-xl overflow-hidden backdrop-blur-lg border border-yellow-100/20 hover:scale-105 transition-transform flex flex-col items-center"
            >
              <div className="w-full h-40 relative">
                <Image src={c.img} alt={c.title} fill className="object-cover" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-center items-center">
                <h3 className="text-lg font-bold text-yellow-300 mb-1 drop-shadow">{c.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-white/10 rounded-3xl shadow-2xl p-8 flex flex-col md:flex-row items-center gap-8 backdrop-blur-lg border border-yellow-100/20"
        >
          <div className="flex-1 flex flex-col gap-3 text-center md:text-left">
            <h3 className="text-2xl font-bold text-yellow-300 mb-2 drop-shadow flex items-center gap-2 justify-center md:justify-start">
              <MapPin className="h-6 w-6 text-yellow-400" /> Turtkul, Qoraqalpog'iston
            </h3>
            <p className="text-gray-200">ClassMaster o'quv markazi, Turtkul tumani, Qoraqalpog'iston Respublikasi</p>
            <div className="flex flex-col gap-1 mt-2">
              <span className="inline-flex items-center gap-2 text-gray-100"><Phone className="h-5 w-5 text-yellow-400" /> +998 33 532 55 00</span>
              <span className="inline-flex items-center gap-2 text-gray-100"><Phone className="h-5 w-5 text-yellow-400" /> +998 95 899 55 00</span>
              <span className="inline-flex items-center gap-2 text-gray-100"><Globe className="h-5 w-5 text-yellow-400" /> classmaster.uz</span>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <Image src="https://classmaster.netlify.app/front/img/logo_white.png" alt="ClassMaster logo" width={120} height={120} className="rounded-2xl shadow-lg bg-white/80 p-2" />
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 flex flex-col items-center gap-2 bg-gradient-to-t from-gray-900/80 to-transparent">
        <Image src="/logo-white.png" alt="ClassMaster" width={100} height={40} className="mb-2" />
        <p className="text-gray-400 text-sm">© {new Date().getFullYear()} ClassMaster.uz — Turtkul tumanidagi zamonaviy o'quv markazi</p>
      </footer>
    </main>
  )
}
