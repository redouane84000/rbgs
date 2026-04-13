import { useEffect, useRef, useState } from 'react'
import './BuildThemesParticles.css'

const MOBILE_MQ = '(max-width: 768px)'

export function BuildThemesParticles() {
  const canvasRef = useRef(null)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_MQ).matches : false,
  )

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_MQ)
    const onChange = () => setIsMobile(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const W = (canvas.width = isMobile ? 200 : 300)
    const H = (canvas.height = isMobile ? 200 : 300)
    const cx = W / 2
    const cy = H / 2
    const TAU = Math.PI * 2

    const sphereR = isMobile ? 50 : 75
    const textSize = isMobile ? 60 : 90
    const dnaYOff = isMobile ? -67 : -100
    const dnaVertSpan = isMobile ? 133 : 200
    const dnaXAmp = isMobile ? 27 : 40
    const dnaZAmp = isMobile ? 27 : 40

    const mouseThresh = W / 6
    const chaosRMax = W / 2
    const explodeScale = W / 600

    let frame = 0
    const mouse = { x: cx, y: cy }
    let phaseIdx = 0
    let phaseTimer = 0
    let rafId = 0
    let cancelled = false

    function onMove(e) {
      const r = canvas.getBoundingClientRect()
      const scaleX = W / r.width
      const scaleY = H / r.height
      mouse.x = (e.clientX - r.left) * scaleX
      mouse.y = (e.clientY - r.top) * scaleY
    }
    function onLeave() {
      mouse.x = cx
      mouse.y = cy
    }
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseleave', onLeave)

    function getTextPoints(text, size, num) {
      const oc = document.createElement('canvas')
      oc.width = W
      oc.height = H
      const ox = oc.getContext('2d')
      if (!ox) return []
      ox.fillStyle = '#fff'
      ox.font = `bold ${size}px monospace`
      ox.textAlign = 'center'
      ox.textBaseline = 'middle'
      ox.fillText(text, W / 2, H / 2)
      const d = ox.getImageData(0, 0, W, H).data
      const pts = []
      for (let y = 0; y < H; y += 4)
        for (let x = 0; x < W; x += 4) if (d[(y * W + x) * 4 + 3] > 128) pts.push({ x, y })
      const out = []
      for (let i = 0; i < num; i++) out.push(pts[Math.floor(Math.random() * pts.length)] || { x: cx, y: cy })
      return out
    }

    function getSpherePoints(num, r) {
      const pts = []
      for (let i = 0; i < num; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / num)
        const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5)
        pts.push({
          x: cx + r * Math.sin(phi) * Math.cos(theta),
          y: cy + r * Math.cos(phi),
          z: r * Math.sin(phi) * Math.sin(theta),
        })
      }
      return pts
    }

    function getDNAPoints(num) {
      const pts = []
      for (let i = 0; i < num; i++) {
        const t = (i / num) * TAU * 6
        const strand = i % 2 === 0 ? 1 : -1
        pts.push({
          x: cx + Math.cos(t + strand * Math.PI * 0.5) * dnaXAmp,
          y: cy + dnaYOff + (i / num) * dnaVertSpan,
          z: Math.sin(t) * dnaZAmp,
        })
      }
      return pts
    }

    const N = 700
    const textPts = getTextPoints('RBGS', textSize, N)
    const spherePts = getSpherePoints(N, sphereR)
    const dnaPts = getDNAPoints(N)

    const P = Array.from({ length: N }, (_, i) => {
      const a = Math.random() * TAU
      const r = Math.random() * chaosRMax
      return {
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        z: 0,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 3,
        vz: 0,
        tx: cx,
        ty: cy,
        tz: 0,
        r: 1 + Math.random() * 1.5,
        hue: (i / N) * 360,
        trail: [],
        noise: Math.random() * TAU,
        noiseSpeed: 0.02 + Math.random() * 0.02,
      }
    })

    const PHASES = [
      { dur: 120, name: 'chaos' },
      { dur: 220, name: 'text' },
      { dur: 60, name: 'explode' },
      { dur: 220, name: 'sphere' },
      { dur: 60, name: 'explode2' },
      { dur: 220, name: 'dna' },
      { dur: 60, name: 'explode3' },
    ]

    let rotY = 0
    let rotX = 0

    function ease(t) {
      return t < 0.5 ? 4 * t * t * t : (1 - Math.pow(-2 * t + 2, 3)) / 2
    }

    function setTargets(name) {
      P.forEach((p, i) => {
        if (name.includes('explode') || name === 'chaos') {
          const a = Math.random() * TAU
          const r = (50 + Math.random() * 250) * explodeScale
          p.tx = cx + Math.cos(a) * r
          p.ty = cy + Math.sin(a) * r
          p.tz = (Math.random() - 0.5) * 200 * (W / 600)
        } else if (name === 'text') {
          p.tx = textPts[i].x
          p.ty = textPts[i].y
          p.tz = 0
        } else if (name === 'sphere' || name === 'sphere2') {
          p.tx = spherePts[i].x
          p.ty = spherePts[i].y
          p.tz = spherePts[i].z
        } else if (name === 'dna') {
          p.tx = dnaPts[i].x
          p.ty = dnaPts[i].y
          p.tz = dnaPts[i].z
        }
      })
    }
    setTargets('chaos')

    function project(x, y, z) {
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      let rx = x - cx
      let rz = z
      let nx = rx * cosY - rz * sinY
      let nz = rx * sinY + rz * cosY
      let ry = y - cy
      let ny = ry * cosX - nz * sinX
      let nz2 = ry * sinX + nz * cosX
      const scale = 1 + nz2 / W
      return { sx: cx + nx * scale, sy: cy + ny * scale, depth: nz2, scale }
    }

    function draw() {
      if (cancelled) return
      ctx.clearRect(0, 0, W, H)

      phaseTimer++
      const curPhase = PHASES[phaseIdx % PHASES.length]
      if (phaseTimer > curPhase.dur) {
        phaseTimer = 0
        phaseIdx = (phaseIdx + 1) % PHASES.length
        setTargets(PHASES[phaseIdx % PHASES.length].name)
      }
      const pName = curPhase.name

      rotY += 0.008
      rotX += 0.003

      const sorted = [...P].map((p, i) => ({ p, i }))
      sorted.sort((a, b) => {
        const pa = project(a.p.x, a.p.y, a.p.z)
        const pb = project(b.p.x, b.p.y, b.p.z)
        return pa.depth - pb.depth
      })

      sorted.forEach(({ p }) => {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const md = Math.sqrt(dx * dx + dy * dy)
        if (md < mouseThresh && md > 1e-6) {
          const force = ((mouseThresh - md) / mouseThresh) * 3
          p.vx += (dx / md) * force
          p.vy += (dy / md) * force
        }
        if (pName.includes('chaos') || pName.includes('explode')) {
          p.noise += p.noiseSpeed
          p.vx += Math.cos(p.noise) * 0.15
          p.vy += Math.sin(p.noise) * 0.15
        }
        const speed = pName.includes('explode') ? 0.04 : 0.07
        p.vx += (p.tx - p.x) * speed
        p.vy += (p.ty - p.y) * speed
        p.vz += (p.tz - p.z) * speed
        p.vx *= 0.88
        p.vy *= 0.88
        p.vz *= 0.88
        p.x += p.vx
        p.y += p.vy
        p.z += p.vz

        const proj = project(p.x, p.y, p.z)
        const sz = p.r * (0.5 + proj.scale * 0.5)
        const depth01 = (proj.depth + W / 2) / W
        const alpha = 0.4 + depth01 * 0.6
        p.hue = (p.hue + 0.4) % 360

        p.trail.unshift({ x: proj.sx, y: proj.sy })
        if (p.trail.length > 10) p.trail.pop()
        for (let t = 1; t < p.trail.length; t++) {
          const tf = 1 - t / p.trail.length
          ctx.beginPath()
          ctx.arc(p.trail[t].x, p.trail[t].y, sz * tf * 0.8, 0, TAU)
          ctx.fillStyle = `hsla(${p.hue},100%,60%,${tf * 0.15 * alpha})`
          ctx.fill()
        }
        ctx.beginPath()
        ctx.arc(proj.sx, proj.sy, sz, 0, TAU)
        ctx.fillStyle = `hsla(${p.hue},100%,65%,${alpha})`
        ctx.fill()
        if (sz > 1.8) {
          ctx.beginPath()
          ctx.arc(proj.sx, proj.sy, sz * 4, 0, TAU)
          const g = ctx.createRadialGradient(proj.sx, proj.sy, 0, proj.sx, proj.sy, sz * 4)
          g.addColorStop(0, `hsla(${p.hue},100%,70%,0.15)`)
          g.addColorStop(1, 'transparent')
          ctx.fillStyle = g
          ctx.fill()
        }
      })

      const logoA =
        pName === 'text'
          ? ease(Math.min(phaseTimer / curPhase.dur, 1))
          : pName === 'sphere'
            ? 0.8
            : pName === 'dna'
              ? 0.6
              : 0.2
      if (logoA > 0.1) {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.globalAlpha = logoA * 0.9
        const pulseBase = (18 * W) / 300
        const pulse = pulseBase + Math.sin(frame * 0.08) * ((3 * W) / 300)
        ctx.beginPath()
        ctx.arc(0, 0, pulse, 0, TAU)
        ctx.strokeStyle = '#c8932a'
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.rotate(frame * 0.05)
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(pulse, 0)
        ctx.strokeStyle = '#e8c060'
        ctx.lineWidth = 1
        ctx.globalAlpha = logoA * 0.4
        ctx.stroke()
        ctx.rotate(-frame * 0.05)
        ctx.globalAlpha = logoA * 0.95
        ctx.fillStyle = '#e8c060'
        ctx.font = 'bold 8px monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('RBGS', 0, 0)
        ctx.restore()
        ctx.globalAlpha = 1
      }

      const labels = {
        chaos: '∞ CHAOS',
        text: 'RBGS',
        sphere: '∿ SPHERE',
        dna: '⌬ DNA HELIX',
        explode: '⚡',
        explode2: '⚡',
        explode3: '⚡',
      }
      ctx.save()
      ctx.globalAlpha = ease(Math.min(phaseTimer / curPhase.dur, 1)) * 0.35
      ctx.fillStyle = '#c8932a'
      ctx.font = '10px monospace'
      ctx.textAlign = 'center'
      ctx.fillText(labels[pName] || '', cx, H - (18 * W) / 300)
      ctx.restore()

      frame++
      rafId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [isMobile])

  return (
    <div className="build-themes-particles">
      <canvas ref={canvasRef} className="build-themes-particles__canvas" width={300} height={300} />
    </div>
  )
}
