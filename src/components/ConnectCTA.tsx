'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'

interface ConnectCTAProps {
  heading?: string
  description?: string
  buttonText?: string
  buttonHref?: string
}

export default function ConnectCTA({
  heading = "Let\u2019s Connect",
  description = "Whether you\u2019re a patient, collaborator, journalist, or fellow advocate \u2014 I\u2019d love to hear from you.",
  buttonText = 'Get in Touch',
  buttonHref = '/contact',
}: ConnectCTAProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="cta-section relative overflow-hidden">
      {/* ---- Animated gradient background ---- */}
      <div className="cta-gradient-bg" />

      {/* ---- Noise texture overlay ---- */}
      <div className="cta-noise" />

      {/* ---- Animated mesh orbs ---- */}
      <div className="cta-orb cta-orb-1" />
      <div className="cta-orb cta-orb-2" />
      <div className="cta-orb cta-orb-3" />

      {/* ---- Subtle grid ---- */}
      <div className="cta-grid" />

      {/* ---- Horizontal accent lines ---- */}
      <div className="cta-line cta-line-top" />
      <div className="cta-line cta-line-bottom" />

      {/* ---- Content ---- */}
      <div className="relative z-20 max-w-[900px] mx-auto px-6 lg:px-10 py-28 lg:py-36 text-center">
        {/* Eyebrow */}
        <div className="cta-eyebrow">
          <span className="cta-eyebrow-dot" />
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/50">
            Get in touch
          </span>
          <span className="cta-eyebrow-dot" />
        </div>

        {/* Heading */}
        <h2 className="cta-heading font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-display text-white mt-6 mb-6">
          {heading}
        </h2>

        {/* Animated underline */}
        <div className="cta-underline mx-auto mb-8" />

        {/* Description */}
        <p className="cta-description font-body text-lg lg:text-xl text-white/60 leading-relaxed mb-12 max-w-lg mx-auto">
          {description}
        </p>

        {/* Button */}
        <Link href={buttonHref} className="cta-button group">
          <span className="cta-button-glow" />
          <span className="relative z-10 flex items-center gap-3">
            {buttonText}
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  )
}
