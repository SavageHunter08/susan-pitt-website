import Image from 'next/image'
import Link from 'next/link'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import CountUp from '@/components/CountUp'
import PullQuote from '@/components/PullQuote'
import ConnectCTA from '@/components/ConnectCTA'
import { POSTS } from '@/data/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Susan C. Pitt, MD, MPHS — Endocrine Surgeon, Researcher, Writer',
  description:
    'Endocrine surgeon and health services researcher at the University of Michigan. Studying shared decision-making, overdiagnosis, and health equity in thyroid cancer care.',
}

const TOPIC_PILLS = [
  { label: 'Thyroid Cancer Overtreatment', href: '/expertise#thyroid' },
  { label: 'Shared Decision-Making', href: '/research#focus' },
  { label: 'Health Disparities', href: '/advocacy#equity' },
  { label: 'Patient-Reported Outcomes', href: '/research#focus' },
  { label: 'Women in Surgery', href: '/advocacy#women' },
  { label: 'Active Surveillance', href: '/research#focus' },
  { label: 'Surgical Education', href: '/research#team' },
  { label: 'Patient Resources', href: '/writing#guides' },
]

const IMPACT_STATS = [
  { end: 100, suffix: '+', label: 'Publications', desc: 'Peer-reviewed articles and commentaries in top journals', icon: 'publication' },
  { prefix: '$', end: 2, suffix: 'M+', label: 'NIH/NCI Funding', desc: 'Federal grants supporting research on overdiagnosis and equity', icon: 'funding' },
  { end: 30, suffix: '+', label: 'Trainees Mentored', desc: 'Residents, fellows, and students shaped by mentorship', icon: 'mentorship' },
  { end: 20, suffix: '+', label: 'Years in Surgery', desc: 'Decades of clinical practice and academic leadership', icon: 'experience' },
  { end: 25, suffix: '+', label: 'Awards', desc: 'Recognitions for research, teaching, and advocacy', icon: 'award' },
  { end: 53, suffix: '+', label: 'Countries Reached', desc: 'Global impact through the #NYerORCoverChallenge campaign', icon: 'global' },
]

const CAREER_TIMELINE = [
  {
    years: '1996–2000',
    title: 'BA in Psychology',
    institution: 'Boston College',
    desc: 'Earned a Bachelor of Arts in Psychology, building a foundation in human behavior and the social sciences that would later inform a patient-centered approach to surgical care.',
  },
  {
    years: '2000–2005',
    title: 'Doctor of Medicine',
    institution: 'Medical College of Wisconsin',
    desc: 'Earned her medical degree, developing early interests in surgical care, health services research, and evidence-based medicine.',
  },
  {
    years: '2005–2012',
    title: 'General Surgery Residency',
    institution: 'Indiana University → Washington University',
    desc: 'Completed general surgery training across two institutions, gaining broad surgical experience and serving as Chief Resident at Washington University.',
  },
  {
    years: '2012–2014',
    title: 'MPHS & Research Training',
    institution: 'Washington University in St. Louis',
    desc: 'Earned a Master of Population Health Science, building the methodological foundation for a career in surgical health services research.',
  },
  {
    years: '2014–2015',
    title: 'Endocrine Surgery Fellow',
    institution: 'Brigham and Women\'s Hospital / Harvard Medical School',
    desc: 'Completed an endocrine surgery fellowship at one of the nation\'s premier academic medical centers, refining expertise in thyroid, parathyroid, and adrenal operations.',
  },
  {
    years: '2015–2021',
    title: 'Assistant → Associate Professor',
    institution: 'University of Wisconsin-Madison',
    desc: 'Built a nationally recognized research program focused on thyroid cancer overdiagnosis, shared decision-making, and health equity in endocrine surgery.',
  },
  {
    years: '2021–Present',
    title: 'Associate Professor & Vice Chair',
    institution: 'University of Michigan',
    desc: 'Leads the endocrine surgery research program, chairs the Michigan Women\'s Surgical Collaborative, and serves as Vice Chair for Faculty Development.',
  },
]

const RESEARCH_CARDS = [
  {
    title: 'Shared Decision-Making',
    body: "How do we help patients with low-risk thyroid cancer choose between surgery and surveillance? I build and test tools that bring patients' values into the conversation.",
    stat: '28 pubs',
    href: '/research#focus',
  },
  {
    title: 'Overdiagnosis & Overtreatment',
    body: "Thyroid cancer is found more often now — but not because it's more dangerous. I study how to reduce unnecessary surgery without missing cancers that matter.",
    stat: '22 pubs',
    href: '/research#focus',
  },
  {
    title: 'Health Disparities',
    body: "Who gets access to the best endocrine surgical care — and who doesn't? My team investigates how race, income, geography, and insurance shape outcomes.",
    stat: '15 pubs',
    href: '/research#focus',
  },
  {
    title: 'Patient-Reported Outcomes',
    body: "What matters most to patients isn't always what we measure. I develop instruments that capture quality of life, worry, and recovery after surgery.",
    stat: '12 pubs',
    href: '/research#focus',
  },
]

