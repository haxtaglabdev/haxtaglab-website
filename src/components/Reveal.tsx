import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from 'react'

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  children: ReactNode
  delay?: number
}

export function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reveal = () => {
      el.classList.remove('is-pending')
      el.classList.add('is-revealed')
    }

    const isInOrAboveViewport = () => el.getBoundingClientRect().top <= window.innerHeight

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || typeof IntersectionObserver === 'undefined' || isInOrAboveViewport()) {
      reveal()
      return
    }

    let observer: IntersectionObserver | null = null

    const cleanup = () => {
      observer?.disconnect()
      window.removeEventListener('hashchange', onHashChange)
    }

    function onHashChange() {
      if (!isInOrAboveViewport()) return
      reveal()
      cleanup()
    }

    try {
      el.classList.add('is-pending')

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) return
          reveal()
          cleanup()
        },
        { threshold: 0.01, rootMargin: '0px' },
      )

      observer.observe(el)
      window.addEventListener('hashchange', onHashChange)
    } catch {
      reveal()
      cleanup()
    }

    return cleanup
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  )
}
