'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import ConnectCTA from '@/components/ConnectCTA'
import { POSTS, CATEGORIES } from '@/data/posts'

export default function WritingPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredPosts = activeCategory === 'All'
    ? POSTS
    : POSTS.filter((p) => p.category === activeCategory)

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
                  Essays &middot; Patient Guides &middot; Commentary
                </p>
              </HeroEntrance>
              <HeroEntrance delay={200}>
                <h1 className="font-display text-hero font-bold tracking-display leading-[1.08] text-text-primary">
                  At the intersection of medicine, story, and argument.
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={350}>
                <p className="font-body text-lg text-text-muted leading-body max-w-xl">
                  I write about the questions that keep me up at night — overdiagnosis, equity,
                  the emotional weight of surgical decision-making, and the ongoing project of
                  building a more just profession. Some pieces are for patients. Some are for
                  colleagues. All are honest.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={450}>
                <p className="font-mono text-[12px] text-text-muted/80 tracking-wide">
                  Patient Guides &middot; Research Commentary &middot; Personal Essays
                </p>
              </HeroEntrance>
              <HeroEntrance delay={550}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="#blog"
                    className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                  >
                    Browse All Pieces
                  </Link>
                  <Link
                    href="#guides"
                    className="inline-flex items-center px-8 py-3.5 border border-border text-text-primary font-body font-semibold text-sm rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    Patient Resources
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Right — Photo */}
            <HeroEntrance delay={300} className="lg:col-span-2 relative hero-photo-entrance">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/closeup-portrait.jpg"
                  alt="Dr. Susan C. Pitt"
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

      {/* ========== BLOG POSTS ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary" id="blog">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Archive</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                Recent Pieces
              </h2>
              <div className="animated-divider mb-8" />
            </div>
          </ScrollFadeIn>

          {/* Filter pills */}
          <ScrollFadeIn variant="fade-up" delay={100}>
            <div className="flex flex-wrap gap-2 mb-10">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 font-mono text-xs uppercase tracking-wider rounded-full border transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-accent text-white border-accent shadow-sm'
                      : 'bg-white text-text-primary border-border/60 hover:border-accent/40 hover:-translate-y-0.5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollFadeIn>

          {/* Posts grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPosts.map((post, index) => (
              <ScrollFadeIn key={post.slug} variant="scale" delay={index * 100}>
                <Link href={`/writing/${post.slug}`} className="block h-full">
                  <article className="animated-card group p-7 bg-white rounded-2xl border border-border/60 flex flex-col h-full">
                    <span className="inline-block self-start font-mono text-[10px] uppercase tracking-widest text-accent-warm mb-5 px-3 py-1.5 bg-accent-warm/8 rounded-full">
                      {post.category}
                    </span>
                    <h2 className="font-display text-lg font-semibold leading-snug group-hover:text-accent transition-colors duration-300 mb-3 flex-1">
                      {post.title}
                    </h2>
                    <p className="font-body text-sm text-text-muted leading-relaxed mb-5">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-text-muted">
                        <span>{post.date}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>{post.readTime} read</span>
                      </div>
                      <svg className="w-4 h-4 text-accent/40 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </article>
                </Link>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TOOLKIT CALLOUT ========== */}
      <section className="py-24 lg:py-28 bg-bg-secondary" id="guides">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="scale">
            <div className="animated-card p-10 lg:p-12 bg-white border-2 border-accent/20 rounded-2xl text-center">
              <div className="w-12 h-12 rounded-xl bg-accent/[0.07] flex items-center justify-center mx-auto mb-6">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent mb-3">Patient Resource</p>
              <h2 className="font-display text-2xl lg:text-3xl font-bold tracking-display mb-4">
                Thyroid Cancer Treatment Choice Toolkit
              </h2>
              <p className="font-body text-text-muted leading-body max-w-xl mx-auto mb-8">
                A decision aid designed for patients with low-risk thyroid cancer who are
                weighing surgery against active surveillance. Developed through rigorous
                research and extensive patient input, the toolkit helps you understand the
                evidence, explore your values, and make a choice that feels right for you.
              </p>
              <Link
                href="/research#grants"
                className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
              >
                Learn More About the Toolkit
              </Link>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ========== CONTACT CTA ========== */}
      <ConnectCTA />
    </>
  )
}
