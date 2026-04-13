import { useEffect, useRef } from 'react'
import './RbgsKernelAnimation.css'

export function RbgsKernelAnimation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let rafId = 0
    let cancelled = false

    ;(function () {
      const ctx = canvas.getContext('2d', { alpha: true })
      if (!ctx) return

      const W = 480
      const H = 480
      canvas.width = W
      canvas.height = H

      const cx = W / 2
      const cy = H / 2

      const GOLD = '#c8932a'
      const GOLD2 = '#e8c060'
      const BLUE = '#378ADD'
      const TEAL = '#1D9E75'
      const VIOLET = '#a78bfa'
      const COLORS = [GOLD, BLUE, TEAL, VIOLET]

      /** Phase 1 : frames 1–200 · Phase 2 : 201–300 · Phase 3 : 301+ */
      const PHASE1_LAST = 200
      const PHASE2_LAST = 300
      const TRAIL_MAX = 16

      let frame = 0

      function lerp(a, b, t) {
        return a + (b - a) * t
      }

      function easeInOut(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      }

      /** Position sur l’orbite elliptique inclinée */
      function getOrbitXY(p) {
        const rx = p.orbitRadius
        const ry = p.orbitRadius * 0.34
        const a = p.orbitAngle
        const lx = Math.cos(a) * rx
        const ly = Math.sin(a) * ry
        return {
          x: cx + lx * Math.cos(p.tilt) - ly * Math.sin(p.tilt),
          y: cy + lx * Math.sin(p.tilt) + ly * Math.cos(p.tilt),
        }
      }

      const particles = Array.from({ length: 45 }, (_, i) => {
        const angle = Math.random() * Math.PI * 2
        const dist = 50 + Math.random() * 170
        return {
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist,
          vx: (Math.random() - 0.5) * 3.2,
          vy: (Math.random() - 0.5) * 3.2,
          trail: [],
          orbitRadius: 52 + (i % 4) * 36 + Math.random() * 28,
          orbitAngle: Math.random() * Math.PI * 2,
          orbitSpeed: 0.014 + Math.random() * 0.016 * (Math.random() < 0.5 ? 1 : -1),
          tilt: (i % 3) * (Math.PI / 3),
          size: 1.4 + Math.random() * 2.2,
          color: COLORS[i % 4],
          alpha: 0.45 + Math.random() * 0.5,
          c2x: 0,
          c2y: 0,
          phase2Captured: false,
        }
      })

      const rings = [
        { rx: 88, ry: 28, tilt: 0, speed: 0.011, color: GOLD },
        { rx: 82, ry: 26, tilt: Math.PI / 3, speed: -0.009, color: BLUE },
        { rx: 86, ry: 24, tilt: (Math.PI * 2) / 3, speed: 0.008, color: TEAL },
      ]

      function pushTrail(p) {
        p.trail.push({ x: p.x, y: p.y })
        while (p.trail.length > TRAIL_MAX) p.trail.shift()
      }

      function drawParticle(p) {
        for (let i = 0; i < p.trail.length; i++) {
          const tt = p.trail.length > 1 ? i / (p.trail.length - 1) : 0
          ctx.beginPath()
          ctx.arc(p.trail[i].x, p.trail[i].y, p.size * 0.45 * (0.2 + tt * 0.8), 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = tt * 0.22 * p.alpha
          ctx.fill()
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.8)
        g.addColorStop(0, p.color + '55')
        g.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 2.8, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.globalAlpha = 0.28
        ctx.fill()
        ctx.globalAlpha = 1
      }

      function drawRing(ring, alphaMul) {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(ring.tilt)
        ctx.beginPath()
        for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) {
          const px = Math.cos(a) * ring.rx
          const py = Math.sin(a) * ring.ry
          if (a === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.globalAlpha = alphaMul * 0.4
        ctx.strokeStyle = ring.color
        ctx.lineWidth = 0.7
        ctx.stroke()
        ctx.restore()
      }

      function drawLogo(logoAlpha) {
        ctx.save()
        ctx.globalAlpha = logoAlpha
        ctx.translate(cx, cy)
        ctx.beginPath()
        ctx.arc(0, 0, 22, 0, Math.PI * 2)
        ctx.strokeStyle = GOLD
        ctx.lineWidth = 1.5
        ctx.globalAlpha = logoAlpha * 0.95
        ctx.stroke()
        ctx.globalAlpha = logoAlpha * 0.88
        ctx.strokeStyle = GOLD2
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(-8, 4)
        ctx.quadraticCurveTo(-10, -2, -6, -7)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(-8, 4)
        ctx.lineTo(-8, -7)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(8, 4)
        ctx.quadraticCurveTo(10, -2, 6, -7)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(8, 4)
        ctx.lineTo(8, -7)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0, 4)
        ctx.lineTo(0, -7)
        ctx.stroke()
        ctx.globalAlpha = logoAlpha * 0.55
        ctx.strokeStyle = GOLD
        ctx.lineWidth = 0.75
        for (let ang = -40; ang <= 40; ang += 20) {
          const rad = ((ang - 90) * Math.PI) / 180
          ctx.beginPath()
          ctx.moveTo(Math.cos(rad) * 5, Math.sin(rad) * 5)
          ctx.lineTo(Math.cos(rad) * 14, Math.sin(rad) * 14)
          ctx.stroke()
        }
        ctx.globalAlpha = logoAlpha
        ctx.fillStyle = GOLD2
        ctx.font = 'bold 8px monospace'
        ctx.textAlign = 'center'
        ctx.fillText('RBGS', 0, 14)
        ctx.font = '5px monospace'
        ctx.fillStyle = GOLD
        ctx.globalAlpha = logoAlpha * 0.65
        ctx.fillText('BUILD·GROW·SECURE', 0, 20)
        ctx.restore()
        ctx.globalAlpha = 1
      }

      function draw() {
        if (cancelled) return

        frame++

        ctx.clearRect(0, 0, W, H)

        const f = frame

        if (f <= PHASE1_LAST) {
          particles.forEach((p) => {
            p.vx += (Math.random() - 0.5) * 0.2
            p.vy += (Math.random() - 0.5) * 0.2
            p.vx *= 0.998
            p.vy *= 0.998
            p.x += p.vx
            p.y += p.vy
            if (p.x < 14) {
              p.x = 14
              p.vx *= -0.85
            }
            if (p.x > W - 14) {
              p.x = W - 14
              p.vx *= -0.85
            }
            if (p.y < 14) {
              p.y = 14
              p.vy *= -0.85
            }
            if (p.y > H - 14) {
              p.y = H - 14
              p.vy *= -0.85
            }
            pushTrail(p)
            drawParticle(p)
          })
        } else if (f <= PHASE2_LAST) {
          if (f === PHASE1_LAST + 1 && !particles[0].phase2Captured) {
            particles.forEach((p) => {
              p.c2x = p.x
              p.c2y = p.y
              p.phase2Captured = true
            })
          }

          const tRaw = (f - PHASE1_LAST) / (PHASE2_LAST - PHASE1_LAST)
          const t = easeInOut(Math.min(Math.max(tRaw, 0), 1))

          particles.forEach((p) => {
            p.orbitAngle += p.orbitSpeed * 0.85
            const target = getOrbitXY(p)
            p.x = lerp(p.c2x, target.x, t)
            p.y = lerp(p.c2y, target.y, t)
            pushTrail(p)
            drawParticle(p)
          })

          const ringAlpha = easeInOut(t)
          rings.forEach((ring) => {
            ring.tilt += ring.speed * 0.6
            drawRing(ring, ringAlpha)
          })
        } else {
          rings.forEach((ring) => {
            ring.tilt += ring.speed
            drawRing(ring, 0.95)
          })

          particles.forEach((p) => {
            p.orbitAngle += p.orbitSpeed
            const o = getOrbitXY(p)
            p.x = o.x
            p.y = o.y
            pushTrail(p)
            drawParticle(p)
          })

          const pulse = Math.sin(f * 0.07)
          const pulseR = 26 + pulse * 5
          ctx.beginPath()
          ctx.arc(cx, cy, pulseR, 0, Math.PI * 2)
          ctx.strokeStyle = GOLD
          ctx.globalAlpha = 0.14 + pulse * 0.08
          ctx.lineWidth = 1.1
          ctx.stroke()
          ctx.globalAlpha = 1

          const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 28)
          cg.addColorStop(0, GOLD + '44')
          cg.addColorStop(0.45, GOLD + '18')
          cg.addColorStop(1, 'transparent')
          ctx.fillStyle = cg
          ctx.beginPath()
          ctx.arc(cx, cy, 28, 0, Math.PI * 2)
          ctx.fill()

          const logoFade = Math.min((f - PHASE2_LAST) / 90, 1)
          drawLogo(logoFade)
        }

        rafId = requestAnimationFrame(draw)
      }

      rafId = requestAnimationFrame(draw)
    })()

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      className="rbgs-kernel"
      aria-label="Animation noyau RBGS"
      style={{ background: 'transparent' }}
    >
      <canvas
        ref={canvasRef}
        id="rbgs-kernel"
        className="rbgs-kernel__canvas"
        style={{ background: 'transparent' }}
        aria-hidden="true"
      />
    </section>
  )
}
