"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Trophy, Star, Award, Target, BookOpen, Users, Calendar, MapPin, Phone, Globe, ArrowRight, Medal, Crown, Zap, Brain, Atom, Languages, Code2 } from "lucide-react"

const directions = [
  {
    icon: <Brain className="h-8 w-8 text-pink-400" />, title: "Matematika", desc: "Matematika fanidan chuqur bilim va mantiqiy fikrlashni rivojlantirish uchun individual tayyorlov.", color: "from-pink-500 to-pink-700"
  },
  {
    icon: <Atom className="h-8 w-8 text-cyan-400" />, title: "Fizika", desc: "Fizika asoslari va amaliy masalalar yechimi uchun zamonaviy metodika.", color: "from-cyan-500 to-cyan-700"
  },
  {
    icon: <Award className="h-8 w-8 text-yellow-400" />, title: "Kimyo", desc: "Kimyo fanidan laboratoriya va nazariy bilimlarni mustahkamlash.", color: "from-yellow-400 to-yellow-600"
  },
  {
    icon: <Code2 className="h-8 w-8 text-indigo-400" />, title: "Informatika", desc: "Algoritmlar, dasturlash va zamonaviy texnologiyalar asoslari.", color: "from-indigo-500 to-indigo-700"
  },
  {
    icon: <Languages className="h-8 w-8 text-green-400" />, title: "Ingliz tili", desc: "Ingliz tilidan grammatik va kommunikativ ko'nikmalarni rivojlantirish.", color: "from-green-500 to-green-700"
  },
]

const achievements = [
  {
    icon: <Medal className="h-10 w-10 text-yellow-400" />,
    title: "Top O'quvchilar",
    desc: "Olimpiada tayyorlov dasturida yuqori natijalarga erishganlar uchun maxsus e'tibor va motivatsiya."
  },
  {
    icon: <Crown className="h-10 w-10 text-purple-400" />,
    title: "Individual Yondashuv",
    desc: "Har bir o'quvchiga alohida tayyorlov va shaxsiy rivojlanish yo'nalishi."
  },
  {
    icon: <Star className="h-10 w-10 text-blue-400" />,
    title: "Sertifikatlar",
    desc: "Dastur yakunida barcha ishtirokchilarga zamonaviy sertifikatlar taqdim etiladi."
  },
  {
    icon: <Trophy className="h-10 w-10 text-green-400" />,
    title: "Mukofotlar",
    desc: "Eng faol va natijali o'quvchilar uchun rag'batlantiruvchi mukofotlar."
  }
]

export default function OlympiadPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#2e026d] via-[#15162c] to-[#2e026d] text-white">
      {/* Hero Section */}
      <section className="relative py-24 px-4 text-center flex flex-col items-center justify-center">
        <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-3 bg-pink-600/20 backdrop-blur-lg rounded-full px-6 py-3 mb-6 border border-pink-300/30">
            <Trophy className="h-6 w-6 text-pink-300" />
            <span className="text-pink-200 font-semibold">Olimpiada Markazi</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-300 via-yellow-200 to-pink-400 bg-clip-text text-transparent mb-6 drop-shadow-lg">
            <a href="https://olimpiada.classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-pink-200 transition-colors">olimpiada.classmaster.uz</a>
          </h1>
          <p className="text-xl md:text-2xl text-pink-100 max-w-2xl mx-auto font-medium drop-shadow mb-8">
            Har bir o'quvchi uchun individual tayyorlov, zamonaviy metodika va natijaga yo'naltirilgan yondashuv.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#yonalishlar">
              <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-8 py-4 text-lg rounded-full shadow-xl">
                Yo'nalishlar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Directions Section */}
      <section id="yonalishlar" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-pink-300 via-yellow-200 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
            Yo'nalishlar
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {directions.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center border-2 border-white/10 hover:scale-105 transition-transform bg-gradient-to-br ${d.color}`}
              >
                <div className="mb-4">{d.icon}</div>
                <h3 className="text-2xl font-bold mb-2 drop-shadow text-white">{d.title}</h3>
                <p className="text-white/80 text-base">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-700/20 to-yellow-700/20">
        <div className="max-w-6xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-pink-300 via-yellow-200 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
            Yutuqlar va Imtiyozlar
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 rounded-2xl shadow-xl p-8 border border-pink-100/20 text-center hover:scale-105 transition-transform"
              >
                <div className="mb-4 flex justify-center">{a.icon}</div>
                <h3 className="text-lg font-bold text-pink-200 mb-3">{a.title}</h3>
                <p className="text-pink-100 text-sm leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-pink-600/20 to-yellow-400/20 backdrop-blur-lg rounded-3xl p-12 border border-pink-300/30 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Olimpiada Tayyorlovga Qo'shiling
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
              O'z qobiliyatlaringizni rivojlantiring va natijaga yo'naltirilgan tayyorlov dasturida qatnashing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/classmasterga-ariza-topshirish">
                <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-8 py-4 text-lg rounded-full shadow-xl">
                  Ariza Topshirish
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-pink-300 text-pink-200 hover:bg-pink-600/20 font-bold px-8 py-4 text-lg rounded-full">
                Konsultatsiya
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center text-pink-200">
              <span className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-pink-400" />
                +998 33 532 55 00
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-pink-400" />
                To'rtko'l, Qoraqalpog'iston
              </span>
              <span className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-pink-400" />
                <a href="https://olimpiada.classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-pink-200 transition-colors">olimpiada.classmaster.uz</a>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 flex flex-col items-center gap-4 bg-gradient-to-t from-[#2e026d]/80 to-transparent">
        <Image src="/logo-white.png" alt="ClassMaster" width={100} height={40} />
        <p className="text-pink-300 text-center">
          © {new Date().getFullYear()} <a href="https://olimpiada.classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-pink-200 transition-colors">Olimpiada.classmaster.uz</a> — <a href="https://classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-pink-200 transition-colors">ClassMaster o'quv markazi</a> olimpiada markazi
        </p>
        <p className="text-pink-400 text-sm text-center">
          Individual tayyorlov va zamonaviy natijalar uchun eng yaxshi tanlov
        </p>
      </footer>
    </main>
  )
} 