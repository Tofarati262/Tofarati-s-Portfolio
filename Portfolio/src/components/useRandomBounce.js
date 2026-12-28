import { useEffect } from 'react'

const hop = [
  { translate: '0 0', easing: 'ease-out' },
  { translate: '0 -30px', offset: 0.3, easing: 'ease-in' },
  { translate: '0 0', offset: 0.6, easing: 'ease-out' },
  { translate: '0 -10px', offset: 0.8, easing: 'ease-in' },
  { translate: '0 0' },
]

// Makes every element matching `selector` inside `ref` hop in place, each at
// its own random moments. On desktop it plays even when the system's animation
// effects are off; phones and small tablets still follow that setting.
export function useRandomBounce(ref, selector) {
  useEffect(() => {
    if (window.matchMedia('(max-width: 899px) and (prefers-reduced-motion: reduce)').matches) return

    const items = [...ref.current.querySelectorAll(selector)]
    const timers = items.map(() => 0)
    const schedule = (i, min, max) => {
      timers[i] = setTimeout(() => {
        items[i].animate(hop, 850)
        schedule(i, 1500, 5000)
      }, min + Math.random() * (max - min))
    }
    items.forEach((_, i) => schedule(i, 300, 2500))

    return () => timers.forEach(clearTimeout)
  }, [ref, selector])
}
