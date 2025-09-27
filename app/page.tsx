"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { GraduationCap, Code, Globe, MapPin, Phone, Trophy, Star, Award, Target, Users, Layers } from "lucide-react"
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

const MAPS_URL = "https://www.google.com/maps/place/ClassMaster/@41.5526269,60.9949421,17z"

// Decorative SVG background for footer
function FooterDecor() {
  return (
    <svg className="absolute left-0 top-0 w-full h-full z-0" width="100%" height="100%" viewBox="0 0 1440 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="350" rx="180" ry="80" fill="#facc15" fillOpacity="0.08" />
      <ellipse cx="1240" cy="80" rx="160" ry="60" fill="#818cf8" fillOpacity="0.10" />
      <ellipse cx="900" cy="350" rx="120" ry="50" fill="#f472b6" fillOpacity="0.10" />
    </svg>
  )
}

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
    <main ref={containerRef} className="relative min-h-screen overflow-hidden pt-28">
      {/* Animated gradient/parallax background decor */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 w-[600px] h-[600px] bg-gradient-to-br from-yellow-300/30 via-pink-300/20 to-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ filter: 'blur(80px)' }} />
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-400/30 to-pink-400/10 rounded-full blur-2xl animate-pulse" style={{ filter: 'blur(60px)' }} />
        <div className="absolute left-1/2 bottom-0 w-[700px] h-[300px] bg-gradient-to-tl from-pink-400/20 to-yellow-300/10 rounded-full blur-3xl animate-pulse" style={{ filter: 'blur(100px)', transform: 'translateX(-50%)' }} />
      </div>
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
      <section className="flex flex-col items-center justify-center text-center py-28 px-4 relative z-10 min-h-[70vh]">
        {/* SVG/Blur background decor */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-br from-yellow-200/30 via-pink-200/20 to-blue-200/20 rounded-full blur-3xl opacity-70 -z-10" />
        <motion.div initial={{ opacity: 0, y: -60 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} viewport={{ once: true }}>
          <Image src="/logo-white.png" alt="ClassMaster" width={180} height={70} className="mx-auto drop-shadow-xl" priority />
          <h1 className="mt-8 text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg">
            ClassMaster
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto font-medium drop-shadow">
            To'rtko'l tumanidagi zamonaviy o'quv markazi: ingliz tili, IT, matematika va kelajak kasblari uchun eng yaxshi tanlov!
          </p>
          {/* Animated badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-8 mb-4 animate-fadein">
            <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-300/20 text-yellow-200 font-bold text-lg shadow hover:scale-105 transition-transform"><Users className="w-5 h-5 animate-bounce" /> 1000+ o‘quvchi</span>
            <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-blue-300/20 text-blue-200 font-bold text-lg shadow hover:scale-105 transition-transform"><Layers className="w-5 h-5 animate-spin-slow" /> Chet tillariga yo'naltirilgan</span>
            <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-pink-300/20 text-pink-200 font-bold text-lg shadow hover:scale-105 transition-transform"><GraduationCap className="w-5 h-5 animate-pulse" /> Professional ustozlar</span>
            <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-green-300/20 text-green-200 font-bold text-lg shadow hover:scale-105 transition-transform"><Trophy className="w-5 h-5 animate-bounce" /> Olimpiada natijalari</span>
          </div>
          <Link href="/classmasterga-ariza-topshirish">
            <Button size="lg" className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold shadow-xl px-10 py-6 text-lg rounded-full">
              Ariza Topshirish
            </Button>
          </Link>
        </motion.div>
        {/* Why ClassMaster section */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }} className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-200 mb-8 drop-shadow">Nima uchun <span className="text-white">ClassMaster?</span></h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            <div className="flex-1 bg-white/10 rounded-2xl p-6 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
              <GraduationCap className="w-10 h-10 text-yellow-300 mb-3 animate-bounce" />
              <h3 className="text-lg font-bold text-yellow-200 mb-2">Professional ustozlar</h3>
              <p className="text-gray-200 text-base">Har bir yo‘nalishda tajribali va sertifikatlangan o‘qituvchilar.</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-2xl p-6 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
              <Trophy className="w-10 h-10 text-green-300 mb-3 animate-pulse" />
              <h3 className="text-lg font-bold text-green-200 mb-2">Olimpiada natijalari</h3>
              <p className="text-gray-200 text-base">O‘quvchilarimiz respublika va xalqaro olimpiadalarda yuqori natijalarga erishmoqda.</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-2xl p-6 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
              <Layers className="w-10 h-10 text-blue-300 mb-3 animate-spin-slow" />
              <h3 className="text-lg font-bold text-blue-200 mb-2">Chet tillariga yo'naltirilgan kurslar</h3>
              <p className="text-gray-200 text-base">IT, ingliz tili, matematika, fanlar va zamonaviy kasblar uchun keng imkoniyatlar.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-10 z-10 relative">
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
      <section className="relative py-24 bg-gradient-to-br from-purple-900/60 via-indigo-900/40 to-purple-900/60 backdrop-blur-2xl shadow-2xl rounded-3xl mx-2 my-12">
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
      <section className="relative max-w-7xl mx-auto px-4 py-28 z-10">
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

      {/* Footer with Contact & Maps */}
      <footer className="w-full mt-32 bg-gradient-to-br from-[#1e193a]/95 via-[#2e026d]/90 to-[#232b4d]/95 rounded-t-[3.5rem] shadow-2xl pt-24 pb-12 px-4 flex flex-col items-center relative z-20 overflow-hidden">
        <FooterDecor />
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row gap-16 items-center justify-between relative z-10">
          {/* Contact Info - Floating Panel */}
          <section className="flex-1 flex flex-col gap-8 items-center md:items-start bg-gradient-to-br from-yellow-200/30 via-white/10 to-pink-200/20 shadow-2xl rounded-[2.5rem] px-10 py-12 md:py-16 border-0 md:ml-8 backdrop-blur-2xl">
            <h3 className="text-4xl font-black text-yellow-300 mb-2 flex items-center gap-4 drop-shadow-lg">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100/30 shadow-lg"><MapPin className="h-10 w-10 text-yellow-400 animate-pulse" /></span>
              To'rtko'l, Qoraqalpog'iston
            </h3>
            <p className="text-gray-100/90 mb-4 text-xl font-medium">ClassMaster o'quv markazi, To'rtko'l tumani, Qoraqalpog'iston Respublikasi</p>
            <div className="flex flex-wrap gap-4 mt-2">
              <span className="flex items-center gap-3 px-5 py-3 rounded-full bg-yellow-200/20 text-yellow-300 text-2xl font-bold shadow hover:scale-105 transition-transform cursor-pointer"><Phone className="h-8 w-8" /> <a href="tel:+998335325500">+998 33 532 55 00</a></span>
              <span className="flex items-center gap-3 px-5 py-3 rounded-full bg-yellow-200/20 text-yellow-300 text-2xl font-bold shadow hover:scale-105 transition-transform cursor-pointer"><Phone className="h-8 w-8" /> <a href="tel:+998958995500">+998 95 899 55 00</a></span>
              <span className="flex items-center gap-3 px-5 py-3 rounded-full bg-blue-200/20 text-blue-200 text-2xl font-bold shadow hover:scale-105 transition-transform cursor-pointer"><Globe className="h-8 w-8" /> <a href="https://classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200">classmaster.uz</a></span>
              <span className="flex items-center gap-3 px-5 py-3 rounded-full bg-pink-200/20 text-pink-200 text-2xl font-bold shadow hover:scale-105 transition-transform cursor-pointer"><Trophy className="h-8 w-8 animate-spin-slow" /> <a href="https://olimpiada.classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200">olimpiada.classmaster.uz</a></span>
            </div>
          </section>
          {/* Google Maps - Floating Neon Panel */}
          <section className="flex-1 flex items-center justify-center w-full max-w-2xl mx-auto md:mx-0">
            <div className="relative w-full h-[500px] sm:h-[340px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-[0_8px_64px_0_rgba(250,204,21,0.10)] to-pink-200/20 group hover:scale-[1.03] transition-transform" style={{boxShadow:'0 0 0 6px #facc15, 0 0 80px 0 #818cf8'}}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2985.7676941358527!2d60.99494208561602!3d41.552626873463886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41dfd97ea5a1efa7%3A0x8604a00892a0aa97!2sClassMaster!5e0!3m2!1sru!2s!4v1751116457686!5m2!1sru!2s"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: 48, zIndex: 1 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ClassMaster Location"
                className="relative z-1"
              />
              {/* Bottom overlay info */}
              <div className="absolute bottom-0 left-0 w-full flex flex-col md:flex-row items-center justify-between gap-2 px-8 py-4 bg-gradient-to-t from-[#232b4d]/80 via-transparent to-transparent z-10 pointer-events-none">
                <span className="text-lg md:text-xl font-bold text-yellow-200 pointer-events-auto">ClassMaster, To'rtko'l</span>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto bg-gradient-to-r from-yellow-300 via-yellow-400 to-pink-400 text-gray-900 font-bold px-7 py-3 rounded-full shadow-lg hover:scale-105 hover:from-pink-300 hover:to-yellow-400 transition-all text-base flex items-center gap-2 mt-2 md:mt-0"
                >
                  To'liq xarita
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
              </div>
            </div>
          </section>
        </div>
        {/* Footer bottom */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 mt-10 pt-8 border-t border-white/10 relative z-10">
          <div className="flex items-center gap-3">
            <Image src="/logo-white.png" alt="ClassMaster" width={60} height={24} className="rounded" />
            <span className="text-gray-400 text-sm">© {new Date().getFullYear()} <a href="https://classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200">ClassMaster.uz</a></span>
          </div>
          <span className="text-pink-300 text-sm">Olimpiada markazi: <a href="https://olimpiada.classmaster.uz" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-200">olimpiada.classmaster.uz</a></span>
        </div>
      </footer>
    </main>
  )
}

