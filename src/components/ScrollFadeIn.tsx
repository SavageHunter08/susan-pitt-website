'use client'
import { useEffect, useRef, ReactNode } from 'react'

type Variant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'blur' | 'fade-down'

interface ScrollFadeInProps {
  children: ReactNode
  className?: string
  delay?: number
  threshold?: number
  variant?: Variant
  /** Render as span instead of div (for inline elements) */
  inline?: boolean
}

const variantClass: Record<Variant, string> = {
  'fade-up': 'scroll-fade-up',
  'fade-down': 'scroll-fade-down',
  'fade-left': 'scroll-fade-left',
  'fade-right': 'scroll-fade-right',
  'scale': 'scroll-scale',
  'blur': 'scroll-blur',
}

export default function ScrollFadeIn({
  children,
  className = '',
  delay,
  threshold = 0.15,
  variant = 'fade-up',
  inline = false,
}: ScrollFadeInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const trigger = () => entry.target.classList.add('is-visible')
          if (delay) {
            setTimeout(trigger, delay)
          } else {
            trigger()
          }
          observer.unobserve(entry.target)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, delay])

  const cssClass = `${variantClass[variant]} ${className}`

  if (inline) {
    return (
      <span ref={ref as React.RefObject<HTMLSpanElement>} className={cssClass} style={{ display: 'inline-block' }}>
        {children}
      </span>
    )
  }

  return (
    <div ref={ref} className={cssClass}>
      {children}
    </div>
  )
}
