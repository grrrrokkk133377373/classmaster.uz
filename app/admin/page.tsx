"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Cookies from 'js-cookie'

export default function AdminLoginPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get('username')
    const password = formData.get('password')

    setLoading(true)
    try {
      const response = await fetch('https://backend.classmaster.uz/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password }),
      })

      const data = await response.json()

      if (response.ok && data.token) {
        Cookies.set('admin_token', data.token, { expires: 1/24, secure: true, sameSite: 'strict' })
        toast({
          title: "Muvaffaqiyatli!",
          description: "Admin panelga xush kelibsiz.",
        })
        router.push('/admin/dashboard')
      } else {
        throw new Error(data.message || 'Login yoki parol xato')
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Xatolik!",
        description: error instanceof Error ? error.message : "Tizimga kirishda xatolik.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <div className="mb-8 text-center">
        <Image
          src="/logo.png"
          alt="ClassMaster"
          width={150}
          height={60}
          className="mx-auto"
        />
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Admin Panel</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="username">Username</label>
              <Input
                id="username"
                name="username"
                type="text"
                required
                placeholder="admin"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="password">Parol</label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Kirilmoqda..." : "Kirish"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
} 