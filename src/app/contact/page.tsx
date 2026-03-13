'use client'

import { useState, FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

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
                  Contact &middot; Collaborate &middot; Connect
                </p>
              </HeroEntrance>
              <HeroEntrance delay={200}>
                <h1 className="font-display text-hero font-bold tracking-display leading-[1.08] text-text-primary">
                  Let&apos;s start a conversation.
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={350}>
                <p className="font-body text-lg text-text-muted leading-body max-w-xl">
                  Whether you&apos;re a patient with questions, a collaborator interested in my
                  research, a journalist on deadline, or a conference organizer looking for a
                  speaker — I&apos;d love to hear from you.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={450}>
                <p className="font-mono text-[12px] text-text-muted/80 tracking-wide">
                  University of Michigan &middot; Department of Surgery &middot; Ann Arbor, MI
                </p>
              </HeroEntrance>
              <HeroEntrance delay={550}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="#form"
                    className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                  >
                    Send a Message
                  </Link>
                  <a
                    href="mailto:susanpitt@med.umich.edu"
                    className="inline-flex items-center px-8 py-3.5 border border-border text-text-primary font-body font-semibold text-sm rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    Email Directly
                  </a>
                </div>
              </HeroEntrance>
            </div>

            {/* Right — Photo */}
            <HeroEntrance delay={300} className="lg:col-span-2 relative hero-photo-entrance">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/headshot.jpg"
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

      {/* ========== FORM + SIDEBAR ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary" id="form">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Message</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                Send a Message
              </h2>
              <div className="animated-divider" />
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <ScrollFadeIn variant="fade-up" delay={100}>
                {submitted ? (
                  <div className="animated-card p-10 lg:p-12 bg-white rounded-2xl border border-border/60 text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h2 className="font-display text-2xl font-bold mb-3">Message Sent</h2>
                    <p className="font-body text-text-muted leading-body max-w-md mx-auto">
                      Thank you for reaching out. I&apos;ll do my best to respond within a few
                      business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="animated-card p-8 lg:p-10 bg-white rounded-2xl border border-border/60 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3.5 bg-bg-primary border border-border/60 rounded-xl font-body text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3.5 bg-bg-primary border border-border/60 rounded-xl font-body text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                        Subject
                      </label>
                      <select
                        id="subject"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3.5 bg-bg-primary border border-border/60 rounded-xl font-body text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors appearance-none"
                      >
                        <option value="">Select a topic</option>
                        <option value="patient">Patient Inquiry</option>
                        <option value="research">Research Collaboration</option>
                        <option value="media">Media / Press</option>
                        <option value="speaking">Speaking Invitation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3.5 bg-bg-primary border border-border/60 rounded-xl font-body text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors resize-none"
                        placeholder="Your message..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full md:w-auto px-8 py-3.5 bg-accent text-white font-body font-semibold rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </ScrollFadeIn>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <ScrollFadeIn variant="fade-right" delay={150}>
                <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
                  <div className="aspect-square relative">
                    <Image
                      src="/images/closeup-portrait.jpg"
                      alt="Dr. Susan C. Pitt"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                </div>
              </ScrollFadeIn>

              <ScrollFadeIn variant="fade-right" delay={250}>
                <div className="animated-card p-7 bg-white rounded-2xl border border-border/60 space-y-5">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Office</h3>
                    <p className="font-body text-sm text-text-muted leading-relaxed">
                      1500 E. Medical Center Dr.
                      <br />
                      Ann Arbor, MI 48109
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Phone</h3>
                    <a href="tel:7349365738" className="font-body text-sm text-text-muted hover:text-accent transition-colors">
                      (734) 936-5738
                    </a>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Email</h3>
                    <a href="mailto:susanpitt@med.umich.edu" className="font-body text-sm text-text-muted hover:text-accent transition-colors break-all">
                      susanpitt@med.umich.edu
                    </a>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Links</h3>
                    <div className="space-y-2.5">
                      <a
                        href="https://medicine.umich.edu/dept/surgery/susan-pitt-md"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-body text-sm text-text-muted hover:text-accent transition-colors"
                      >
                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        University of Michigan Profile
                      </a>
                      <a
                        href="https://twitter.com/susieqp8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-body text-sm text-text-muted hover:text-accent transition-colors"
                      >
                        <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                        @susieqp8
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollFadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
