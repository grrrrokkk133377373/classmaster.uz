"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Play } from "lucide-react"

const successStories = [
  {
    image: "/proud-ielts-graduate.png",
    title: "G'ururli bitiruvchimiz",
    description: "Bizning o'quvchimiz IELTS imtihonidan a'lo natija ko'rsatdi.",
    category: "Natijalar"
  },
  {
    image: "/successful-student-ielts.png",
    title: "Muvaffaqiyatli talaba",
    description: "Yana bir o'quvchimiz yuqori ball bilan talabalikka tavsiya etildi.",
    category: "Natijalar"
  },
  {
    image: "/vibrant-language-launch.png",
    title: "Yangi guruhlarga qabul",
    description: "Ingliz tili bo'yicha yangi guruhlarga qabul boshlandi. Shoshiling!",
    category: "Yangiliklar"
  },
]

export default function StudentResults() {
  const [activeTab, setActiveTab] = useState(0)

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
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-800">Muvaffaqiyat</h2>
          <p className="text-yellow-500 font-semibold text-xl">Bizning o'quvchilar va yangiliklarimiz</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative h-56 w-full">
                <Image src={story.image} alt={story.title} layout="fill" objectFit="cover" />
              </div>
              <div className="p-6">
                <p className="text-sm text-yellow-500 font-semibold mb-2">{story.category}</p>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{story.title}</h3>
                <p className="text-gray-600">{story.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
