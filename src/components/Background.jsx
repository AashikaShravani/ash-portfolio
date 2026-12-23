import { useEffect, useRef } from 'react'

export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dots = Array.from({ length: window.innerWidth < 700 ? 55 : 110 }, () =>
      [0, 0, 0].map(() => Math.random() * 2 - 1))
    const mouse = { x: -999, y: -999 }
    let w, h, frame, turn = 0, tiltX = 0, tiltY = 0, ripple = null

    const line = (a, b, color, alpha) => {
      ctx.globalAlpha = alpha
      ctx.strokeStyle = color
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      if (!still) turn += 0.0015
      const known = mouse.x > -999
      tiltY += ((known ? mouse.x / w - 0.5 : 0) - tiltY) * 0.05
      tiltX += ((known ? mouse.y / h - 0.5 : 0) - tiltX) * 0.05
      const ay = turn + tiltY * 1.2
      const ax = tiltX * 0.8

      const points = dots.map(([x, y, z]) => {
        const x1 = x * Math.cos(ay) - z * Math.sin(ay)
        const z1 = x * Math.sin(ay) + z * Math.cos(ay)
        const y1 = y * Math.cos(ax) - z1 * Math.sin(ax)
        const z2 = y * Math.sin(ax) + z1 * Math.cos(ax)
        const s = 2.5 / (2.5 + z2)
        return { x: w / 2 + x1 * s * w * 0.55, y: h / 2 + y1 * s * h * 0.55, s }
      })

      points.forEach((p, i) => {
        for (let j = i + 1; j < points.length; j++) {
          const d = Math.hypot(p.x - points[j].x, p.y - points[j].y)
          if (d < 120) line(p, points[j], '#4da3ff', (1 - d / 120) * 0.25)
        }
        const near = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (near < 170) line(p, mouse, '#fbb03b', (1 - near / 170) * 0.6)

        const lit = ripple && Math.abs(Math.hypot(p.x - ripple.x, p.y - ripple.y) - ripple.r) < 40
        ctx.globalAlpha = lit ? 1 : Math.min(0.8, p.s * 0.4)
        ctx.fillStyle = lit ? '#fbb03b' : '#4da3ff'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.s * (lit ? 4 : 2), 0, Math.PI * 2)
        ctx.fill()
      })

      if (ripple && (ripple.r += 9) > Math.max(w, h)) ripple = null
      if (!still) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (still) draw()
    }
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const click = (e) => { if (!still) ripple = { x: e.clientX, y: e.clientY, r: 0 } }

    resize()
    if (!still) draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', click)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', click)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}