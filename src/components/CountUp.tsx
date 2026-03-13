'use client'
import { useEffect, useRef, useState, useCallback } from 'react'

interface CountUpProps {
  end: number
  duration?: number
  prefix?: string
  suffix?: string
}

function formatNumber(n: number): string {
  if (Number.isInteger(n)) {
    return n.toLocaleString('en-US')
  }
  return n.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  })
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export default function CountUp({
  end,
  duration = 2000,
  prefix = '',
  suffix = '',
}: CountUpProps) {
  const [display, setDisplay] = useState('0')
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const animationRef = useRef<number | null>(null)

  const animate = useCallback(() => {
    const startTime = performance.now()

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutCubic(progress)
      const currentValue = easedProgress * end

      if (Number.isInteger(end)) {
        setDisplay(formatNumber(Math.round(currentValue)))
      } else {
        setDisplay(formatNumber(parseFloat(currentValue.toFixed(1))))
      }

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(step)
      } else {
        setDisplay(formatNumber(end))
      }
    }

    animationRef.current = requestAnimationFrame(step)
  }, [end, duration])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [hasStarted])

  useEffect(() => {
    if (hasStarted) {
      animate()
    }
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [hasStarted, animate])

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
