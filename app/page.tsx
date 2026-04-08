"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {
  GraduationCap, Code, Globe, Star, Award,
  Users, Layers, Sparkles, ArrowRight, CheckCircle2,
  Zap, Shield, Heart, Rocket, BookOpen, Target
} from "lucide-react"

export default function Home() {

  useEffect(() => {
    window.location.href = "https://educationcrm.uz"
  }, [])

  return (
    <div className="flex flex-col min-h-screen bg-white overflow-hidden">
    </div>
  )
}
