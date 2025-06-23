"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { PhoneInput } from "@/components/ui/phone-input"
import { Phone, User } from "lucide-react"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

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
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
            <div className="mb-8 text-center">
                <a href="/">
                    <Image
                    src="https://classmaster.netlify.app/front/img/logo_white.png"
                    alt="ClassMaster"
                    width={150}
                    height={60}
                    className="mx-auto"
                    />
                </a>
            </div>
            <Card className="w-full max-w-md shadow-lg border border-gray-200">
                <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">Kursga Yozilish</CardTitle>
                <p className="text-center text-gray-500 text-sm pt-2">Ma'lumotlaringizni qoldiring va biz siz bilan bog'lanamiz.</p>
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
                    {loading ? "Yuborilmoqda..." : "Yuborish"}
                    </Button>
                </form>
                </CardContent>
            </Card>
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