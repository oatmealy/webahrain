'use client'
import { useEffect } from 'react'

export default function ClientInit() {
  useEffect(() => {
    /* ── Cursor ── */
    const dot = document.getElementById('cursor-dot')
    const ring = document.getElementById('cursor-ring')
    if (window.matchMedia('(hover:hover) and (min-width:900px)').matches && dot && ring) {
      let rx = 0, ry = 0
      document.addEventListener('mousemove', e => {
        dot.style.left = e.clientX + 'px'
        dot.style.top = e.clientY + 'px'
      })
      ;(function loop() {
        requestAnimationFrame(loop)
        rx += ((parseFloat(dot.style.left) || 0) - rx) * 0.1
        ry += ((parseFloat(dot.style.top) || 0) - ry) * 0.1
        ring.style.left = rx + 'px'
        ring.style.top = ry + 'px'
      })()
      document.querySelectorAll('a,button').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hovered'))
        el.addEventListener('mouseleave', () => ring.classList.remove('hovered'))
      })
    }

    /* ── Load stagger ── */
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('loaded')))

    /* ── Nav scroll ── */
    const navEl = document.getElementById('main-nav')
    if (navEl) {
      window.addEventListener(
        'scroll',
        () => navEl.classList.toggle('scrolled', window.scrollY > 40),
        { passive: true }
      )
    }

    /* ── Smooth scroll ── */
    document.querySelectorAll('a[href^="#"]').forEach(l =>
      l.addEventListener('click', e => {
        const el = document.querySelector(l.getAttribute('href'))
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
      })
    )

    /* ── Scroll reveal ── */
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))

    /* ── Glitch word ── */
    const words = ['work', 'convert', 'sell']
    let wi = 0
    const gEl = document.getElementById('glitch-word')
    if (gEl) {
      setInterval(() => {
        wi = (wi + 1) % words.length
        gEl.classList.add('glitching')
        setTimeout(() => { gEl.textContent = words[wi]; gEl.classList.remove('glitching') }, 160)
      }, 2500)
    }

    /* ── Hero parallax (desktop) ── */
    if (window.matchMedia('(hover:hover)').matches) {
      const hs = document.getElementById('home')
      const hc = document.getElementById('hero-content')
      const hm = document.getElementById('hero-mesh')
      if (hs && hc && hm) {
        hs.addEventListener('mousemove', e => {
          const r = hs.getBoundingClientRect()
          const x = (e.clientX - r.left - r.width / 2) / r.width
          const y = (e.clientY - r.top - r.height / 2) / r.height
          hc.style.transform = `translate(${x * 12}px,${y * 7}px)`
          hm.style.setProperty('--mx', `${50 + x * 22}%`)
          hm.style.setProperty('--my', `${38 + y * 18}%`)
        }, { passive: true })
        hs.addEventListener('mouseleave', () => {
          hc.style.transform = ''
          hm.style.removeProperty('--mx')
          hm.style.removeProperty('--my')
        })
      }
    }

    /* ── 3D tilt (desktop) ── */
    if (window.matchMedia('(hover:hover)').matches) {
      document.querySelectorAll('.p-card').forEach(c => {
        c.addEventListener('mousemove', e => {
          const r = c.getBoundingClientRect()
          const x = (e.clientX - r.left) / r.width - 0.5
          const y = (e.clientY - r.top) / r.height - 0.5
          c.style.transition = 'border-color .35s,box-shadow .35s'
          c.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(12px)`
        })
        c.addEventListener('mouseleave', () => {
          c.style.transition = 'transform .55s cubic-bezier(.22,.68,0,1.2),border-color .35s,box-shadow .35s'
          c.style.transform = ''
        })
      })
    }

    /* ── Count-up ── */
    function countUp(el) {
      const t = parseInt(el.dataset.target)
      const t0 = performance.now()
      ;(function tick(now) {
        const p = Math.min((now - t0) / 1800, 1)
        el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * t)
        if (p < 1) requestAnimationFrame(tick)
        else el.textContent = t
      })(t0)
    }
    const cObs = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) { countUp(e.target); cObs.unobserve(e.target) }
      }),
      { threshold: 0.5 }
    )
    document.querySelectorAll('.stat-num').forEach(el => cObs.observe(el))
  }, [])

  return null
}
