"use client"

import { useEffect, useRef } from "react"

export default function CanvasBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        let animationFrameId: number
        let particles: Particle[] = []
        let width = window.innerWidth
        let height = window.innerHeight

        // Mouse position
        const mouse = { x: width / 2, y: height / 2 }
        let isMouseMoving = false
        let mouseTimer: NodeJS.Timeout

        class Particle {
            x: number
            y: number
            vx: number
            vy: number
            size: number
            color: string
            baseX: number
            baseY: number
            density: number

            constructor() {
                this.x = Math.random() * width
                this.y = Math.random() * height
                this.baseX = this.x
                this.baseY = this.y
                this.vx = (Math.random() - 0.5) * 1
                this.vy = (Math.random() - 0.5) * 1
                this.size = Math.random() * 3 + 1
                this.density = (Math.random() * 30) + 1
                // Blue/Purple/Cyan theme colors
                const colors = ["rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.5)", "rgba(6, 182, 212, 0.5)"]
                this.color = colors[Math.floor(Math.random() * colors.length)]
            }

            update() {
                // Mouse interaction - "Swimming" effect
                const dx = mouse.x - this.x
                const dy = mouse.y - this.y
                const distance = Math.sqrt(dx * dx + dy * dy)
                const forceDirectionX = dx / distance
                const forceDirectionY = dy / distance
                const maxDistance = 250

                // Particles are attracted to mouse but swirl around it
                if (distance < maxDistance) {
                    const force = (maxDistance - distance) / maxDistance
                    const directionX = forceDirectionX * force * this.density
                    const directionY = forceDirectionY * force * this.density

                    this.vx += directionX * 0.05
                    this.vy += directionY * 0.05
                }

                // Friction to slow them down
                this.vx *= 0.95
                this.vy *= 0.95

                // Constant gentle movement if not influenced by mouse
                if (Math.abs(this.vx) < 0.1 && Math.abs(this.vy) < 0.1) {
                    this.vx += (Math.random() - 0.5) * 0.2
                    this.vy += (Math.random() - 0.5) * 0.2
                }

                this.x += this.vx
                this.y += this.vy

                // Wrap around screen
                if (this.x < 0) this.x = width
                if (this.x > width) this.x = 0
                if (this.y < 0) this.y = height
                if (this.y > height) this.y = 0
            }

            draw() {
                if (!ctx) return
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                ctx.fillStyle = this.color
                ctx.fill()
            }
        }

        const init = () => {
            width = window.innerWidth
            height = window.innerHeight
            canvas.width = width
            canvas.height = height
            particles = []
            // Increase particle count for better effect
            const particleCount = width < 768 ? 60 : 120
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle())
            }
        }

        const animate = () => {
            if (!ctx) return
            ctx.clearRect(0, 0, width, height)

            particles.forEach(particle => {
                particle.update()
                particle.draw()
            })

            // Draw connections
            particles.forEach((a, index) => {
                for (let i = index + 1; i < particles.length; i++) {
                    const b = particles[i]
                    const dx = a.x - b.x
                    const dy = a.y - b.y
                    const distance = Math.sqrt(dx * dx + dy * dy)

                    if (distance < 100) {
                        const opacity = 1 - distance / 100
                        ctx.strokeStyle = `rgba(100, 116, 139, ${opacity * 0.15})`
                        ctx.lineWidth = 1
                        ctx.beginPath()
                        ctx.moveTo(a.x, a.y)
                        ctx.lineTo(b.x, b.y)
                        ctx.stroke()
                    }
                }
            })

            animationFrameId = requestAnimationFrame(animate)
        }

        const handleResize = () => {
            init()
        }

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX
            mouse.y = e.clientY
            isMouseMoving = true
            clearTimeout(mouseTimer)
            mouseTimer = setTimeout(() => {
                isMouseMoving = false
            }, 100)
        }

        window.addEventListener("resize", handleResize)
        window.addEventListener("mousemove", handleMouseMove)

        init()
        animate()

        return () => {
            window.removeEventListener("resize", handleResize)
            window.removeEventListener("mousemove", handleMouseMove)
            cancelAnimationFrame(animationFrameId)
            clearTimeout(mouseTimer)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-20 pointer-events-none"
        />
    )
}
