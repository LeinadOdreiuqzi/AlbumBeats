document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("particle-canvas")
  const dust = document.getElementById("vortex-dust")
  const context = canvas.getContext("2d")
  const sky = dust.getContext("2d")
  if (!context || !sky) return

  const tau = Math.PI * 2
  const palette = ["148, 174, 255", "158, 128, 255", "119, 200, 255"]
  const sprites = palette.map(color => {
    const sprite = document.createElement("canvas")
    sprite.width = sprite.height = 32
    const brush = sprite.getContext("2d")
    const glow = brush.createRadialGradient(16, 16, 0, 16, 16, 16)
    glow.addColorStop(0, "#f8f6ff")
    glow.addColorStop(0.16, `rgb(${color})`)
    glow.addColorStop(0.4, `rgba(${color}, .45)`)
    glow.addColorStop(1, `rgba(${color}, 0)`)
    brush.fillStyle = glow
    brush.fillRect(0, 0, 32, 32)
    return sprite
  })

  const particles = Array.from({ length: 96 }, (_, index) => {
    const depth = Math.random()
    const color = index % palette.length
    return {
      depth,
      angle: Math.random() * tau,
      speed: 0.045 + depth * 0.13,
      sprite: sprites[color]
    }
  })

  let width, height, span, count, interval
  let elapsed = 0
  let frame = 0
  let lastDraw = null
  let nextDraw = 0
  let visible = false
  let pulseStart = -Infinity

  function draw(timestamp) {
    context.clearRect(0, 0, width, height)
    context.save()
    context.translate(width / 2, height / 2)
    context.rotate(-0.28)
    const pulseAge = (timestamp - pulseStart) / 900
    if (pulseAge >= 0 && pulseAge < 1) {
      context.strokeStyle = `rgba(170, 148, 255, ${0.6 * (1 - pulseAge)})`
      context.lineWidth = 2
      context.beginPath()
      const radius = span * (0.24 + 0.25 * pulseAge)
      context.ellipse(0, 0, radius, radius * 0.65, 0, 0, tau)
      context.stroke()
    }
    for (let i = 0; i < count; i++) {
      const p = particles[i]
      const radius = span * (0.26 + 0.71 * p.depth)
      const angle = p.angle + elapsed * p.speed
      const yRadius = radius * (0.55 + p.depth * 0.18)
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * yRadius
      const size = 2 + 6 * p.depth
      context.drawImage(p.sprite, x - size / 2, y - size / 2, size, size)
    }
    context.restore()
  }

  function tick(timestamp) {
    if (!visible || document.hidden) return
    if (timestamp + 0.5 >= nextDraw) {
      if (lastDraw !== null) elapsed += (timestamp - lastDraw) / 1000
      lastDraw = timestamp
      nextDraw += interval
      if (nextDraw <= timestamp) nextDraw = timestamp + interval
      draw(timestamp)
    }
    frame = requestAnimationFrame(tick)
  }

  function syncAnimation() {
    cancelAnimationFrame(frame)
    lastDraw = null
    if (!visible || document.hidden) return
    nextDraw = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (w === width && h === height) return
    width = w
    height = h
    span = Math.min(width, height)
    const compact = width <= 768
    count = compact ? 48 : particles.length
    interval = 1000 / (compact ? 30 : 60)
    // A bounded backing store also limits the cost on high-density displays.
    const scale = Math.min(devicePixelRatio, 1.5, 1600 / Math.max(width, height, 1))
    canvas.width = Math.max(1, Math.round(width * scale))
    canvas.height = Math.max(1, Math.round(height * scale))
    context.setTransform(scale, 0, 0, scale, 0, 0)
    dust.width = canvas.width
    dust.height = canvas.height
    sky.setTransform(scale, 0, 0, scale, 0, 0)
    sky.fillStyle = "#b3b9ee"
    for (let i = 0; i < count * 4; i++) {
      sky.globalAlpha = 0.2 + Math.random() * 0.55
      sky.fillRect(Math.random() * width, Math.random() * height, 1.3, 1.3)
    }
    draw(performance.now())
  }

  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncAnimation()
  }).observe(document.querySelector("header"))
  document.addEventListener("playing", event => {
    if (event.target instanceof HTMLAudioElement && visible) {
      pulseStart = performance.now()
    }
  }, true)
  document.addEventListener("visibilitychange", syncAnimation)
  resize()
})
