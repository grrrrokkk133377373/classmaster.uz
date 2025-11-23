"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { PhoneInput } from "@/components/ui/phone-input"
import { Phone, User, MapPin, GraduationCap, Clock, BookOpen, Users, Send, MessageCircle, Sparkles, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Link from "next/link"

// Subjects and Teachers Data
const subjects = [
  "Ingiliz tili",
  "Rus tili",
  "Nemis tili",
  "Turk tili",
  "Xitoy tili",
  "Matematika",
  "Boshlangich ta'lim",
  "Dasturlash"
]

const teachers = [
  { name: "Jumabayeva Go'zal", subjects: ["Rus tili", "Turk tili"] },
  { name: "Baltabayev Sanjar", subjects: ["Nemis tili"] },
  { name: "Abdushukurova Komila", subjects: ["Rus tili"] },
  { name: "Utepbergenova Aynura", subjects: ["Rus tili"] },
  { name: "Abdullayeva Komila", subjects: ["Fizika", "Matematika"] },
  { name: "Madraimova Ozoda", subjects: ["Ingiliz tili"] },
  { name: "Maxmudov Temur", subjects: ["Ingiliz tili"] },
  { name: "Palvanova Gullola", subjects: ["Ingiliz tili"] },
  { name: "Nazarova Dinara", subjects: ["Ingiliz tili"] },
  { name: "Ro'zimbayev Odilbek", subjects: ["Matematika"] },
  { name: "Sadullayev Ixtiyor", subjects: ["Dasturlash"] },
  { name: "Iskandarov Ilhomjon", subjects: ["Dasturlash"] },
  { name: "Allaberganova Muqaddas", subjects: ["Boshlangich ta'lim"] },
  { name: "Samandarov Farrux", subjects: ["Ingiliz tili"] },
  { name: "Matyaqubova Zulfiya", subjects: ["Boshlangich ta'lim"] },
  { name: "Saparova Feruza", subjects: ["Boshlangich ta'lim"] },
  { name: "Nuriyeva Nasiba", subjects: ["Boshlangich ta'lim"] },
  { name: "Alimov Jamshid", subjects: ["Dasturlash"] },
  { name: "Babajonov Sodiqjon", subjects: ["Xitoy tili"] },
  { name: "Allashukurova Malika", subjects: ["Ingiliz tili"] }
]

export default function ApplicationPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Get available teachers for selected subject
  const getAvailableTeachers = (subject: string) => {
    return teachers.filter(teacher => teacher.subjects.includes(subject));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!selectedSubject || !selectedTeacher) {
      toast({
        variant: "destructive",
        title: "Xatolik!",
        description: "Iltimos, fan va ustozni tanlang.",
      })
      return;
    }

    setLoading(true)
    try {

      const response = await fetch('https://backend.classmaster.uz/api/apply/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullname: name,
          phoneNumber: phone,
          subject: selectedSubject,
          teacherName: selectedTeacher
        }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || "Server bilan bog'lanishda xatolik yuz berdi.")
      }

      setName("");
      setPhone("");
      setSelectedSubject("");
      setSelectedTeacher("");
      setShowSuccessModal(true);

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Xatolik!",
        description: error instanceof Error ? error.message : "Noma'lum xatolik yuz berdi.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-20">
        {/* Header Section */}
        <div className="bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                ClassMasterga Ariza Topshirish
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi ilg'or o'quv markaz
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Application Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="shadow-2xl border-2 border-gray-100 rounded-3xl overflow-hidden bg-white">
                <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 p-6">
                  <CardTitle className="text-3xl font-black text-center text-black mb-2">
                    Kursga Yozilish
                  </CardTitle>
                  <p className="text-center text-gray-900/80 text-sm font-medium">
                    Ma'lumotlaringizni qoldiring va biz siz bilan bog'lanamiz
                  </p>
                </div>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="font-bold text-gray-800 text-sm">Ism Familiya</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="To'liq ismingizni kiriting"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="pl-12 h-14 bg-gray-50 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-2 focus-visible:ring-yellow-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="font-bold text-gray-800 text-sm">Fan</label>
                      <div className="relative">
                        <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
                        <Select value={selectedSubject} onValueChange={(value) => {
                          setSelectedSubject(value);
                          setSelectedTeacher("");
                        }}>
                          <SelectTrigger className="pl-12 h-14 bg-gray-50 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-2 focus-visible:ring-yellow-500/20 transition-all">
                            <SelectValue placeholder="Fanni tanlang" />
                          </SelectTrigger>
                          <SelectContent>
                            {subjects.map((subject) => (
                              <SelectItem key={subject} value={subject}>
                                {subject}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="teacher" className="font-bold text-gray-800 text-sm">Ustoz</label>
                      <div className="relative">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
                        <Select
                          value={selectedTeacher}
                          onValueChange={setSelectedTeacher}
                          disabled={!selectedSubject}
                        >
                          <SelectTrigger className="pl-12 h-14 bg-gray-50 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-2 focus-visible:ring-yellow-500/20 transition-all disabled:opacity-50">
                            <SelectValue placeholder={selectedSubject ? "Ustozni tanlang" : "Avval fanni tanlang"} />
                          </SelectTrigger>
                          <SelectContent>
                            {selectedSubject && getAvailableTeachers(selectedSubject).map((teacher) => (
                              <SelectItem key={teacher.name} value={teacher.name}>
                                {teacher.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="font-bold text-gray-800 text-sm">Telefon Raqam</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
                        <PhoneInput
                          id="phone"
                          required
                          placeholder='+998 (XX) XXX-XX-XX'
                          value={phone}
                          onAccept={(value) => setPhone(String(value))}
                          className="pl-12 h-14 bg-gray-50 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-2 focus-visible:ring-yellow-500/20 transition-all"
                        />
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full h-14 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-black text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] disabled:opacity-50" 
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <Sparkles className="w-5 h-5 animate-spin" />
                          Yuborilmoqda...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="w-5 h-5" />
                          ClassMasterga Ariza Yuborish
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Information Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              {/* Contact Information */}
              <Card className="shadow-2xl border-2 border-gray-100 rounded-3xl overflow-hidden bg-white">
                <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6">
                  <CardTitle className="text-2xl font-black text-white flex items-center gap-3">
                    <MapPin className="h-6 w-6 text-yellow-400" />
                    Manzil va Bog'lanish
                  </CardTitle>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <MapPin className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-gray-900 mb-1">Manzil</p>
                      <p className="text-gray-700">Qoraqalpog'iston Respublikasi To'rtko'l tumani</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <Phone className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-gray-900 mb-1">Telefon</p>
                      <a href="tel:+998958995500" className="text-gray-700 hover:text-yellow-600 transition-colors">
                        +998 95 899 55 00
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl border-2 border-yellow-200">
                    <MessageCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-gray-900 mb-1">Telegram Manager</p>
                      <a 
                        href="https://t.me/Classmaster_admin" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-yellow-600 hover:text-yellow-700 font-semibold transition-colors flex items-center gap-2"
                      >
                        @Classmaster_admin
                        <Send className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Courses */}
              <Card className="shadow-2xl border-2 border-gray-100 rounded-3xl overflow-hidden bg-white">
                <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 p-6">
                  <CardTitle className="text-2xl font-black text-black flex items-center gap-3">
                    <GraduationCap className="h-6 w-6" />
                    Ta'lim Kurslari
                  </CardTitle>
                </div>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-3">
                    {subjects.map((subject, index) => (
                      <motion.div
                        key={subject}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-yellow-50 transition-colors group"
                      >
                        <CheckCircle2 className="w-4 h-4 text-yellow-500 group-hover:text-yellow-600 transition-colors flex-shrink-0" />
                        <span className="text-gray-700 font-medium text-sm group-hover:text-gray-900 transition-colors">
                          {subject}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Working Hours */}
              <Card className="shadow-2xl border-2 border-gray-100 rounded-3xl overflow-hidden bg-white">
                <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6">
                  <CardTitle className="text-2xl font-black text-white flex items-center gap-3">
                    <Clock className="h-6 w-6 text-yellow-400" />
                    Ish Vaqti
                  </CardTitle>
                </div>
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <span className="font-bold text-gray-900">Dushanba - Shanba</span>
                    <span className="text-gray-700 font-semibold">09:00 - 18:00</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <span className="font-bold text-gray-900">Yakshanba</span>
                    <span className="text-gray-700 font-semibold">10:00 - 16:00</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* SEO Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 bg-white rounded-3xl shadow-xl p-8 md:p-12 border-2 border-gray-100"
          >
            <h2 className="text-3xl font-black text-gray-900 mb-6">
              ClassMaster - To'rtko'l Tumanidagi Eng Yaxshi Ta'lim Markazi
            </h2>
            <div className="prose prose-gray max-w-none space-y-4">
              <p className="text-gray-700 text-lg leading-relaxed">
                ClassMaster - Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi ilg'or o'quv markaz bo'lib,
                talabalar va o'quvchilarga sifatli ta'lim berish maqsadida tashkil etilgan.
                Bizning markazda ingliz tili, IT va dasturlash, matematika, fizika, kimyo kabi
                muhim fanlar bo'yicha professional o'qituvchilar tomonidan darslar o'tiladi.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                ClassMasterga ariza topshirish orqali siz kurslarimizga ro'yxatdan o'tishingiz va
                kelajak kasblariga tayyorlashingiz mumkin. To'rtko'l tumanidagi eng yaxshi
                ta'lim markazlaridan biri - ClassMaster.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Qabulga topshirish uchun yuqoridagi forma orqali arizangizni yuboring
                yoki to'g'ridan-to'g'ri biz bilan Telegram orqali bog'laning: <a href="https://t.me/Classmaster_admin" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:text-yellow-700 font-semibold">@Classmaster_admin</a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <AlertDialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <AlertDialogTitle className="text-2xl font-black text-center text-gray-900">
              ✅ Arizangiz muvaffaqiyatli yuborildi!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-gray-600 text-lg">
              Sizning arizangiz qabul qilindi. Tez orada operatorlarimiz siz bilan bog'lanishadi.
              <br />
              <br />
              <a 
                href="https://t.me/Classmaster_admin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-500 hover:to-yellow-700 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Telegram orqali bog'lanish
              </a>
            </AlertDialogDescription>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
