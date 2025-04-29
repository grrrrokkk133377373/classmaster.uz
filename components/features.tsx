"use client"

import { motion } from "framer-motion"
import { GraduationCap, MapPin, Users, Building } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: <GraduationCap className="h-12 w-12 text-yellow-500" />,
      title: "Sifatli Ta'lim",
      description: "Markazimizda innovatsion metodikalarga asoslangan sifatli ta'lim berishadi.",
    },
    {
      icon: <MapPin className="h-12 w-12 text-yellow-500" />,
      title: "Qulay Manzil",
      description: "O'quv Markazimiz Urganch shahar, Xorazm Baliq Ta'omlari va Visol to'yxonasi oralig'ida joylashgan",
    },
    {
      icon: <Users className="h-12 w-12 text-yellow-500" />,
      title: "Tajribali ustozlar",
      description: "Markazimizda viloyatning eng tajribali o'qituvchilar dars beradi",
    },
    {
      icon: <Building className="h-12 w-12 text-yellow-500" />,
      title: "Zamonaviylik",
      description: "Biz ta'lim jarayonida eng so'nggi metodlardan foydalanmiz.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-lg hover:shadow-lg transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-[#1e2a3b]">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
