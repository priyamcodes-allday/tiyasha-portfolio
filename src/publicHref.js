export function publicHref(value) {
  if (typeof value !== 'string') return undefined
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' || url.protocol === 'http:' || (url.protocol === 'mailto:' && url.pathname)) {
      return url.href
    }
  } catch {
    return undefined
  }
}
