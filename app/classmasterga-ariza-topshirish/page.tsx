"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { PhoneInput } from "@/components/ui/phone-input"
import { Phone, User, MapPin, GraduationCap, Clock } from "lucide-react"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Head from "next/head"

export default function ApplicationPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setLoading(true)
    try {
      
      const response = await fetch('https://backend.classmaster.uz/ariza-yuborish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || "Server bilan bog'lanishda xatolik yuz berdi.")
      }
      
      setName("");
      setPhone("");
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
        <meta name="description" content="ClassMaster - Qoraqalpog'iston Respublikasi Turtkul tumanidagi o'quv markaziga ariza topshirish. Ingliz tili, IT, dasturlash, matematika, fizika, kimyo kurslariga qabulga yozilish." />
        <meta name="keywords" content="classmasterga ariza, classmaster qabulga topshirish, turtkul ta'lim, qoraqalpog'iston o'quv markazi, ingliz tili kursi, IT kurslar, dasturlash" />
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
                  alt="ClassMaster - Qoraqalpog'iston Respublikasi Turtkul Tumani"
                  width={150}
                  height={60}
                  className="mx-auto"
                />
              </a>
              <h1 className="text-3xl font-bold text-gray-900 mt-4">
                ClassMasterga Ariza Topshirish
              </h1>
              <p className="text-gray-600 mt-2">
                Qoraqalpog'iston Respublikasi Turtkul tumanidagi ilg'or o'quv markaz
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
                    <strong>Manzil:</strong> Qoraqalpog'iston Respublikasi Turtkul tumani
                  </p>
                  <p className="text-gray-700">
                    <strong>Telefon:</strong> +998 33 532 55 00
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
                    <li>• Ingliz tili kurslari</li>
                    <li>• IT va dasturlash</li>
                    <li>• Matematika</li>
                    <li>• Fizika</li>
                    <li>• Kimyo</li>
                    <li>• Kelajak kasblari</li>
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
              ClassMaster - Turtkul Tumanidagi Eng Yaxshi Ta'lim Markazi
            </h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 mb-4">
                ClassMaster - Qoraqalpog'iston Respublikasi Turtkul tumanidagi ilg'or o'quv markaz bo'lib, 
                talabalar va o'quvchilarga sifatli ta'lim berish maqsadida tashkil etilgan. 
                Bizning markazda ingliz tili, IT va dasturlash, matematika, fizika, kimyo kabi 
                muhim fanlar bo'yicha professional o'qituvchilar tomonidan darslar o'tiladi.
              </p>
              <p className="text-gray-700 mb-4">
                ClassMasterga ariza topshirish orqali siz kurslarimizga ro'yxatdan o'tishingiz va 
                kelajak kasblariga tayyorlashingiz mumkin. Turtkul tumanidagi eng yaxshi 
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