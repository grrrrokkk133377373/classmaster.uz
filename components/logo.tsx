"use client"
import { motion } from "framer-motion"

export default function Logo({ className = "", width = 150, height = 50 }) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="relative"
    >
      <div className="absolute -inset-1 bg-yellow-500 rounded-full blur-md opacity-70 animate-pulse-slow"></div>
      <div className="relative z-10 flex items-center">
        <span className="text-2xl font-bold text-[#1e2a3b] mr-1 font-montserrat">Class</span>
        <span className="text-2xl font-bold text-yellow-500 font-montserrat">Master</span>
      </div>
    </motion.div>
  )
}
