import Image from 'next/image'
import Link from 'next/link'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import PullQuote from '@/components/PullQuote'
import ConnectCTA from '@/components/ConnectCTA'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description:
    'From psychology to the operating room — the journey of Dr. Susan C. Pitt, endocrine surgeon and health services researcher at the University of Michigan.',
}

const TIMELINE = [
  {
    years: '1996–2000',
    title: 'BA in Psychology',
    institution: 'Boston College',
    desc: 'Built a foundation in human behavior and decision science that would later shape a patient-centered philosophy of surgical care.',
  },
  {
    years: '2000–2005',
    title: 'Doctor of Medicine',
    institution: 'Medical College of Wisconsin',
    desc: 'Earned her medical degree, developing early interests in surgical care, health services research, and evidence-based medicine.',
  },
  {
    years: '2005–2007',
    title: 'Surgery Residency',
    institution: 'Indiana University',
    desc: 'Began general surgery training, gaining broad surgical experience and sharpening clinical judgment.',
  },
  {
    years: '2007–2009',
    title: 'Research Fellow',
    institution: 'University of Wisconsin-Madison',
    desc: 'Deepened focus on endocrine surgery research, studying surgical outcomes and decision-making.',
  },
  {
    years: '2009–2012',
    title: 'Surgery Residency & Chief Resident',
    institution: 'Washington University in St. Louis',
    desc: 'Completed general surgery training and served as Chief Resident, leading teams and refining operative technique.',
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
    institution: 'Brigham and Women\'s / Harvard Medical School',
    desc: 'Completed an endocrine surgery fellowship at one of the nation\'s premier academic medical centers. Also held an instructorship at Harvard Medical School.',
  },
  {
    years: '2015–2021',
    title: 'Assistant → Associate Professor',
    institution: 'University of Wisconsin-Madison',
    desc: 'Built a nationally recognized research program focused on thyroid cancer overdiagnosis, shared decision-making, and health equity.',
  },
  {
    years: '2021–Present',
    title: 'Associate Professor & Vice Chair',
    institution: 'University of Michigan',
    desc: 'Leads the endocrine surgery research program, chairs the Michigan Women\'s Surgical Collaborative, and serves as Vice Chair for Faculty Development.',
  },
]

const VALUES = [
  {
    title: 'Shared Decision-Making',
    body: 'Every patient deserves to understand their options and have their values shape the plan.',
    icon: 'conversation',
  },
  {
    title: 'Health Equity',
    body: 'Access to excellent surgical care should not depend on race, income, or geography.',
    icon: 'equity',
  },
  {
    title: 'Intellectual Honesty',
    body: 'Good science means following the data, even when it challenges conventional practice.',
    icon: 'honesty',
  },
  {
    title: 'Generous Mentorship',
    body: 'The best investment I can make is in the next generation of surgeon-scientists.',
    icon: 'mentorship',
  },
]

const AWARDS = {
  National: [
    { name: 'Clinician Scientist Award', org: 'American Thyroid Association', year: '2024' },
    { name: 'AACE Young Investigator Award', org: 'American Association of Clinical Endocrinology', year: '2023' },
    { name: 'Surgical Research Faculty Scholar Award', org: 'American College of Surgeons', year: '2022' },
    { name: 'James IV Traveling Fellowship', org: 'James IV Association of Surgeons', year: '2022' },
    { name: 'Research Award', org: 'Association for Academic Surgery', year: '2021' },
    { name: 'Junior Member Award', org: 'Society of University Surgeons', year: '2020' },
  ],
  Regional: [
    { name: 'Research Award', org: 'Midwest Surgical Association', year: '2021' },
    { name: 'Young Investigator Award', org: 'Central Surgical Association', year: '2020' },
  ],
  Institutional: [
    { name: 'Faculty Excellence Award', org: 'University of Michigan Surgery', year: '2023' },
    { name: 'Innovation in Teaching Award', org: 'UW-Madison SMPH', year: '2020' },
    { name: 'Rising Star Award', org: 'UW-Madison DOM', year: '2019' },
    { name: 'GME Teaching Award', org: 'Washington University', year: '2012' },
  ],
}

