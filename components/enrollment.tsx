"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export default function Enrollment() {
  return (
    <section className="py-16 bg-white border-t border-gray-200">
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

          <motion.div
            className="flex flex-col sm:flex-row gap-4 items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Input type="text" placeholder="Ismingiz" className="flex-1" />
            <Input type="tel" placeholder="Telefon raqamingiz" className="flex-1" />
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-white w-full sm:w-auto">KURSGA YOZILISH</Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
