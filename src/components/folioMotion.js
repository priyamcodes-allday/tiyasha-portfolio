const ease = [0.22, 1, 0.36, 1]
const viewport = { amount: 'some' }

export function folioMotion(enabled, offset, { delay = 0, duration = 0.65, opacity = 0.65 } = {}) {
  if (!enabled) return { initial: false }

  const initial = { ...offset, opacity }
  return {
    initial,
    animate: { ...initial, transition: { duration: 0 } },
    whileInView: { x: 0, y: 0, scale: 1, opacity: 1, transition: { delay, duration, ease } },
    viewport,
  }
}