const MEMBERSHIPS = [
  'American Thyroid Association (ATA)',
  'American College of Surgeons (ACS)',
  'Association for Academic Surgery (AAS)',
  'Society of University Surgeons (SUS)',
  'American Association of Endocrine Surgeons (AAES)',
  'Association of Women Surgeons (AWS)',
  'Society of Surgical Oncology (SSO)',
]

const EDITORIAL = [
  { journal: 'Thyroid', role: 'Associate Editor' },
  { journal: 'Annals of Surgery', role: 'Editorial Board' },
  { journal: 'Surgery', role: 'Editorial Board' },
  { journal: 'World Journal of Surgery', role: 'Editorial Board' },
  { journal: 'JAMA Surgery', role: 'Reviewer' },
]

export default function AboutPage() {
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
                  About &middot; Susan C. Pitt, MD, MPHS
                </p>
              </HeroEntrance>
              <HeroEntrance delay={200}>
                <h1 className="font-display text-hero font-bold tracking-display leading-[1.08] text-text-primary">
                  The long way from psychology to the operating room.
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={350}>
                <p className="font-body text-lg text-text-muted leading-body max-w-xl">
                  A career built on curiosity about how people make decisions — and a
                  commitment to making those decisions better, fairer, and more human.
                  From studying psychology at Boston College to leading endocrine surgery
                  research at the University of Michigan.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={450}>
                <p className="font-mono text-[12px] text-text-muted/80 tracking-wide">
                  Associate Professor of Surgery &middot; Vice Chair for Faculty Development &middot; University of Michigan
                </p>
              </HeroEntrance>
              <HeroEntrance delay={550}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="#biography"
                    className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                  >
                    Read My Story
                  </Link>
                  <Link
                    href="#recognition"
                    className="inline-flex items-center px-8 py-3.5 border border-border text-text-primary font-body font-semibold text-sm rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    Awards &amp; Credentials
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Right — Photo */}
            <HeroEntrance delay={300} className="lg:col-span-2 relative hero-photo-entrance">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/bio-portrait.jpg"
                  alt="Dr. Susan C. Pitt, professional portrait in gallery setting"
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

      {/* ========== BIOGRAPHY ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary" id="biography">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start">
            {/* Left — Prose */}
            <div className="lg:col-span-3">
              <ScrollFadeIn variant="blur">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Biography</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                  A Surgeon Who Asks Questions
                </h2>
                <div className="animated-divider mb-10" />
              </ScrollFadeIn>

              <div className="space-y-6 font-body text-text-muted leading-body text-[1.05rem]">
                <ScrollFadeIn variant="fade-up" delay={100}>
                  <p>
                    I didn&apos;t start in medicine. I studied psychology at Boston College,
                    fascinated by how people make decisions under uncertainty — a question
                    I&apos;m still pursuing two decades later, just with higher stakes.
                  </p>
                </ScrollFadeIn>
                <ScrollFadeIn variant="fade-up" delay={150}>
                  <p>
                    Medical school at the Medical College of Wisconsin introduced me to surgery.
                    I completed residency across Indiana University and Washington University in
                    St. Louis, where I served as chief resident. I earned a Master of Population
                    Health Science at Washington University, training in the methods I&apos;d need
                    to study surgical decision-making.
                  </p>
                </ScrollFadeIn>
                <ScrollFadeIn variant="fade-up" delay={200}>
                  <p>
                    A research fellowship at UW-Madison deepened my focus on endocrine surgery.
                    A clinical fellowship at Brigham and Women&apos;s Hospital and Massachusetts
                    General refined my operative approach. I also held an instructorship at
                    Harvard Medical School.
                  </p>
                </ScrollFadeIn>
                <ScrollFadeIn variant="fade-up" delay={250}>
                  <p>
                    I joined the faculty at UW-Madison in 2015 and built a research program
                    around a deceptively simple question: when we find low-risk thyroid cancer,
                    are we treating it too aggressively? The answer, increasingly, is yes — and
                    the reasons involve fear, habit, misaligned incentives, and the difficulty of
                    sitting with uncertainty.
                  </p>
                </ScrollFadeIn>
                <ScrollFadeIn variant="fade-up" delay={300}>
                  <p>
                    In 2021 I moved to the University of Michigan, where I serve as Associate
                    Professor of Surgery and Vice Chair for Faculty Development. I lead the
                    endocrine surgery research program, chair the Michigan Women&apos;s Surgical
                    Collaborative, and see patients with thyroid, parathyroid, and adrenal
                    conditions. I&apos;m board certified by the American Board of Surgery with a
                    Focused Practice Designation in Thyroid and Parathyroid Surgery.
                  </p>
                </ScrollFadeIn>
              </div>

              <ScrollFadeIn variant="fade-up" delay={350}>
                <div className="mt-10">
                  <PullQuote
                    quote="Outside the clinic, I write. My essays explore the emotional texture of surgical life — the weight of decisions made under uncertainty, the privilege and burden of holding someone's trust, and the slow work of making a profession more just."
                  />
                </div>
              </ScrollFadeIn>
            </div>

            {/* Right — Photos */}
            <div className="lg:col-span-2 space-y-5">
              <ScrollFadeIn variant="fade-right">
                <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
                  <div className="aspect-[4/3] relative">
                    <Image
                      src="/images/speaking-podium.jpg"
                      alt="Dr. Pitt presenting at a national conference"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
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
                        alt="Pitt Lab team outing"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 20vw"
                      />
                    </div>
                  </div>
                  <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                    <div className="aspect-square relative">
                      <Image
                        src="/images/conference-selfie.jpg"
                        alt="Dr. Pitt with colleagues at a conference"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 20vw"
                      />
                    </div>
                  </div>
                </div>
              </ScrollFadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CAREER TIMELINE ========== */}
      <section className="py-24 lg:py-28 bg-bg-secondary" id="timeline">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="text-center mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Career Path</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                Training &amp; Appointments
              </h2>
              <div className="animated-divider mx-auto" />
              <p className="font-body text-lg text-text-muted leading-body max-w-2xl mx-auto mt-6">
                From Boston College to the Medical College of Wisconsin to Indiana, Washington
                University, Brigham and Women&apos;s, Wisconsin, and the University of Michigan —
                building a career at the intersection of surgical excellence, rigorous research,
                and compassionate care.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-border/60" />

            <div className="space-y-0">
              {TIMELINE.map((item, index) => (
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

      {/* ========== VALUES ========== */}
      <section className="py-28 lg:py-36 bg-bg-primary overflow-hidden relative" id="values">
        {/* Floating accent dots */}
        <div className="float-dot" style={{ left: '10%', bottom: '20%', animationDelay: '0s' }} />
        <div className="float-dot" style={{ left: '45%', bottom: '10%', animationDelay: '2s' }} />
        <div className="float-dot" style={{ left: '80%', bottom: '25%', animationDelay: '4s' }} />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
          <ScrollFadeIn variant="blur">
            <div className="text-center mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-4">Philosophy</p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-display text-text-primary mb-4">
                Values &amp; Approach
              </h2>
              <div className="animated-divider mx-auto" />
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {VALUES.map((v, index) => (
              <ScrollFadeIn key={v.title} variant="scale" delay={index * 150} className="h-full">
                <div className="stagger-child animated-card rounded-2xl p-8 lg:p-10 bg-white border border-border/60 h-full">
                  {/* Icon */}
                  <div className="animated-icon w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center mb-6">
                    {v.icon === 'conversation' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                      </svg>
                    )}
                    {v.icon === 'equity' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
                      </svg>
                    )}
                    {v.icon === 'honesty' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                      </svg>
                    )}
                    {v.icon === 'mentorship' && (
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                      </svg>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3">{v.title}</h3>
                  <p className="font-body text-text-muted leading-body">{v.body}</p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AWARDS & HONORS ========== */}
      <section className="py-24 lg:py-28 bg-bg-secondary" id="recognition">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="text-center mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Recognition</p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-display mb-4">
                Awards &amp; Honors
              </h2>
              <div className="animated-divider mx-auto" />
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {Object.entries(AWARDS).map(([level, items], colIndex) => (
              <ScrollFadeIn key={level} variant="fade-up" delay={colIndex * 150}>
                <div className="bg-white rounded-2xl border border-border/60 p-8 lg:p-10 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-accent/[0.07] flex items-center justify-center">
                      {level === 'National' && (
                        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0" />
                        </svg>
                      )}
                      {level === 'Regional' && (
                        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                      )}
                      {level === 'Institutional' && (
                        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
                        </svg>
                      )}
                    </div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-accent">{level}</h3>
                  </div>
                  <ul className="space-y-4">
                    {items.map((a) => (
                      <li key={a.name + a.year} className="border-l-2 border-accent/20 pl-4">
                        <p className="font-display text-sm font-semibold text-text-primary">{a.name}</p>
                        <p className="font-body text-xs text-text-muted mt-0.5">
                          {a.org} &middot; {a.year}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CREDENTIALS ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="text-center mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Credentials</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                Certifications, Memberships &amp; Editorial Roles
              </h2>
              <div className="animated-divider mx-auto" />
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            {/* Board Certifications */}
            <ScrollFadeIn variant="fade-up" delay={0}>
              <div className="animated-card rounded-2xl p-8 lg:p-10 bg-white border border-border/60 h-full">
                <div className="animated-icon w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center mb-6">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                </div>
                <h3 className="font-display text-lg font-bold mb-4">Board Certifications</h3>
                <ul className="space-y-3">
                  <li className="font-body text-sm text-text-muted leading-relaxed border-l-2 border-accent/20 pl-4">
                    American Board of Surgery — General Surgery
                  </li>
                  <li className="font-body text-sm text-text-muted leading-relaxed border-l-2 border-accent/20 pl-4">
                    Focused Practice Designation — Thyroid and Parathyroid Surgery
                  </li>
                </ul>
              </div>
            </ScrollFadeIn>

            {/* Professional Memberships */}
            <ScrollFadeIn variant="fade-up" delay={150}>
              <div className="animated-card rounded-2xl p-8 lg:p-10 bg-white border border-border/60 h-full">
                <div className="animated-icon w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center mb-6">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-lg font-bold mb-4">Professional Memberships</h3>
                <ul className="space-y-2.5">
                  {MEMBERSHIPS.map((m) => (
                    <li key={m} className="font-body text-sm text-text-muted leading-relaxed border-l-2 border-accent/20 pl-4">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollFadeIn>

            {/* Editorial Roles */}
            <ScrollFadeIn variant="fade-up" delay={300}>
              <div className="animated-card rounded-2xl p-8 lg:p-10 bg-white border border-border/60 h-full">
                <div className="animated-icon w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center mb-6">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                </div>
                <h3 className="font-display text-lg font-bold mb-4">Editorial Roles</h3>
                <ul className="space-y-2.5">
                  {EDITORIAL.map((e) => (
                    <li key={e.journal} className="font-body text-sm text-text-muted leading-relaxed border-l-2 border-accent/20 pl-4">
                      <span className="font-semibold text-text-primary">{e.journal}</span>
                      <span className="text-text-muted"> — {e.role}</span>
                    </li>
                  ))}
                </ul>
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
