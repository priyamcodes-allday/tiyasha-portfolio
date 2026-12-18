import { Image } from 'lucide-react'

export default function Portrait({ image, className, eager = false }) {
  return (
    <figure className={className}>
      {image?.src ? (
        <img src={image.src} srcSet={image.srcSet} sizes={image.sizes}
          alt={image.alt ?? ''} loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined} decoding="async" />
      ) : (
        <figcaption className="portrait-placeholder">
          <Image size={25} strokeWidth={1.25} aria-hidden />
          <span className="eyebrow">Portrait pending</span>
        </figcaption>
      )}
    </figure>
  )
}
