"use client"

import { motion } from "framer-motion"
import { Users, BookOpen, UserCheck, Award, Briefcase } from "lucide-react"

const stats = [
  { value: "35+", label: "Samarali kurslar", icon: BookOpen },
  { value: "726+", label: "Maqsadli talabalar", icon: Users },
  { value: "25+", label: "Ustozlar", icon: UserCheck },
  { value: "165+", label: "Academic supports", icon: Award },
  { value: "171+", label: "Masterklasslar", icon: Briefcase },
]

const StatCard = ({ icon: Icon, value, label, index }) => (
  <motion.div
    className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    <div className="flex justify-center mb-4">
      <div className="bg-yellow-100 p-4 rounded-full">
        <Icon className="h-8 w-8 text-yellow-500" />
      </div>
    </div>
    <h3 className="text-4xl font-bold text-gray-800">{value}</h3>
    <p className="text-gray-500 mt-2">{label}</p>
  </motion.div>
)

export default function Statistics() {
  return (
    <section id="statistics" className="py-20 bg-yellow-400">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-800">ClassMaster o'quv markazi haqida muhim faktlar</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
