'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/* Simple icon components for dropdown items */
function IconUser() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" /></svg> }
function IconTimeline() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> }
function IconHeart() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg> }
function IconTrophy() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0" /></svg> }
function IconScalpel() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg> }
function IconChat() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" /></svg> }
function IconBeaker() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg> }
function IconCurrency() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> }
function IconBook() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg> }
function IconUsers() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg> }
function IconScale() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" /></svg> }
function IconMegaphone() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46" /></svg> }
function IconGlobe() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg> }
function IconPencil() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg> }
function IconClipboard() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" /></svg> }
function IconDocument() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg> }
function IconMic() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" /></svg> }
function IconPresentation() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" /></svg> }
function IconNewspaper() { return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" /></svg> }

type IconKey = 'user' | 'timeline' | 'heart' | 'trophy' | 'scalpel' | 'chat' | 'beaker' | 'currency' | 'book' | 'users' | 'scale' | 'megaphone' | 'globe' | 'pencil' | 'clipboard' | 'document' | 'mic' | 'presentation' | 'newspaper'

const ICON_MAP: Record<IconKey, () => JSX.Element> = {
  user: IconUser, timeline: IconTimeline, heart: IconHeart, trophy: IconTrophy,
  scalpel: IconScalpel, chat: IconChat, beaker: IconBeaker, currency: IconCurrency,
  book: IconBook, users: IconUsers, scale: IconScale, megaphone: IconMegaphone,
  globe: IconGlobe, pencil: IconPencil, clipboard: IconClipboard, document: IconDocument,
  mic: IconMic, presentation: IconPresentation, newspaper: IconNewspaper,
}

const NAV_ITEMS: { label: string; href: string; dropdown?: { title: string; desc: string; href: string; icon: IconKey }[] }[] = [
  { label: 'About', href: '/about' },
  { label: 'Expertise', href: '/expertise' },
  {
    label: 'Research',
    href: '/research',
    dropdown: [
      { title: 'Focus Areas', desc: 'Overdiagnosis, equity, and patient outcomes', href: '/research#focus', icon: 'beaker' as IconKey },
      { title: 'Funded Projects', desc: 'NIH, NCI, and foundation-supported work', href: '/research#grants', icon: 'currency' as IconKey },
      { title: 'Publications', desc: 'Peer-reviewed articles and commentaries', href: '/research#publications', icon: 'book' as IconKey },
      { title: 'Lab & Team', desc: 'Trainees and collaborators', href: '/research#team', icon: 'users' as IconKey },
    ],
  },
  { label: 'Advocacy', href: '/advocacy' },
  { label: 'Writing', href: '/writing' },
  { label: 'Media', href: '/media' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [darkHero, setDarkHero] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  /* ---- Sliding highlight state ---- */
  const navContainerRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<Map<string, HTMLElement>>(new Map())
  const [highlight, setHighlight] = useState<{ left: number; width: number; opacity: number }>({ left: 0, width: 0, opacity: 0 })
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  const updateHighlight = useCallback((el: HTMLElement | null) => {
    if (!el || !navContainerRef.current) {
      setHighlight(prev => ({ ...prev, opacity: 0 }))
      return
    }
    const containerRect = navContainerRef.current.getBoundingClientRect()
    const elRect = el.getBoundingClientRect()
    setHighlight({
      left: elRect.left - containerRect.left,
      width: elRect.width,
      opacity: 1,
    })
  }, [])

  const handleNavLinkEnter = useCallback((label: string) => {
    setHoveredLink(label)
    const el = linkRefs.current.get(label)
    updateHighlight(el ?? null)
  }, [updateHighlight])

  const handleNavAreaLeave = useCallback(() => {
    setHoveredLink(null)
    setHighlight(prev => ({ ...prev, opacity: 0 }))
  }, [])

  useEffect(() => {
    // Re-check on every route change so nav mode updates after client-side navigation
    setDarkHero(!!document.querySelector('[data-hero-dark]'))
    setScrolled(window.scrollY > 40)
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleMouseEnter = useCallback((label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveDropdown(label)
  }, [])

  const handleMouseLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150)
  }, [])

  const closeMobile = useCallback(() => {
    setMobileOpen(false)
    setMobileAccordion(null)
  }, [])

  return (
    <>
      <nav
        ref={navRef}
        className={`nav-fixed ${darkHero ? (scrolled ? 'nav-compressed' : 'nav-transparent') : 'nav-dark'}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
            {/* Logo */}
            <Link
              href="/"
              className="font-display text-lg lg:text-xl font-bold text-text-primary tracking-display hover:text-accent transition-colors duration-300 shrink-0"
            >
              Susan C. Pitt, MD, MPHS
            </Link>

            {/* Desktop nav */}
            <div
              ref={navContainerRef}
              className="hidden lg:flex items-center gap-1 relative"
              onMouseLeave={() => { handleMouseLeave(); handleNavAreaLeave() }}
            >
              {/* Sliding highlight pill */}
              <div
                className="nav-highlight-pill"
                style={{
                  transform: `translateX(${highlight.left}px)`,
                  width: `${highlight.width}px`,
                  opacity: highlight.opacity,
                }}
              />

              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  ref={(el) => { if (el) linkRefs.current.set(item.label, el) }}
                  onMouseEnter={() => { handleMouseEnter(item.label); handleNavLinkEnter(item.label) }}
                >
                  <Link
                    href={item.href}
                    className={`relative z-10 flex items-center gap-1 px-3 py-2 text-sm font-body font-medium transition-colors duration-200 ${hoveredLink === item.label ? 'text-accent' : 'text-text-primary'}`}
                  >
                    {item.label}
                    {item.dropdown && (
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>
                </div>
              ))}
              <div
                className="relative"
                ref={(el) => { if (el) linkRefs.current.set('Contact', el) }}
                onMouseEnter={() => handleNavLinkEnter('Contact')}
              >
                <Link
                  href="/contact"
                  className={`relative z-10 px-3 py-2 text-sm font-body font-medium transition-colors duration-200 ${hoveredLink === 'Contact' ? 'text-accent' : 'text-text-primary'}`}
                >
                  Contact
                </Link>
              </div>
              <a
                href="https://medicine.umich.edu/dept/surgery/susan-pitt-md"
                target="_blank"
                rel="noopener noreferrer"
                className="um-btn ml-2 px-5 py-2 text-sm font-body font-medium bg-accent text-black border border-accent rounded-full hover:bg-accent-hover hover:scale-105 hover:shadow-[0_0_12px_rgba(42,127,127,0.4)] transition-all duration-300"
                onMouseEnter={handleNavAreaLeave}
              >
                U-M Profile
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 text-text-primary"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mega dropdown panels */}
        {NAV_ITEMS.map((item) =>
          item.dropdown ? (
            <div
              key={item.label}
              className={`mega-dropdown absolute left-0 right-0 bg-gradient-to-b from-white to-[#F9FAFA] border-t-2 border-accent shadow-[0_8px_32px_rgba(0,0,0,0.08)] ${
                activeDropdown === item.label ? 'is-open' : ''
              }`}
              onMouseEnter={() => handleMouseEnter(item.label)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-7">
                <div className={`grid gap-3 ${item.dropdown.length <= 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
                  {item.dropdown.map((sub, idx) => {
                    const IconComponent = ICON_MAP[sub.icon]
                    return (
                      <Link
                        key={sub.title}
                        href={sub.href}
                        className="dropdown-card group relative flex items-start gap-4 p-5 rounded-xl border-l-[3px] border-l-transparent hover:border-l-accent border border-transparent hover:border-border/30 hover:bg-white hover:shadow-[0_4px_16px_rgba(42,127,127,0.08)] transition-all duration-300"
                        style={{ animationDelay: `${idx * 60}ms` }}
                        onClick={() => setActiveDropdown(null)}
                      >
                        {/* Icon */}
                        <div className="shrink-0 w-11 h-11 rounded-xl bg-accent/[0.08] flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 mt-0.5">
                          <IconComponent />
                        </div>
                        {/* Text */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-body text-[15px] font-semibold text-text-primary group-hover:text-accent transition-colors duration-200">
                              {sub.title}
                            </h3>
                            <svg className="w-3.5 h-3.5 text-accent/0 group-hover:text-accent -translate-x-2 group-hover:translate-x-0 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                          </div>
                          <p className="text-[13px] text-text-muted/80 leading-relaxed mt-1">
                            {sub.desc}
                          </p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
                {/* Footer — View all link */}
                <div className="mt-4 pt-4 border-t border-accent/10 flex justify-end">
                  <Link
                    href={item.href}
                    className="group/all inline-flex items-center gap-1.5 text-[12px] font-mono uppercase tracking-wider text-accent/70 hover:text-accent transition-colors duration-200"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-accent group-hover/all:after:w-full after:transition-all after:duration-300">
                      View all {item.label.toLowerCase()}
                    </span>
                    <svg className="w-3 h-3 group-hover/all:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                  </Link>
                </div>
              </div>
            </div>
          ) : null
        )}
      </nav>

      {/* Mobile overlay */}
      <div
        className={`mobile-nav-overlay ${mobileOpen ? 'is-open' : ''}`}
        onClick={closeMobile}
      />

      {/* Mobile panel */}
      <div className={`mobile-nav-panel ${mobileOpen ? 'is-open' : ''}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <span className="font-display text-lg font-semibold">Menu</span>
            <button onClick={closeMobile} className="p-2 text-text-primary" aria-label="Close menu">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                {item.dropdown ? (
                  <>
                    <button
                      className="w-full flex items-center justify-between py-3 px-2 text-left font-body font-medium text-text-primary hover:text-accent transition-colors"
                      onClick={() =>
                        setMobileAccordion(mobileAccordion === item.label ? null : item.label)
                      }
                    >
                      {item.label}
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileAccordion === item.label ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {mobileAccordion === item.label && (
                      <div className="pl-4 pb-2 space-y-1">
                        <Link
                          href={item.href}
                          className="block py-2 px-2 text-sm text-accent font-medium"
                          onClick={closeMobile}
                        >
                          View All
                        </Link>
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.title}
                            href={sub.href}
                            className="block py-2 px-2 text-sm text-text-muted hover:text-accent transition-colors"
                            onClick={closeMobile}
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-3 px-2 font-body font-medium text-text-primary hover:text-accent transition-colors"
                    onClick={closeMobile}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="block py-3 px-2 font-body font-medium text-text-primary hover:text-accent transition-colors"
              onClick={closeMobile}
            >
              Contact
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <a
              href="https://medicine.umich.edu/dept/surgery/susan-pitt-md"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-3 text-sm font-medium text-accent border border-accent rounded-full hover:bg-accent hover:text-white transition-all"
            >
              U-M Profile
            </a>
          </div>
        </div>
      </div>

      {/* Spacer for fixed nav */}
      <div className="h-20" />
    </>
  )
}
