"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export default function Enrollment() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // This is a simplified version of the previous logic
    // A full implementation would require state for loading/toast etc.
    // For now, it will log to the console.
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name')
    const phone = formData.get('phone')
    console.log({ name, phone });

    try {
        const response = await fetch('https://backend.classmaster.uz/ariza-yuborish', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, phone }),
        });
        if(response.ok) {
            alert('Ariza muvaffaqiyatli yuborildi!');
            e.currentTarget.reset();
        } else {
            alert('Xatolik yuz berdi!');
        }
    } catch (error) {
        alert('Server bilan boglanishda xatolik!');
    }
  }

  return (
    <section id="enrollment-form" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 border border-gray-100">
          <motion.div
            className="flex items-center justify-center mb-6"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <div className="bg-yellow-100 p-4 rounded-full">
              <Mail className="h-8 w-8 text-yellow-500" />
            </div>
          </motion.div>

          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-2 text-[#1e2a3b]">Kurslarimizga yozilishni xohlaysizmi?</h2>
            <p className="text-gray-600">Ingliz tili biz bilan oson!</p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Input name="name" type="text" placeholder="Ismingiz" className="flex-1" required />
            <Input name="phone" type="tel" placeholder="Telefon raqamingiz" className="flex-1" required />
            <Button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-white w-full sm:w-auto px-8">KURSGA YOZILISH</Button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
