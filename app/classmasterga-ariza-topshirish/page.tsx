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
import { Phone, User, MapPin, GraduationCap, Clock, BookOpen, Users } from "lucide-react"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Head from "next/head"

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
      <Head>
        <title>ClassMasterga Ariza Topshirish - Qabulga Yozilish | ClassMaster.uz</title>
        <meta name="description" content="ClassMaster - Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi o'quv markaziga ariza topshirish. Ingliz tili, IT, dasturlash, matematika, fizika, kimyo kurslariga qabulga yozilish." />
        <meta name="keywords" content="classmasterga ariza, classmaster qabulga topshirish, To'rtko'l ta'lim, qoraqalpog'iston o'quv markazi, ingliz tili kursi, IT kurslar, dasturlash" />
        <link rel="canonical" href="https://classmaster.uz/classmasterga-ariza-topshirish" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="text-center">
              <a href="/">
                <Image
                  src="https://classmaster.netlify.app/front/img/logo_white.png"
                  alt="ClassMaster - Qoraqalpog'iston Respublikasi To'rtko'l Tumani"
                  width={150}
                  height={60}
                  className="mx-auto"
                />
              </a>
              <h1 className="text-3xl font-bold text-gray-900 mt-4">
                ClassMasterga Ariza Topshirish
              </h1>
              <p className="text-gray-600 mt-2">
                Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi ilg'or o'quv markaz
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Application Form */}
            <div>
              <Card className="shadow-lg border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-center">Kursga Yozilish</CardTitle>
                  <p className="text-center text-gray-500 text-sm pt-2">
                    Ma'lumotlaringizni qoldiring va biz siz bilan bog'lanamiz
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <label htmlFor="name" className="font-medium text-gray-700">Ism Familiya</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="To'liq ismingizni kiriting"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="pl-11 h-12 bg-gray-100 rounded-md border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-0"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="font-medium text-gray-700">Fan</label>
                      <div className="relative">
                        <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Select value={selectedSubject} onValueChange={(value) => {
                          setSelectedSubject(value);
                          setSelectedTeacher(""); // Reset teacher when subject changes
                        }}>
                          <SelectTrigger className="pl-11 h-12 bg-gray-100 rounded-md border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-0">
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
                      <label htmlFor="teacher" className="font-medium text-gray-700">Ustoz</label>
                      <div className="relative">
                        <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Select
                          value={selectedTeacher}
                          onValueChange={setSelectedTeacher}
                          disabled={!selectedSubject}
                        >
                          <SelectTrigger className="pl-11 h-12 bg-gray-100 rounded-md border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-0">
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
                      <label htmlFor="phone" className="font-medium text-gray-700">Telefon Raqam</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <PhoneInput
                          id="phone"
                          required
                          placeholder='+998 (XX) XXX-XX-XX'
                          value={phone}
                          onAccept={(value) => setPhone(String(value))}
                          className="pl-11 h-12 bg-gray-100 rounded-md border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus-visible:ring-0"
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full h-12 bg-yellow-500 text-black font-bold hover:bg-yellow-600 text-base" disabled={loading}>
                      {loading ? "Yuborilmoqda..." : "ClassMasterga Ariza Yuborish"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Information Section */}
            <div className="space-y-6">
              <Card className="shadow-lg border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-yellow-500" />
                    Manzil va Bog'lanish
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-700">
                    <strong>Manzil:</strong> Qoraqalpog'iston Respublikasi To'rtko'l tumani
                  </p>
                  <p className="text-gray-700">
                    <strong>Telefon:</strong> +998 95 899 55 00
                  </p>
                  <p className="text-gray-700">
                    <strong>Email:</strong> info@classmaster.uz
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-yellow-500" />
                    Ta'lim Kurslari
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Ingliz tili</li>
                    <li>• Rus tili</li>
                    <li>• Nemis tili</li>
                    <li>• Turk tili</li>
                    <li>• Xitoy tili</li>
                    <li>• Matematika</li>
                    <li>• Boshlangich ta'lim</li>
                    <li>• Dasturlash</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-lg border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <Clock className="h-5 w-5 text-yellow-500" />
                    Ish Vaqti
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-700">
                  <p><strong>Dushanba - Shanba:</strong> 09:00 - 18:00</p>
                  <p><strong>Yakshanba:</strong> 10:00 - 16:00</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* SEO Content */}
          <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ClassMaster - To'rtko'l Tumanidagi Eng Yaxshi Ta'lim Markazi
            </h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 mb-4">
                ClassMaster - Qoraqalpog'iston Respublikasi To'rtko'l tumanidagi ilg'or o'quv markaz bo'lib,
                talabalar va o'quvchilarga sifatli ta'lim berish maqsadida tashkil etilgan.
                Bizning markazda ingliz tili, IT va dasturlash, matematika, fizika, kimyo kabi
                muhim fanlar bo'yicha professional o'qituvchilar tomonidan darslar o'tiladi.
              </p>
              <p className="text-gray-700 mb-4">
                ClassMasterga ariza topshirish orqali siz kurslarimizga ro'yxatdan o'tishingiz va
                kelajak kasblariga tayyorlashingiz mumkin. To'rtko'l tumanidagi eng yaxshi
                ta'lim markazlaridan biri - ClassMaster.
              </p>
              <p className="text-gray-700">
                Qabulga topshirish uchun yuqoridagi forma orqali arizangizni yuboring
                yoki to'g'ridan-to'g'ri biz bilan bog'laning. ClassMaster.uz - sizning kelajagingiz uchun!
              </p>
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={showSuccessModal}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>✅ Arizangiz bordi!</AlertDialogTitle>
            <AlertDialogDescription>
              Sizning arizangiz muvaffaqiyatli qabul qilindi. Tez orada operatorlarimiz siz bilan bog'lanishadi.
            </AlertDialogDescription>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}