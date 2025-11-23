"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {
  GraduationCap, Code, Globe, Star, Award,
  Users, Layers, Sparkles, ArrowRight, CheckCircle2,
  Zap, Shield, Heart, Rocket, BookOpen, Target
} from "lucide-react"

const features = [
  {
    icon: <GraduationCap className="h-8 w-8" />,
    title: "Professional Ustozlar",
    desc: "O'z sohasining yetuk mutaxassislari va xalqaro sertifikatga ega o'qituvchilar.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: <Rocket className="h-8 w-8" />,
    title: "Zamonaviy Metodika",
    desc: "Interaktiv darslar va eng so'nggi o'qitish texnologiyalari.",
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: <Target className="h-8 w-8" />,
    title: "Aniq Natijalar",
    desc: "Har bir o'quvchining o'zlashtirish darajasini doimiy nazorat qilish.",
    color: "bg-pink-50 text-pink-600"
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Kafolatlangan Ta'lim",
    desc: "Sifatli ta'lim va o'quvchilar xavfsizligi bizning ustuvor vazifamiz.",
    color: "bg-amber-50 text-amber-600"
  },
]

const directions = [
  {
    icon: <Globe className="h-12 w-12" />,
    title: "Ingliz tili",
    desc: "General English, IELTS va CEFR imtihonlariga tayyorlov.",
    color: "from-blue-500 to-cyan-400",
    textColor: "text-blue-500",
    bg: "bg-blue-50",
    features: ["Speaking Club", "Mock Exams", "Grammar", "Vocabulary"]
  },
  {
    icon: <Code className="h-12 w-12" />,
    title: "IT va Dasturlash",
    desc: "Frontend, Backend va Python dasturlash tillarini o'rganing.",
    color: "from-violet-500 to-purple-400",
    textColor: "text-violet-500",
    bg: "bg-violet-50",
    features: ["Web Dasturlash", "Python", "Telegram Bot", "Kompyuter savodxonligi"]
  },
  {
    icon: <BookOpen className="h-12 w-12" />,
    title: "Aniq Fanlar",
    desc: "Matematika va Fizika fanlarini chuqurlashtirilgan holda o'rganing.",
    color: "from-amber-500 to-orange-400",
    textColor: "text-amber-500",
    bg: "bg-amber-50",
    features: ["Matematika", "Fizika", "Mantiq", "DTM tayyorlov"]
  },
  {
    icon: <GraduationCap className="h-12 w-12" />,
    title: "Boshlang'ich Ta'lim",
    desc: "Yosh o'quvchilar uchun asosiy bilimlar va tayyorlov dasturlari.",
    color: "from-green-500 to-emerald-400",
    textColor: "text-green-500",
    bg: "bg-green-50",
    features: ["1-4 sinflar", "Matematika", "Ona tili", "Tabiiy fanlar"]
  },
]

