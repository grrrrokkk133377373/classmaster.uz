"use client"

import { Send } from "lucide-react"
import { motion } from "framer-motion"

export default function TelegramFloat() {
    return (
        <motion.a
            href="https://t.me/classmaster95"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-[90] flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-[#229ED9] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
            <Send className="w-6 h-6" />
            <span className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Bizga yozing
            </span>
        </motion.a>
    )
}
