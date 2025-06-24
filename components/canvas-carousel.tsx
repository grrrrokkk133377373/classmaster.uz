"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface CanvasCarouselProps {
  currentSlide: number
}

export default function CanvasCarousel({ currentSlide }: CanvasCarouselProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const shapesRef = useRef<Shape[]>([])
  const mouseRef = useRef({ x: 0, y: 0, active: false })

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
      this.size = Math.random() * 2 + 0.5
      this.maxSize = Math.random() * 4 + 2
      this.speedX = Math.random() * 0.5 - 0.25
      this.speedY = Math.random() * 0.5 - 0.25
      this.color = "#ffffff"
      this.opacity = Math.random() * 0.3 + 0.1
      this.growthSpeed = Math.random() * 0.05 + 0.02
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
        if (this.size <= 0.5) {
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

  class Shape {
    x: number
    y: number
    size: number
    speedX: number
    speedY: number
    rotation: number
    rotationSpeed: number
    type: 'circle' | 'square' | 'triangle'
    color: string
    opacity: number

    constructor(canvas: HTMLCanvasElement) {
      this.x = Math.random() * canvas.width
      this.y = Math.random() * canvas.height
      this.size = Math.random() * 60 + 20
      this.speedX = Math.random() * 0.3 - 0.15
      this.speedY = Math.random() * 0.3 - 0.15
      this.rotation = Math.random() * Math.PI * 2
      this.rotationSpeed = (Math.random() - 0.5) * 0.02
      this.type = ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'triangle'
      this.color = `hsl(${Math.random() * 60 + 200}, 70%, 60%)`
      this.opacity = Math.random() * 0.1 + 0.05
    }

    update(canvas: HTMLCanvasElement) {
      this.x += this.speedX
      this.y += this.speedY
      this.rotation += this.rotationSpeed

      // Bounce off edges
      if (this.x > canvas.width + this.size) this.x = -this.size
      else if (this.x < -this.size) this.x = canvas.width + this.size

      if (this.y > canvas.height + this.size) this.y = -this.size
      else if (this.y < -this.size) this.y = canvas.height + this.size
    }

    draw(ctx: CanvasRenderingContext2D) {
      ctx.save()
      ctx.translate(this.x, this.y)
      ctx.rotate(this.rotation)
      ctx.globalAlpha = this.opacity
      ctx.fillStyle = this.color

      switch (this.type) {
        case 'circle':
          ctx.beginPath()
          ctx.arc(0, 0, this.size, 0, Math.PI * 2)
          ctx.fill()
          break
        case 'square':
          ctx.fillRect(-this.size, -this.size, this.size * 2, this.size * 2)
          break
        case 'triangle':
          ctx.beginPath()
          ctx.moveTo(0, -this.size)
          ctx.lineTo(-this.size, this.size)
          ctx.lineTo(this.size, this.size)
          ctx.closePath()
          ctx.fill()
          break
      }

      ctx.restore()
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size to full document height
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = Math.max(window.innerHeight, document.body.scrollHeight)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    // Mouse move interactivity
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
      mouseRef.current.active = true
    }
    const handleMouseLeave = () => {
      mouseRef.current.active = false
    }
    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("mouseleave", handleMouseLeave)

    // Create particles
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 100; i++) {
        particlesRef.current.push(new Particle(canvas))
      }
    }

    // Create floating shapes
    if (shapesRef.current.length === 0) {
      for (let i = 0; i < 8; i++) {
        shapesRef.current.push(new Shape(canvas))
      }
    }

    // Animation function
    const animate = () => {
      if (!canvas || !ctx) return

      // Create beautiful gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, "#0f172a") // Dark blue
      gradient.addColorStop(0.3, "#1e293b") // Slate
      gradient.addColorStop(0.7, "#334155") // Slate 700
      gradient.addColorStop(1, "#475569") // Slate 600

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add subtle radial gradient overlay
      const radialGradient = ctx.createRadialGradient(
        canvas.width * 0.7, canvas.height * 0.3, 0,
        canvas.width * 0.7, canvas.height * 0.3, canvas.width * 0.8
      )
      radialGradient.addColorStop(0, "rgba(59, 130, 246, 0.1)") // Blue
      radialGradient.addColorStop(1, "rgba(59, 130, 246, 0)")

      ctx.fillStyle = radialGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw floating shapes
      shapesRef.current.forEach((shape) => {
        shape.update(canvas)
        shape.draw(ctx)
      })

      // Draw and update particles
      particlesRef.current.forEach((particle) => {
        particle.update(canvas)
        particle.draw(ctx)
      })

      // Interactivity: highlight particles near mouse
      if (mouseRef.current.active) {
        particlesRef.current.forEach((particle) => {
          const dx = particle.x - mouseRef.current.x
          const dy = particle.y - mouseRef.current.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2)
            ctx.strokeStyle = "rgba(59, 130, 246, 0.3)"
            ctx.lineWidth = 1.5
            ctx.stroke()
          }
        })
      }

      // Draw connections between particles
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)"
      ctx.lineWidth = 0.5
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x
          const dy = particlesRef.current[i].y - particlesRef.current[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 80) {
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
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("mouseleave", handleMouseLeave)
      cancelAnimationFrame(animationId)
    }
  }, [currentSlide])

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  )
}
