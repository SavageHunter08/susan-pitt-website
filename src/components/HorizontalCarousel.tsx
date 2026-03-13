'use client'
import { useRef, useState, useEffect, useCallback, ReactNode } from 'react'

interface HorizontalCarouselProps {
  children: ReactNode
  title?: string
}

export default function HorizontalCarousel({
  children,
  title,
}: HorizontalCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    checkScroll()

    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)

    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll])

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return

    const firstChild = el.firstElementChild as HTMLElement | null
    const scrollAmount = firstChild ? firstChild.offsetWidth + 24 : el.clientWidth * 0.8

    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <div className="relative">
      {title && (
        <h3 className="font-display text-2xl tracking-display text-text-primary mb-6">
          {title}
        </h3>
      )}

      <div className="relative group">
        {/* Left arrow */}
        <button
          onClick={() => scroll('left')}
          aria-label="Scroll left"
          className={`
            hidden md:flex
            absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10
            w-10 h-10 items-center justify-center
            rounded-full bg-accent text-white shadow-lg
            transition-opacity duration-200
            hover:bg-accent-hover
            ${canScrollLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Scroll container */}
        <div
          ref={scrollRef}
          className="carousel-scroll flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {children}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll('right')}
          aria-label="Scroll right"
          className={`
            hidden md:flex
            absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10
            w-10 h-10 items-center justify-center
            rounded-full bg-accent text-white shadow-lg
            transition-opacity duration-200
            hover:bg-accent-hover
            ${canScrollRight ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  )
}
