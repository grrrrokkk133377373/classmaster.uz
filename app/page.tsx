"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { GraduationCap, Code, Globe, MapPin, Phone, Trophy, Star, Award, Target } from "lucide-react"
import CanvasCarousel from "@/components/canvas-carousel"
import { useRef, useEffect, useState } from "react"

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

const directions = [
  {
    icon: <Globe className="h-12 w-12 text-blue-400 drop-shadow-lg" />, title: "Ingliz tili", desc: "Speaking, IELTS va kommunikatsiya uchun zamonaviy ingliz tili kurslari.", color: "from-blue-400/80 to-blue-600/80"
  },
  {
    icon: <Code className="h-12 w-12 text-indigo-400 drop-shadow-lg" />, title: "IT va Dasturlash", desc: "Dasturlash, algoritmlar va zamonaviy texnologiyalarni o'rganing.", color: "from-indigo-400/80 to-indigo-600/80"
  },
  {
    icon: <Star className="h-12 w-12 text-yellow-400 drop-shadow-lg" />, title: "Matematika", desc: "Mantiq, olimpiada va amaliy matematika chuqur bilimlari.", color: "from-yellow-400/80 to-yellow-600/80"
  },
  {
    icon: <Award className="h-12 w-12 text-pink-400 drop-shadow-lg" />, title: "Fizika & Kimyo", desc: "Fizika va kimyo fanlaridan laboratoriya va nazariy bilimlar.", color: "from-pink-400/80 to-pink-600/80"
  },
]

const olympiadFeatures = [
  {
    icon: <Trophy className="h-10 w-10 text-purple-400" />,
    title: "Respublika Olimpiadalari",
    desc: "Matematika, fizika, kimyo va informatika bo'yicha respublika miqyosidagi olimpiadalarga tayyorlov"
  },
  {
    icon: <Star className="h-10 w-10 text-purple-400" />,
    title: "Xalqaro Musobaqalar",
    desc: "Xalqaro olimpiadalarga qatnashish va g'alaba qozonish uchun maxsus dasturlar"
  },
  {
    icon: <Award className="h-10 w-10 text-purple-400" />,
    title: "Sertifikatlar va Mukofotlar",
    desc: "Olimpiada g'oliblari uchun maxsus sertifikatlar va mukofotlar"
  },
  {
    icon: <Target className="h-10 w-10 text-purple-400" />,
    title: "Individual Yondashuv",
    desc: "Har bir o'quvchining qobiliyatlariga mos individual olimpiada tayyorlov dasturi"
  }
]

