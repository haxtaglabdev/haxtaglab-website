import { useEffect, useRef } from 'react'

type Node = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  pulseSpeed: number
  pulsePhase: number
  isBright: boolean
}

type Particle = {
  fromNode: number
  toNode: number
  progress: number
  speed: number
}

export function NetworkMeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = 0
    let height = 0
    let nodes: Node[] = []
    let particles: Particle[] = []
    const connectionDistance = 180
    const maxConnections = 7

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas!.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function createNodes() {
      const isMobile = width < 768
      const count = isMobile ? 50 : width < 1024 ? 80 : 140
      nodes = []

      for (let i = 0; i < count; i++) {
        // Weighted distribution: ~72% of nodes in right 62% of canvas
        let x: number
        if (Math.random() < 0.72) {
          x = width * 0.38 + Math.random() * width * 0.62
        } else {
          x = Math.random() * width * 0.42
        }

        const isRight = x > width * 0.45
        const isBright = Math.random() < (isRight ? 0.22 : 0.08)
        nodes.push({
          x,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: isBright
            ? 1.5 + Math.random() * 2
            : 0.8 + Math.random() * 1.2,
          opacity: isRight
            ? 0.25 + Math.random() * 0.55
            : 0.15 + Math.random() * 0.4,
          pulseSpeed: 0.005 + Math.random() * 0.015,
          pulsePhase: Math.random() * Math.PI * 2,
          isBright,
        })
      }

      // Create traveling particles — more on the right side
      particles = []
      const particleCount = isMobile ? 5 : 14
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          fromNode: Math.floor(Math.random() * count),
          toNode: Math.floor(Math.random() * count),
          progress: Math.random(),
          speed: 0.002 + Math.random() * 0.004,
        })
      }
    }

    function drawConnection(
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      opacity: number
    ) {
      ctx!.beginPath()
      ctx!.moveTo(x1, y1)
      ctx!.lineTo(x2, y2)
      ctx!.strokeStyle = `rgba(8, 200, 240, ${opacity * 0.25})`
      ctx!.lineWidth = 0.6
      ctx!.stroke()
    }

    function drawNode(node: Node, time: number) {
      const pulse = Math.sin(time * node.pulseSpeed + node.pulsePhase)
      const currentOpacity =
        node.opacity + pulse * 0.15 * (node.isBright ? 1.5 : 1)
      const currentRadius = node.radius + pulse * 0.4

      // Glow for bright nodes
      if (node.isBright) {
        const gradient = ctx!.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          currentRadius * 6
        )
        gradient.addColorStop(0, `rgba(8, 200, 240, ${currentOpacity * 0.4})`)
        gradient.addColorStop(1, 'rgba(8, 200, 240, 0)')
        ctx!.beginPath()
        ctx!.arc(node.x, node.y, currentRadius * 6, 0, Math.PI * 2)
        ctx!.fillStyle = gradient
        ctx!.fill()
      }

      // Node dot
      ctx!.beginPath()
      ctx!.arc(node.x, node.y, currentRadius, 0, Math.PI * 2)
      ctx!.fillStyle = node.isBright
        ? `rgba(8, 200, 240, ${currentOpacity})`
        : `rgba(100, 160, 255, ${currentOpacity * 0.7})`
      ctx!.fill()
    }

    function drawParticle(particle: Particle) {
      if (
        particle.fromNode >= nodes.length ||
        particle.toNode >= nodes.length
      ) {
        return
      }
      const from = nodes[particle.fromNode]
      const to = nodes[particle.toNode]
      const x = from.x + (to.x - from.x) * particle.progress
      const y = from.y + (to.y - from.y) * particle.progress

      const gradient = ctx!.createRadialGradient(x, y, 0, x, y, 4)
      gradient.addColorStop(0, 'rgba(8, 200, 240, 0.9)')
      gradient.addColorStop(1, 'rgba(8, 200, 240, 0)')
      ctx!.beginPath()
      ctx!.arc(x, y, 4, 0, Math.PI * 2)
      ctx!.fillStyle = gradient
      ctx!.fill()
    }

    let startTime = performance.now()

    function animate(now: number) {
      const time = now - startTime

      ctx!.clearRect(0, 0, width, height)

      if (!prefersReducedMotion) {
        // Update node positions
        for (const node of nodes) {
          node.x += node.vx
          node.y += node.vy

          if (node.x < 0 || node.x > width) node.vx *= -1
          if (node.y < 0 || node.y > height) node.vy *= -1

          node.x = Math.max(0, Math.min(width, node.x))
          node.y = Math.max(0, Math.min(height, node.y))
        }

        // Update particles
        for (const particle of particles) {
          particle.progress += particle.speed
          if (particle.progress >= 1) {
            particle.progress = 0
            particle.fromNode = particle.toNode
            particle.toNode = Math.floor(Math.random() * nodes.length)
          }
        }
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        let connections = 0
        for (let j = i + 1; j < nodes.length; j++) {
          if (connections >= maxConnections) break
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < connectionDistance) {
            const opacity = 1 - dist / connectionDistance
            drawConnection(
              nodes[i].x,
              nodes[i].y,
              nodes[j].x,
              nodes[j].y,
              opacity
            )
            connections++
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        drawNode(node, time)
      }

      // Draw particles
      if (!prefersReducedMotion) {
        for (const particle of particles) {
          drawParticle(particle)
        }
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    resize()
    createNodes()
    startTime = performance.now()

    if (prefersReducedMotion) {
      // Draw static frame
      animate(performance.now())
      cancelAnimationFrame(animationRef.current)
    } else {
      animationRef.current = requestAnimationFrame(animate)
    }

    const onResize = () => {
      resize()
      createNodes()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
