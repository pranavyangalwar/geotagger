/**
 * Observes every `.reveal` element on the page and adds `.active`
 * when it scrolls into view (once).
 */
export function useReveal() {
  onMounted(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.active)')
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('active'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
  })
}

/** Counts up every `.stat-num[data-count]` when visible. */
export function useCountUp() {
  onMounted(() => {
    const els = document.querySelectorAll<HTMLElement>('.stat-num[data-count]')
    if (!els.length || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          io.unobserve(entry.target)
          const el = entry.target
          const target = parseFloat(el.dataset.count || '0')
          const suffix = el.dataset.suffix || ''
          const decimals = parseInt(el.dataset.decimals || '0', 10)
          const duration = 1600
          const start = performance.now()
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            const value = target * eased
            el.textContent =
              (decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-IN')) + suffix
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.4 },
    )
    els.forEach((el) => io.observe(el))
  })
}