export default function Home() {
  // Mouse-following light effect
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current as HTMLElement | null;
      if (el) {
        const rect = el.getBoundingClientRect();
        setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Mouse-following light */}
      <div
        className="pointer-events-none fixed left-0 top-0 w-full h-full z-0"
        style={{
          background: `radial-gradient(600px at ${mouse.x}px ${mouse.y}px, rgba(255,255,200,0.18) 0%, transparent 80%)`,
          transition: "background 0.2s",
        }}
      />
      {/* Canvas Animated Background */}
      <CanvasCarousel currentSlide={0} />
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-4 relative z-10 min-h-[70vh]">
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

      {/* Olympiad Section - Different Style */}
      <section className="relative py-20 bg-gradient-to-br from-purple-900/40 via-indigo-900/40 to-purple-900/40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 bg-purple-500/20 backdrop-blur-lg rounded-full px-6 py-3 mb-6 border border-purple-300/30">
              <Trophy className="h-6 w-6 text-purple-300" />
              <span className="text-purple-200 font-semibold">Olimpiada Markazi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent mb-6 drop-shadow-lg">
              Olimpiada.classmaster.uz
            </h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto leading-relaxed">
              ClassMaster o'quv markazida olimpiadalarga maxsus e'tibor beriladi.
              <span className="font-bold text-purple-300"> olimpiada.classmaster.uz </span>
              domainida olimpiada tayyorlov dasturlari va respublika miqyosidagi musobaqalar bo'lib o'tadi.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {olympiadFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-purple-800/30 to-indigo-800/30 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-purple-300/20 hover:scale-105 transition-transform hover:border-purple-300/40"
              >
                <div className="mb-4 flex justify-center">{f.icon}</div>
                <h3 className="text-lg font-bold text-purple-200 mb-3 text-center drop-shadow">{f.title}</h3>
                <p className="text-purple-100 text-sm text-center leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-lg rounded-3xl p-8 border border-purple-300/30">
              <h3 className="text-2xl font-bold text-purple-200 mb-4">
                Olimpiada Tayyorlov Dasturi
              </h3>
              <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
                Matematika, fizika, kimyo, informatika va ingliz tili bo'yicha respublika va xalqaro olimpiadalarga
                professional tayyorlov. Har bir yo'nalishda tajribali o'qituvchilar bilan individual yondashuv.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="https://olimpiada.classmaster.uz" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 rounded-full shadow-lg">
                    Olimpiada Dasturi
                  </Button>
                </Link>
                <Link href="https://olimpiada.classmaster.uz/classmaster-top-oquvchilar" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-purple-300 text-black hover:bg-purple-600/20 font-bold px-8 py-3 rounded-full">
                    Natijalar
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="relative max-w-7xl mx-auto px-4 py-24 z-10">
        {/* Decorative background gradient and shapes */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-pink-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 right-0 w-96 h-96 bg-gradient-to-tr from-yellow-400/20 to-indigo-400/10 rounded-full blur-2xl" />
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-14 bg-gradient-to-r from-yellow-300 via-pink-300 to-blue-400 bg-clip-text text-transparent drop-shadow-lg relative z-10">
          Yo'nalishlarimiz
        </h2>
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {directions.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.07, boxShadow: "0 8px 40px 0 rgba(255,255,180,0.25)", filter: "brightness(1.08)" }}
              className={`group bg-gradient-to-br ${d.color} rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center border-2 border-white/10 hover:border-yellow-200/40 hover:shadow-yellow-200/30 transition-all backdrop-blur-xl bg-opacity-60 relative overflow-hidden`}
              style={{ minHeight: 340 }}
            >
              <motion.div
                className="mb-6 flex justify-center items-center w-20 h-20 rounded-full bg-white/10 group-hover:bg-white/20 transition-all shadow-lg"
                whileHover={{ rotate: 12, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {d.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-3 drop-shadow text-white group-hover:text-yellow-200 transition-colors">{d.title}</h3>
              <p className="text-white/80 text-base mb-6 min-h-[60px]">{d.desc}</p>
              <a href="https://t.me/Classmaster_admin" target="_blank" rel="noopener noreferrer" className="w-full flex justify-center">
                <Button size="sm" className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 hover:from-pink-300 hover:to-yellow-400 text-gray-900 font-bold px-6 py-2 rounded-full shadow group-hover:scale-110 group-hover:shadow-lg transition-all flex items-center gap-2">
                  Batafsil
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Button>
              </a>
              {/* Glow effect on hover */}
              <div className="absolute inset-0 pointer-events-none rounded-3xl group-hover:bg-yellow-100/10 group-hover:blur-2xl transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-blue-900/60 via-yellow-900/30 to-pink-900/40 rounded-3xl shadow-2xl p-10 flex flex-col md:flex-row items-center gap-10 backdrop-blur-2xl border-2 border-yellow-200/30"
        >
          <div className="flex-1 flex flex-col gap-4 text-center md:text-left">
            <h3 className="text-2xl font-extrabold text-yellow-300 mb-2 drop-shadow flex items-center gap-2 justify-center md:justify-start">
              <MapPin className="h-7 w-7 text-yellow-300 animate-pulse" /> Turtkul, Qoraqalpog'iston
            </h3>
            <p className="text-gray-100/90">ClassMaster o'quv markazi, Turtkul tumani, Qoraqalpog'iston Respublikasi</p>
            <div className="flex flex-col gap-2 mt-3 text-lg">
              <span className="inline-flex items-center gap-2 text-yellow-200"><Phone className="h-5 w-5" /> +998 33 532 55 00</span>
              <span className="inline-flex items-center gap-2 text-yellow-200"><Phone className="h-5 w-5" /> +998 95 899 55 00</span>
              <span className="inline-flex items-center gap-2 text-blue-200"><Globe className="h-5 w-5" /> <a href="https://classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200">classmaster.uz</a></span>
              <span className="inline-flex items-center gap-2 text-pink-200"><Trophy className="h-5 w-5 animate-spin-slow" /> <a href="https://olimpiada.classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200">olimpiada.classmaster.uz</a></span>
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
        <p className="text-purple-300 text-sm">Olimpiada markazi: olimpiada.classmaster.uz</p>
      </footer>
    </main>
  )
}
