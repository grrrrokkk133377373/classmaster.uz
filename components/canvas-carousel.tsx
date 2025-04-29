"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface CanvasCarouselProps {
  currentSlide: number
}

export default function CanvasCarousel({ currentSlide }: CanvasCarouselProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const backgroundColorsRef = useRef<string[]>([
    "#FFCC00", // Yellow for slide 1
    "#1e2a3b", // Dark blue for slide 2
    "#3a1e3b", // Purple for slide 3
  ])

  class Particle {
    x: number
    y: number
    size: number
    speedX: number
    speedY: number
    color: string
    opacity: number
    maxSize: number
    growthSpeed: number
    growing: boolean

    constructor(canvas: HTMLCanvasElement) {
      this.x = Math.random() * canvas.width
      this.y = Math.random() * canvas.height
      this.size = Math.random() * 3 + 1
      this.maxSize = Math.random() * 7 + 3
      this.speedX = Math.random() * 2 - 1
      this.speedY = Math.random() * 2 - 1
      this.color = "#ffffff"
      this.opacity = Math.random() * 0.5 + 0.1
      this.growthSpeed = Math.random() * 0.1 + 0.05
      this.growing = Math.random() > 0.5
    }

    update(canvas: HTMLCanvasElement) {
      this.x += this.speedX
      this.y += this.speedY

      // Bounce off edges
      if (this.x > canvas.width) {
        this.x = canvas.width
        this.speedX *= -1
      } else if (this.x < 0) {
        this.x = 0
        this.speedX *= -1
      }

      if (this.y > canvas.height) {
        this.y = canvas.height
        this.speedY *= -1
      } else if (this.y < 0) {
        this.y = 0
        this.speedY *= -1
      }

      // Grow and shrink
      if (this.growing) {
        this.size += this.growthSpeed
        if (this.size >= this.maxSize) {
          this.growing = false
        }
      } else {
        this.size -= this.growthSpeed
        if (this.size <= 1) {
          this.growing = true
        }
      }
    }

    draw(ctx: CanvasRenderingContext2D) {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fillStyle = this.color
      ctx.globalAlpha = this.opacity
      ctx.fill()
      ctx.globalAlpha = 1
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    // Create particles
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 150; i++) {
        particlesRef.current.push(new Particle(canvas))
      }
    }

    // Animation variables
    let currentColorIndex = currentSlide
    let targetColorIndex = currentSlide
    let currentColor = backgroundColorsRef.current[currentColorIndex]
    let targetColor = backgroundColorsRef.current[targetColorIndex]
    let transitionProgress = 0
    const transitionSpeed = 0.02

    // Add gradient and pattern
    const createBackground = (ctx, canvas, color) => {
      // Create gradient
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width,
      )

      const colorObj = hexToRgb(color)
      if (!colorObj) return color

      // Make the center slightly lighter
      const r = Math.min(255, colorObj.r + 30)
      const g = Math.min(255, colorObj.g + 30)
      const b = Math.min(255, colorObj.b + 30)

      gradient.addColorStop(0, `rgb(${r}, ${g}, ${b})`)
      gradient.addColorStop(1, color)

      return gradient
    }

    // Animation function
    const animate = () => {
      if (!canvas || !ctx) return

      // Handle color transition
      if (targetColorIndex !== currentColorIndex || transitionProgress < 1) {
        transitionProgress += transitionSpeed
        if (transitionProgress >= 1) {
          currentColorIndex = targetColorIndex
          currentColor = backgroundColorsRef.current[currentColorIndex]
          transitionProgress = 0
        }
      }

      // Update target color when slide changes
      if (targetColorIndex !== currentSlide) {
        targetColorIndex = currentSlide
        targetColor = backgroundColorsRef.current[targetColorIndex]
        transitionProgress = 0
      }

      // Interpolate between colors during transition
      let displayColor = currentColor
      if (transitionProgress > 0 && transitionProgress < 1) {
        const startColor = hexToRgb(currentColor)
        const endColor = hexToRgb(targetColor)
        if (startColor && endColor) {
          const r = Math.floor(startColor.r + (endColor.r - startColor.r) * transitionProgress)
          const g = Math.floor(startColor.g + (endColor.g - startColor.g) * transitionProgress)
          const b = Math.floor(startColor.b + (endColor.b - startColor.b) * transitionProgress)
          displayColor = `rgb(${r}, ${g}, ${b})`
        }
      }

      // Clear canvas and set background
      const background = createBackground(ctx, canvas, displayColor)
      ctx.fillStyle = background
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add pattern overlay
      ctx.fillStyle = "rgba(255, 255, 255, 0.03)"
      for (let i = 0; i < canvas.width; i += 20) {
        for (let j = 0; j < canvas.height; j += 20) {
          if ((i + j) % 40 === 0) {
            ctx.fillRect(i, j, 10, 10)
          }
        }
      }

      // Draw and update particles
      particlesRef.current.forEach((particle) => {
        particle.update(canvas)
        particle.draw(ctx)
      })

      // Draw connections between particles
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)"
      ctx.lineWidth = 0.5
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x
          const dy = particlesRef.current[i].y - particlesRef.current[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y)
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y)
            ctx.stroke()
          }
        }
      }

      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [currentSlide])

  return (
    <motion.canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  )
}

// Helper function to convert hex color to RGB
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: Number.parseInt(result[1], 16),
        g: Number.parseInt(result[2], 16),
        b: Number.parseInt(result[3], 16),
      }
    : null
}
