"use client"

import { motion } from "framer-motion"
import { BarChart, Book, Globe, School } from "lucide-react"

const features = [
  { name: "Ingliz", icon: Globe, description: "Xalqaro standartlar asosida ingliz tilini o'rganing." },
  { name: "Rus", icon: Book, description: "Rus tilini professional darajada o'zlashtiring." },
  { name: "Ona tili", icon: Book, description: "Ona tili va adabiyotidan mukammal bilimlar." },
  { name: "Matematika", icon: BarChart, description: "Aniq fanlar sirlarini biz bilan o'rganing." },
  { name: "Prezident maktabi", icon: School, description: "Prezident maktablariga kafolatli tayyorlov." },
]

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="text-3xl font-bold text-gray-800">Bizning kurslarimiz</h2>
            <p className="text-gray-500 mt-2">Siz uchun maxsus ishlab chiqilgan o'quv dasturlari</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              className="p-8 bg-gray-50 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center mb-4">
                <div className="bg-yellow-100 p-3 rounded-full mr-4">
                    <feature.icon className="h-6 w-6 text-yellow-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{feature.name}</h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
