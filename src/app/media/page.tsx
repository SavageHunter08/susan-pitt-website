'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import ConnectCTA from '@/components/ConnectCTA'

const TYPES = ['All', 'Keynote', 'Grand Rounds', 'Conference Talk', 'Panel', 'Podcast', 'Interview', 'Webinar']

const APPEARANCES = [
  {
    title: 'Shared Decision-Making in Thyroid Cancer',
    type: 'Keynote',
    venue: 'American Thyroid Association Annual Meeting',
    date: 'October 2025',
    location: 'Chicago, IL',
    international: false,
  },
  {
    title: 'The Case Against Overtreatment',
    type: 'Grand Rounds',
    venue: 'Mayo Clinic, Department of Surgery',
    date: 'September 2025',
    location: 'Rochester, MN',
    international: false,
  },
  {
    title: 'Women in Surgery: Progress and Persistence',
    type: 'Keynote',
    venue: 'Association of Women Surgeons Annual Conference',
    date: 'November 2025',
    location: 'San Francisco, CA',
    international: false,
  },
  {
    title: 'Thyroid Nodules Explained',
    type: 'Podcast',
    venue: 'The Surgery Podcast',
    date: 'August 2025',
    location: '',
    international: false,
    hasLink: true,
  },
  {
    title: 'Reducing Unnecessary Thyroid Surgery',
    type: 'Conference Talk',
    venue: 'International Thyroid Congress',
    date: 'June 2025',
    location: 'Brussels, Belgium',
    international: true,
  },
  {
    title: 'Gender Pay Equity in Academic Surgery',
    type: 'Panel',
    venue: 'American College of Surgeons Clinical Congress',
    date: 'October 2025',
    location: 'San Diego, CA',
    international: false,
  },
  {
    title: 'Active Surveillance: A Patient-Centered Approach',
    type: 'Webinar',
    venue: 'Endocrine Society',
    date: 'July 2025',
    location: '',
    international: false,
    hasLink: true,
  },
  {
    title: 'On Being a Surgeon-Writer',
    type: 'Interview',
    venue: 'Annals of Surgery Podcast',
    date: 'May 2025',
    location: '',
    international: false,
    hasLink: true,
  },
  {
    title: 'Health Disparities in Endocrine Surgery',
    type: 'Conference Talk',
    venue: 'Academic Surgical Congress',
    date: 'February 2025',
    location: 'Phoenix, AZ',
    international: false,
  },
  {
    title: 'The #NYerORCoverChallenge Story',
    type: 'Keynote',
    venue: 'Midwest Women\'s Surgical Conference',
    date: 'April 2025',
    location: 'Ann Arbor, MI',
    international: false,
  },
]

const TYPE_COLORS: Record<string, string> = {
  Keynote: 'bg-accent text-white',
  'Grand Rounds': 'bg-accent-warm text-white',
  'Conference Talk': 'bg-accent/10 text-accent',
  Panel: 'bg-accent-warm/15 text-accent-warm',
  Podcast: 'bg-text-primary text-white',
  Interview: 'bg-bg-secondary text-text-primary',
  Webinar: 'bg-accent/10 text-accent',
}

export default function MediaPage() {
  const [activeType, setActiveType] = useState('All')

  const filtered = activeType === 'All'
    ? APPEARANCES
    : APPEARANCES.filter((a) => a.type === activeType)

  return (
    <>
      {/* ========== HERO ========== */}
      <section className="min-h-[calc(100vh-5rem)] flex items-center bg-bg-secondary overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-0 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-center">
            {/* Left — Text */}
            <div className="lg:col-span-3 space-y-8">
              <HeroEntrance delay={100}>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent/70">
                  Speaking &middot; Interviews &middot; Podcasts
                </p>
              </HeroEntrance>
              <HeroEntrance delay={200}>
                <h1 className="font-display text-hero font-bold tracking-display leading-[1.08] text-text-primary">
                  Talks, interviews, and public conversations.
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={350}>
                <p className="font-body text-lg text-text-muted leading-body max-w-xl">
                  From keynote addresses at national conferences to podcast conversations and
                  media interviews — selected speaking engagements and public appearances on
                  shared decision-making, overtreatment, health equity, and women in surgery.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={450}>
                <p className="font-mono text-[12px] text-text-muted/80 tracking-wide">
                  Keynotes &middot; Grand Rounds &middot; Panels &middot; Podcasts &middot; Webinars
                </p>
              </HeroEntrance>
              <HeroEntrance delay={550}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="#appearances"
                    className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                  >
                    View Appearances
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-8 py-3.5 border border-border text-text-primary font-body font-semibold text-sm rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    Invite Me to Speak
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Right — Photo */}
            <HeroEntrance delay={300} className="lg:col-span-2 relative hero-photo-entrance">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/conference-itc.jpg"
                  alt="Dr. Pitt at a conference presentation"
                  fill
                  className="object-cover"
                  priority
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* ========== APPEARANCES ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary" id="appearances">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Appearances</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                Selected Engagements
              </h2>
              <div className="animated-divider mb-8" />
            </div>
          </ScrollFadeIn>

          {/* Filter pills */}
          <ScrollFadeIn variant="fade-up" delay={100}>
            <div className="flex flex-wrap gap-2 mb-10">
              {TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveType(t)}
                  className={`px-5 py-2.5 font-mono text-xs uppercase tracking-wider rounded-full border transition-all duration-300 ${
                    activeType === t
                      ? 'bg-accent text-white border-accent shadow-sm'
                      : 'bg-white text-text-primary border-border/60 hover:border-accent/40 hover:-translate-y-0.5'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </ScrollFadeIn>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item, i) => (
              <ScrollFadeIn key={item.title + item.date} variant="fade-up" delay={i * 80}>
                <div className="animated-card p-7 bg-white rounded-2xl border border-border/60 flex flex-col gap-3 h-full">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-3 py-1 font-mono text-[10px] uppercase tracking-wider rounded-full ${TYPE_COLORS[item.type] || 'bg-bg-secondary text-text-primary'}`}>
                      {item.type}
                    </span>
                    {item.international && (
                      <span className="px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent border border-accent rounded-full">
                        International
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">{item.title}</h3>
                  <p className="font-body text-sm text-text-muted">{item.venue}</p>
                  <div className="flex items-center gap-3 mt-auto pt-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">{item.date}</span>
                    {item.location && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">{item.location}</span>
                      </>
                    )}
                  </div>
                  {item.hasLink && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent mt-1">
                      Listen / Watch
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </span>
                  )}
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INVITE ME TO SPEAK ========== */}
      <ConnectCTA
        heading="Invite Me to Speak"
        description="I speak on shared decision-making, thyroid cancer overtreatment, health equity, women in surgery, and the intersection of medicine and writing."
      />
    </>
  )
}
