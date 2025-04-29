"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Play } from "lucide-react"

export default function StudentResults() {
  const [activeTab, setActiveTab] = useState(0)

  const students = [
    {
      name: "Khajiev Khumoyun",
      scores: {
        listening: 6.5,
        reading: 6.0,
        writing: 5.5,
        speaking: 5.0,
      },
      image: "/successful-student-ielts.png",
    },
    {
      name: "Hasanboyeva Farangiz",
      scores: {
        listening: 9.0,
        reading: 8.0,
        writing: 7.0,
        speaking: 7.0,
      },
      image: "/placeholder.svg?key=sjkn5",
    },
    {
      name: "Kadirova Ozoda",
      scores: {
        listening: 7.5,
        reading: 7.0,
        writing: 6.0,
        speaking: 6.5,
      },
      image: "/proud-ielts-graduate.png",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-2 text-[#1e2a3b]">MUVAFFAQIYAT</h2>
          <h3 className="text-4xl font-bold mb-4 text-yellow-500">Bizning o'quvchilar</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            CLASSMASTER - bilan Maqsadingiz aniq bo'lsa, unga albatta erishasiz! Inson bir maqsadni o'z oldiga qo'yar
            ekan, bu maqsadga erishish yo'lida undan faqat harakat talab qilinadi.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {students.map((student, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
            >
              <div className="relative">
                <Image
                  src={student.image || "/placeholder.svg"}
                  alt={student.name}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-xl font-bold">{student.name}</h3>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <button className="bg-yellow-500 rounded-full p-4 text-white hover:bg-yellow-600 transition-colors">
                    <Play className="h-6 w-6" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-gray-600">Listening:</p>
                    <p className="text-xl font-bold text-[#1e2a3b]">{student.scores.listening}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-600">Reading:</p>
                    <p className="text-xl font-bold text-[#1e2a3b]">{student.scores.reading}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-600">Writing:</p>
                    <p className="text-xl font-bold text-[#1e2a3b]">{student.scores.writing}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-600">Speaking:</p>
                    <p className="text-xl font-bold text-[#1e2a3b]">{student.scores.speaking}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
