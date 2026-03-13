'use client'
import { useEffect, useState, ReactNode } from 'react'

interface HeroEntranceProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function HeroEntrance({ children, className = '', delay = 0 }: HeroEntranceProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`hero-entrance ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
