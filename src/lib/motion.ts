import { useEffect, useRef } from 'react'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Adds `is-in` to every `[data-in]` inside the page once it enters the viewport. */
export function useReveals(key: string) {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-in]:not(.is-in)')
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        // Also true for anything already scrolled past, so a jump down the page never leaves a gap behind.
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}

type Range = 'through' | 'pinned'

/**
 * Writes the element's scroll progress (0 to 1) to its `--p` custom property.
 * `through`: from entering at the bottom of the viewport to leaving at the top. `pinned`: while a sticky child is held.
 */
export function useProgress<T extends HTMLElement>(range: Range) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    let frame = 0
    const write = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = range === 'through' ? (vh - r.top) / (vh + r.height) : -r.top / Math.max(1, r.height - vh)
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
    }
    const ask = () => { if (!frame) frame = requestAnimationFrame(write) }
    write()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
    }
  }, [range])
  return ref
}