const FEATURED_POSTS = POSTS.slice(0, 4)


export default function HomePage() {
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
                  Endocrine Surgeon &middot; Researcher &middot; Writer &middot; Advocate
                </p>
              </HeroEntrance>
              <HeroEntrance delay={200}>
                <h1 className="font-display text-hero font-bold tracking-display leading-[1.08] text-text-primary">
                  Better decisions. Less unnecessary treatment. More equitable care.
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={350}>
                <p className="font-body text-lg text-text-muted leading-body max-w-xl">
                  I&apos;m Susan Pitt — an endocrine surgeon and health services researcher at the
                  University of Michigan. I operate on thyroids, parathyroids, and adrenals. I study
                  how fear and bias shape treatment decisions. I write about what it means to care for
                  people during uncertain moments. And I work to make surgery more equitable for everyone.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={450}>
                <p className="font-mono text-[12px] text-text-muted/80 tracking-wide">
                  Associate Professor of Surgery &middot; Vice Chair for Faculty Development
                </p>
              </HeroEntrance>
              <HeroEntrance delay={550}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/research"
                    className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                  >
                    See My Work
                  </Link>
                  <Link
                    href="/writing"
                    className="inline-flex items-center px-8 py-3.5 border-2 border-text-primary/20 bg-white/60 text-text-primary font-body font-semibold text-sm rounded-full hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300 shadow-sm"
                  >
                    Read Something I Wrote
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Right — Photo */}
            <HeroEntrance delay={300} className="lg:col-span-2 relative hero-photo-entrance">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/speaking-mwsc.jpg"
                  alt="Dr. Susan C. Pitt speaking at the MWSC 2024 conference"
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

      {/* ========== TOPIC PILLS ========== */}
      <section className="py-24 lg:py-32 bg-bg-primary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <ScrollFadeIn variant="blur">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Areas of Focus</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-display mb-4">
              What I Focus On
            </h2>
            <div className="animated-divider mx-auto mb-12" />
          </ScrollFadeIn>
          <ScrollFadeIn variant="fade-up" delay={150}>
            <div className="flex flex-wrap justify-center gap-4">
              {TOPIC_PILLS.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="stagger-child px-7 py-3.5 bg-bg-secondary text-text-primary font-mono text-[13px] uppercase tracking-wider rounded-full border border-border/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/[0.06] hover:border-accent/30"
                >
                  {pill.label}
                </Link>
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ========== IMPACT NUMBERS ========== */}
      <section className="py-28 lg:py-36 bg-bg-secondary overflow-hidden relative">
        {/* Floating accent dots */}
        <div className="float-dot" style={{ left: '8%', bottom: '20%', animationDelay: '0s' }} />
        <div className="float-dot" style={{ left: '22%', bottom: '10%', animationDelay: '1.5s' }} />
        <div className="float-dot" style={{ left: '50%', bottom: '15%', animationDelay: '3s' }} />
        <div className="float-dot" style={{ left: '72%', bottom: '8%', animationDelay: '4.5s' }} />
        <div className="float-dot" style={{ left: '88%', bottom: '25%', animationDelay: '2s' }} />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
          <ScrollFadeIn variant="blur">
            <div className="text-center mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-4">By the Numbers</p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-display text-text-primary mb-4">
                Impact at a Glance
              </h2>
              <div className="animated-divider mx-auto" />
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {IMPACT_STATS.map((stat, index) => (
                <ScrollFadeIn key={stat.label} variant="scale" delay={index * 150} className="h-full">
                <div
                  className="stagger-child animated-card rounded-2xl p-8 lg:p-10 bg-white border border-border/60 h-full"
                >
                  {/* Icon */}
                  <div className="animated-icon w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center mb-6">
                    {stat.icon === 'publication' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                    )}
                    {stat.icon === 'funding' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" /></svg>
                    )}
                    {stat.icon === 'mentorship' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
                    )}
                    {stat.icon === 'experience' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    )}
                    {stat.icon === 'award' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0" /></svg>
                    )}
                    {stat.icon === 'global' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
                    )}
                  </div>
                  {/* Number */}
                  <div className="impact-number font-display text-5xl lg:text-6xl font-bold tracking-display text-accent mb-2">
                    <CountUp
                      end={stat.end}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      duration={2000}
                    />
                  </div>
                  {/* Label */}
                  <p className="font-mono text-xs uppercase tracking-widest text-text-muted mb-3">
                    {stat.label}
                  </p>
                  {/* Description */}
                  <p className="font-body text-sm text-text-muted/70 leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
                </ScrollFadeIn>
              ))}
            </div>
        </div>
      </section>

      {/* ========== CAREER TIMELINE ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="text-center mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Career</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                A Path of Purpose
              </h2>
              <div className="animated-divider mx-auto" />
              <p className="font-body text-lg text-text-muted leading-body max-w-2xl mx-auto mt-6">
                From Boston College to the Medical College of Wisconsin to Indiana, Washington University, Brigham and Women&apos;s, Wisconsin, and the University of Michigan — building a career at the intersection of surgical excellence, rigorous research, and compassionate care.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-border/60" />

            <div className="space-y-0">
              {CAREER_TIMELINE.map((item, index) => (
                <ScrollFadeIn key={index} variant="fade-up" delay={index * 80} threshold={0.2}>
                  <div className="relative flex items-start gap-8 pb-12 last:pb-0">
                    {/* Dot */}
                    <div className="relative z-10 w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-3 h-3 rounded-full bg-accent border-2 border-white shadow-sm" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-2">
                      <span className="font-mono text-xs text-accent tracking-wider">{item.years}</span>
                      <h3 className="font-display text-lg font-semibold mt-1 mb-0.5">{item.title}</h3>
                      <p className="font-body text-sm italic text-text-muted/80 mb-2">{item.institution}</p>
                      <p className="font-body text-sm text-text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollFadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== RESEARCH CARDS ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-14">
            <ScrollFadeIn variant="fade-left">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Research</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                  Four Pillars of My Work
                </h2>
                <div className="animated-divider mb-6" />
                <p className="font-body text-text-muted leading-body max-w-lg">
                  My research program sits at the intersection of surgery and health services — asking not just what we can do, but what we should do, and for whom.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn variant="fade-right" delay={100}>
              <div className="relative photo-hover rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
                <div className="aspect-[16/10] relative">
                  <Image
                    src="/images/team-chop.jpg"
                    alt="Pitt Lab team at the WSC 2024 conference"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </ScrollFadeIn>
          </div>
          <ScrollFadeIn variant="fade-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {RESEARCH_CARDS.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="stagger-child animated-card group block bg-white rounded-2xl border border-border/60"
                >
                  <div className="p-8">
                    <h3 className="font-display text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="font-body text-text-muted leading-body mb-5">{card.body}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-accent/70 uppercase tracking-wider">
                        {card.stat}
                      </span>
                      <svg className="w-4 h-4 text-accent/40 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ========== RECENT WRITING ========== */}
      <section className="py-24 lg:py-28 bg-bg-secondary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="fade-up">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Writing</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display">
                  Recent Pieces
                </h2>
                <div className="animated-divider mt-4" />
              </div>
              <Link
                href="/writing"
                className="hidden md:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent hover:text-accent-hover transition-colors duration-300"
              >
                View all writing
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Featured post — large card */}
            <ScrollFadeIn variant="scale" delay={100}>
              <Link href={`/writing/${FEATURED_POSTS[0].slug}`} className="block h-full">
                <article className="animated-card group relative p-8 lg:p-10 bg-white rounded-2xl border border-border/60 flex flex-col h-full overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-warm" />
                  <span className="inline-block self-start font-mono text-[10px] uppercase tracking-widest text-accent-warm mb-4 px-3 py-1.5 bg-accent-warm/8 rounded-full">
                    {FEATURED_POSTS[0].category}
                  </span>
                  <h3 className="font-display text-2xl lg:text-3xl font-bold leading-snug group-hover:text-accent transition-colors duration-300 mb-4">
                    {FEATURED_POSTS[0].title}
                  </h3>
                  <p className="font-body text-text-muted leading-relaxed mb-6 flex-1">
                    {FEATURED_POSTS[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/40">
                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-text-muted">
                      <span>{FEATURED_POSTS[0].date}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{FEATURED_POSTS[0].readTime} read</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent group-hover:text-accent-hover transition-colors duration-300">
                      Read
                      <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </article>
              </Link>
            </ScrollFadeIn>

            {/* Right column — 3 stacked cards */}
            <div className="flex flex-col gap-5">
              {FEATURED_POSTS.slice(1, 4).map((post, index) => (
                <ScrollFadeIn key={post.slug} variant="fade-up" delay={200 + index * 100}>
                  <Link href={`/writing/${post.slug}`} className="block">
                    <article className="animated-card group p-6 bg-white rounded-2xl border border-border/60 flex items-start gap-5">
                      <div className="w-1 self-stretch rounded-full bg-gradient-to-b from-accent to-accent-warm/40 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2.5">
                          <span className="font-mono text-[9px] uppercase tracking-widest text-accent-warm px-2.5 py-1 bg-accent-warm/8 rounded-full">
                            {post.category}
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                            {post.readTime}
                          </span>
                        </div>
                        <h3 className="font-display text-base lg:text-lg font-semibold leading-snug group-hover:text-accent transition-colors duration-300 mb-2">
                          {post.title}
                        </h3>
                        <p className="font-body text-sm text-text-muted leading-relaxed line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>
                      <svg className="w-4 h-4 text-accent/30 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300 shrink-0 mt-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </article>
                  </Link>
                </ScrollFadeIn>
              ))}
            </div>
          </div>

          <div className="md:hidden mt-8 text-center">
            <Link
              href="/writing"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent hover:text-accent-hover transition-colors"
            >
              View all writing
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== ADVOCACY SPOTLIGHT ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollFadeIn variant="fade-left">
              <div className="space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted">Advocacy</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display">
                  Changing Who Surgery Is For
                </h2>
                <div className="animated-divider" />
                <p className="font-body text-text-muted leading-relaxed">
                  As chair of the Michigan Women&apos;s Surgical Collaborative and Vice Chair for
                  Faculty Development, I work to make surgery a profession that serves and includes
                  everyone. Through the #NYerORCoverChallenge, our campaign reached 90.2 million
                  people across 53 countries on 7 continents — challenging assumptions about who
                  belongs in the operating room.
                </p>
                <p className="font-body text-text-muted leading-relaxed">
                  Our research documents that women surgeons earn $2.5 million less over a career
                  than their male colleagues. Data like this fuels real change — in pay, policy,
                  and culture.
                </p>
                <PullQuote
                  quote="The question that drives my work is not whether we can operate — but whether we should, and how to help each patient navigate that question for themselves."
                />
                <Link
                  href="/advocacy"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors duration-300"
                >
                  Learn more about advocacy work
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </ScrollFadeIn>
            <div className="space-y-5">
              <ScrollFadeIn variant="fade-right">
                <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
                  <div className="aspect-[4/3] relative">
                    <Image
                      src="/images/speaking-conference.jpg"
                      alt="Dr. Pitt, professional portrait"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </ScrollFadeIn>
              <ScrollFadeIn variant="scale" delay={150}>
                <div className="grid grid-cols-2 gap-5">
                  <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                    <div className="aspect-square relative">
                      <Image
                        src="/images/team-casual.jpg"
                        alt="Pitt Lab team ice cream outing, 2024"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                  </div>
                  <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                    <div className="aspect-square relative">
                      <Image
                        src="/images/team-trainees.jpg"
                        alt="FinTox team at the Summer Olympics 2024"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                  </div>
                </div>
              </ScrollFadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ========== THE BOOK ========== */}
      <section className="py-24 lg:py-28 bg-bg-secondary">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Text */}
            <ScrollFadeIn variant="fade-up">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent mb-3">
                  Coming Soon
                </p>
                <div className="w-12 h-[3px] bg-accent mb-8" />
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-6">
                  The Book
                </h2>
                <div className="space-y-5 font-body text-text-muted leading-body text-[1.05rem]">
                  <p>
                    Dr. Pitt is developing her first book — a work that weaves personal narrative, patient stories, and rigorous evidence into an accessible examination of how modern medicine sometimes does too much, and what it means to reclaim a more thoughtful, patient-centered practice.
                  </p>
                  <p>
                    Drawing on two decades in the operating room and years of research on overdiagnosis and shared decision-making, the book asks uncomfortable questions about the gap between what we can do and what we should do — and why the answer matters for every patient.
                  </p>
                </div>
                <p className="font-body text-sm italic text-text-muted/60 mt-6">
                  Manuscript in progress. Publication details forthcoming.
                </p>
              </div>
            </ScrollFadeIn>

            {/* Right — Book placeholder */}
            <ScrollFadeIn variant="fade-left" delay={150}>
              <div className="flex justify-center">
                <div className="w-[280px] bg-white rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.08)] border border-border/40 p-10 text-center">
                  <div className="pt-8 pb-6">
                    <div className="w-12 h-[3px] bg-accent mx-auto mb-6" />
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-3">
                      Forthcoming
                    </p>
                    <h3 className="font-display text-xl font-bold mb-2">Title TBA</h3>
                    <p className="font-body text-sm text-text-muted">Susan C. Pitt, MD, MPHS</p>
                    <div className="w-10 h-[2px] bg-accent/30 mx-auto mt-6" />
                  </div>
                </div>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* ========== CONTACT CTA ========== */}
      <ConnectCTA />
    </>
  )
}
