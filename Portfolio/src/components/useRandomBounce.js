import { useEffect } from 'react'

const hop = [
  { translate: '0 0', easing: 'ease-out' },
  { translate: '0 -16px', offset: 0.3, easing: 'ease-in' },
  { translate: '0 0', offset: 0.6, easing: 'ease-out' },
  { translate: '0 -5px', offset: 0.8, easing: 'ease-in' },
  { translate: '0 0' },
]

// Makes every element matching `selector` inside `ref` hop in place, each at
// its own random moments. Does nothing for visitors who turned animations off.
export function useRandomBounce(ref, selector) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const items = [...ref.current.querySelectorAll(selector)]
    const timers = items.map(() => 0)
    const schedule = (i, min, max) => {
      timers[i] = setTimeout(() => {
        items[i].animate(hop, 750)
        schedule(i, 1500, 6000)
      }, min + Math.random() * (max - min))
    }
    items.forEach((_, i) => schedule(i, 300, 3500))

    return () => timers.forEach(clearTimeout)
  }, [ref, selector])
}