const stats = [
  { value: "1000+", label: "O'quvchilar", color: "text-blue-600" },
  { value: "95%", label: "Natijalar", color: "text-purple-600" },
  { value: "50+", label: "Ustozlar", color: "text-pink-600" },
  { value: "5+", label: "Yillik Tajriba", color: "text-amber-600" },
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white overflow-hidden">

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-purple-200/40 to-blue-200/40 blur-3xl animate-blob" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-amber-200/40 to-pink-200/40 blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] rounded-full bg-gradient-to-r from-cyan-200/30 to-emerald-200/30 blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm mb-8 animate-float">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium text-gray-600">Kelajak kasblarini biz bilan o'rganing</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                Bilim - bu
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Buyuk Kelajak
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              ClassMaster o'quv markazi — bu zamonaviy bilimlar, professional ustozlar va yuqori natijalar maskani.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/classmasterga-ariza-topshirish">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-xl shadow-primary/20 transition-all hover:scale-105">
                  Hoziroq Boshlash
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#courses">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-gray-50 transition-all">
                  Kurslarni Ko'rish
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating Cards */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-10 animate-float animation-delay-2000">
            <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 w-48">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">IT Kurslar</div>
                  <div className="text-xs text-gray-500">Dasturlash</div>
                </div>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[80%] rounded-full" />
              </div>
            </div>
          </div>

          <div className="hidden lg:block absolute top-1/3 right-10 animate-float">
            <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 w-48">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">Ingliz tili</div>
                  <div className="text-xs text-gray-500">IELTS 7.0+</div>
                </div>
              </div>
              <div className="flex -space-x-2 mt-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 border-y border-gray-100 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className={`text-4xl md:text-5xl font-black mb-2 ${stat.color}`}>{stat.value}</div>
                <div className="text-gray-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-gray-50/50">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">Nega aynan ClassMaster?</h2>
            <p className="text-lg text-gray-600">
              Bizning o'quv markazimizda siz nafaqat bilim olasiz, balki o'z kelajagingiz uchun mustahkam poydevor qurasiz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-100/50 border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl ${f.color} flex items-center justify-center mb-6`}>
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-gray-50/50">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">Biz haqimizda</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              ClassMaster - Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi ilg'or o'quv markaz bo'lib,
              talabalar va o'quvchilarga sifatli ta'lim berish maqsadida tashkil etilgan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Professional Ustozlar</h3>
              <p className="text-gray-600">
                O'z sohasining yetuk mutaxassislari va xalqaro sertifikatga ega o'qituvchilar
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Aniq Natijalar</h3>
              <p className="text-gray-600">
                Har bir o'quvchining o'zlashtirish darajasini doimiy nazorat qilish va yaxshilash
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Zamonaviy Metodika</h3>
              <p className="text-gray-600">
                Interaktiv darslar va eng so'nggi o'qitish texnologiyalari bilan ta'lim
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] -z-10" />

        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">Yo'nalishlar</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6 text-gray-900">Bizning Kurslarimiz</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {directions.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group relative bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${d.color} opacity-10 rounded-bl-[10rem] transition-all group-hover:scale-110`} />

                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                  <div className={`w-20 h-20 rounded-2xl ${d.bg} flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform`}>
                    <div className={`${d.textColor}`}>
                      {d.icon}
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{d.title}</h3>
                    <p className="text-gray-600 mb-6 text-lg">{d.desc}</p>

                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {d.features.map((f, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          {f}
                        </div>
                      ))}
                    </div>

                    <Link href="/classmasterga-ariza-topshirish">
                      <Button className={`rounded-xl bg-gradient-to-r ${d.color} text-white shadow-lg hover:shadow-xl transition-all w-full md:w-auto`}>
                        Batafsil Ma'lumot
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-[3rem] bg-gradient-to-br from-gray-900 to-gray-800 p-10 md:p-20 text-center overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
              <div className="absolute top-[-50%] left-[-20%] w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-[-50%] right-[-20%] w-[800px] h-[800px] bg-secondary/20 rounded-full blur-3xl animate-pulse" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Kelajagingizni bugundan quring!
              </h2>
              <p className="text-gray-300 text-lg mb-10">
                Hoziroq ro'yxatdan o'ting va birinchi darsda bepul qatnashing.
              </p>
              <Link href="/classmasterga-ariza-topshirish">
                <Button size="lg" className="h-16 px-10 text-xl rounded-full bg-white text-gray-900 hover:bg-gray-100 shadow-2xl transition-transform hover:scale-105">
                  Ro'yxatdan O'tish
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="ClassMaster"
                width={150}
                height={60}
                className="object-contain"
              />
            </div>
            <div className="flex gap-8 text-gray-600">
              <Link href="#" className="hover:text-primary transition-colors">Biz haqimizda</Link>
              <Link href="#courses" className="hover:text-primary transition-colors">Kurslar</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Aloqa</Link>
            </div>
          </div>
          <div className="text-center text-gray-400 text-sm border-t border-gray-100 pt-8">
            © {new Date().getFullYear()} ClassMaster. Barcha huquqlar himoyalangan.
          </div>
        </div>
      </footer>
    </div>
  )
}
