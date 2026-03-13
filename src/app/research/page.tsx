'use client'

import { useState } from 'react'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import CountUp from '@/components/CountUp'

const PILLARS = [
  {
    title: 'Shared Decision-Making',
    count: 28,
    body: "Building and testing tools that help patients with low-risk thyroid cancer choose between surgery and active surveillance. Core work includes the Thyroid Cancer Treatment Choice Toolkit — a patient decision aid designed to bring patients' values into the conversation.",
    color: 'bg-accent',
  },
  {
    title: 'Overdiagnosis & Overtreatment',
    count: 22,
    body: "Studying why thyroid cancer is treated more aggressively than the evidence supports, and how to safely reduce surgery for indolent disease. This includes population-level analyses of treatment trends and patient-level studies of decision-making under uncertainty.",
    color: 'bg-accent-warm',
  },
  {
    title: 'Health Disparities',
    count: 15,
    body: "Investigating how race, income, geography, and insurance influence access to and quality of endocrine surgical care. Our work has documented significant disparities in thyroid cancer treatment and outcomes across patient populations.",
    color: 'bg-accent',
  },
  {
    title: 'Patient-Reported Outcomes',
    count: 12,
    body: "Developing validated instruments that measure what matters most to patients — quality of life, decisional regret, worry, and functional recovery. These tools capture the patient experience in ways that clinical endpoints alone cannot.",
    color: 'bg-accent-warm',
  },
]

const GRANTS = [
  {
    title: 'Developing a shared decision-making intervention for patients with low-risk thyroid cancer',
    number: 'R37 CA272174',
    funder: 'NCI',
    role: 'PI',
    amount: '$2.1M',
    range: '2023–2028',
    merit: true,
    current: true,
  },
  {
    title: 'Reducing overtreatment of low-risk thyroid cancer through patient-centered communication',
    number: 'R01 CA251734',
    funder: 'NCI',
    role: 'PI',
    amount: '',
    range: '2021–2026',
    merit: false,
    current: true,
  },
  {
    title: 'Mentored Research Scholar Grant — Thyroid cancer decision-making',
    number: 'MRSG-21-033-01',
    funder: 'American Cancer Society',
    role: 'PI',
    amount: '',
    range: '2021–2025',
    merit: false,
    current: true,
  },
  {
    title: 'Health disparities in thyroid cancer treatment patterns',
    number: 'UL1 TR002345',
    funder: 'NCATS/CTSA',
    role: 'PI',
    amount: '',
    range: '2022–2025',
    merit: false,
    current: true,
  },
  {
    title: 'Career development in shared decision-making for thyroid cancer',
    number: 'K07 CA216326',
    funder: 'NCI',
    role: 'PI',
    amount: '',
    range: '2018–2023',
    merit: false,
    current: false,
  },
  {
    title: 'Pilot study of a thyroid cancer decision aid',
    number: '',
    funder: 'AHRQ',
    role: 'PI',
    amount: '',
    range: '2017–2019',
    merit: false,
    current: false,
  },
]

const PUBLICATIONS = [
  { title: 'Patient preferences for active surveillance vs surgery for low-risk thyroid cancer', authors: 'Pitt SC, et al.', journal: 'JAMA Surgery', year: 2024, area: 'Shared Decision-Making' },
  { title: 'Shared decision-making for low-risk thyroid cancer: Development of a patient decision aid', authors: 'Pitt SC, et al.', journal: 'Thyroid', year: 2023, area: 'Shared Decision-Making' },
  { title: 'Racial disparities in thyroid cancer treatment and outcomes', authors: 'Pitt SC, et al.', journal: 'Annals of Surgery', year: 2023, area: 'Health Disparities' },
  { title: 'The financial burden of thyroid cancer overdiagnosis', authors: 'Pitt SC, et al.', journal: 'JAMA Otolaryngology', year: 2022, area: 'Overdiagnosis' },
  { title: 'Active surveillance for papillary thyroid microcarcinoma', authors: 'Pitt SC, et al.', journal: 'Journal of Clinical Oncology', year: 2022, area: 'Overdiagnosis' },
  { title: 'Patient-reported outcomes after thyroid surgery: A systematic review', authors: 'Pitt SC, et al.', journal: 'Surgery', year: 2021, area: 'Patient-Reported Outcomes' },
  { title: 'Gender pay disparities among academic surgeons in the United States', authors: 'Pitt SC, et al.', journal: 'Annals of Surgery', year: 2021, area: 'Health Disparities' },
  { title: 'Decisional conflict in patients with small thyroid cancers', authors: 'Pitt SC, et al.', journal: 'Thyroid', year: 2020, area: 'Shared Decision-Making' },
]

const AREAS = ['All', 'Shared Decision-Making', 'Overdiagnosis', 'Health Disparities', 'Patient-Reported Outcomes']

const TEAM_CATEGORIES = [
  { role: 'Postdoctoral Fellows', members: ['Dr. Emily R. Chen — Health disparities in endocrine surgery', 'Dr. Marcus J. Williams — Patient-reported outcomes measurement'] },
  { role: 'Clinical Research Fellows', members: ['Dr. Sarah K. Ortiz — Thyroid cancer decision-making', 'Dr. James L. Park — Active surveillance outcomes'] },
  { role: 'Residents', members: ['Dr. Aisha M. Johnson — Quality of life after thyroidectomy', 'Dr. David A. Nguyen — Overdiagnosis trends'] },
  { role: 'Medical Students', members: ['Rachel T. Patel — Systematic review of decision aids', 'Connor W. Davis — Disparities in parathyroid surgery'] },
]

export default function ResearchPage() {
  const [activeArea, setActiveArea] = useState('All')

  const filteredPubs = activeArea === 'All'
    ? PUBLICATIONS
    : PUBLICATIONS.filter((p) => p.area === activeArea)

  return (
    <>
      {/* Hero */}
      <section className="py-24 lg:py-28 bg-bg-primary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <HeroEntrance delay={100}>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-4">Research</p>
          </HeroEntrance>
          <HeroEntrance delay={200}>
            <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-display leading-tight mb-6 max-w-3xl">
              Reducing Unnecessary Treatment Through Better Decisions
            </h1>
          </HeroEntrance>
          <HeroEntrance delay={350}>
            <p className="font-body text-lg text-text-muted leading-body max-w-2xl">
              My research program sits at the intersection of health services research, clinical decision science, and endocrine surgery. The central question: how can we help patients and clinicians make better decisions about low-risk conditions — reducing harm without sacrificing outcomes?
            </p>
          </HeroEntrance>
        </div>
      </section>

      {/* Pillars */}
      <ScrollFadeIn variant="blur">
        <section className="py-24 lg:py-28 bg-bg-secondary" id="focus">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display">Four Pillars of My Work</h2>
              <div className="animated-divider mx-auto mt-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {PILLARS.map((p, index) => (
                <ScrollFadeIn key={p.title} variant="scale" delay={index * 100}>
                  <div className="stagger-child animated-card p-8 bg-white rounded-2xl border border-border/60">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-2 h-2 rounded-full ${p.color}`} />
                      <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                    </div>
                    <p className="font-body text-text-muted leading-body mb-4">{p.body}</p>
                    <span className="font-mono text-xs text-accent uppercase tracking-wider">{p.count} publications</span>
                  </div>
                </ScrollFadeIn>
              ))}
            </div>
          </div>
        </section>
      </ScrollFadeIn>

      {/* Grants */}
      <ScrollFadeIn variant="fade-up">
        <section className="py-24 lg:py-28 bg-bg-primary" id="grants">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Funding</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display">Funded Research</h2>
              <div className="animated-divider mx-auto mt-4" />
            </div>

            {/* MERIT callout */}
            <div className="mb-10 p-8 bg-accent/5 border-2 border-accent rounded-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-accent text-white font-mono text-xs uppercase tracking-wider rounded-full">R37 MERIT Award</span>
                <span className="font-mono text-xs text-accent">NCI &middot; 2023–2028</span>
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">Developing a shared decision-making intervention for patients with low-risk thyroid cancer</h3>
              <p className="font-body text-text-muted leading-body mb-2">
                The R37 MERIT Award extends an R01 grant for exceptional investigators, providing seven years of funding and the freedom to pursue high-impact, long-term research.
              </p>
              <span className="font-mono text-sm text-accent font-medium">$2.1M &middot; Principal Investigator</span>
            </div>

            <div className="space-y-4">
              {GRANTS.filter((g) => !g.merit).map((g, i) => (
                <div key={i} className="stagger-child animated-card p-6 bg-white rounded-2xl border border-border/60 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      {g.current ? (
                        <span className="px-2 py-0.5 bg-accent/10 text-accent font-mono text-[10px] uppercase tracking-wider rounded">Active</span>
                      ) : (
                        <span className="px-2 py-0.5 bg-bg-secondary text-text-muted font-mono text-[10px] uppercase tracking-wider rounded">Completed</span>
                      )}
                      <span className="font-mono text-xs text-text-muted">{g.funder} {g.number && `· ${g.number}`}</span>
                    </div>
                    <h3 className="font-body font-medium text-text-primary">{g.title}</h3>
                  </div>
                  <div className="font-mono text-xs text-text-muted shrink-0">{g.range} &middot; {g.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollFadeIn>

      {/* Publications */}
      <ScrollFadeIn variant="fade-up">
        <section className="py-24 lg:py-28 bg-bg-secondary" id="publications">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="text-center mb-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Scholarship</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display">Selected Publications</h2>
              <div className="animated-divider mx-auto mt-4" />
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {AREAS.map((a) => (
                <button
                  key={a}
                  onClick={() => setActiveArea(a)}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-wider rounded-full border transition-all ${
                    activeArea === a
                      ? 'bg-accent text-white border-accent'
                      : 'bg-white text-text-primary border-border/60 hover:border-accent/40'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredPubs.map((pub, i) => (
                <div key={i} className="stagger-child animated-card p-5 bg-white rounded-2xl border border-border/60">
                  <h3 className="font-body font-medium text-text-primary mb-1">{pub.title}</h3>
                  <p className="font-body text-sm text-text-muted">
                    {pub.authors} <span className="italic">{pub.journal}</span>, {pub.year}.
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/?term=pitt+sc+surgery"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
              >
                Full list of 100+ publications on PubMed
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </ScrollFadeIn>

      {/* Team */}
      <ScrollFadeIn variant="fade-left">
        <section className="py-24 lg:py-28 bg-bg-primary" id="team">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Mentorship</p>
                <h2 className="font-display text-3xl font-bold tracking-display mb-4">Lab & Team</h2>
                <div className="animated-divider mb-6" />
                <p className="font-body text-text-muted leading-body mb-6">
                  Mentoring the next generation of surgeon-scientists is one of the most meaningful parts of my work. My team includes postdoctoral fellows, residents, medical students, and undergraduate researchers — all contributing to projects that improve how we make decisions in endocrine surgery.
                </p>
                <div className="flex gap-8">
                  <div>
                    <div className="font-display text-3xl font-bold text-accent">
                      <CountUp end={30} suffix="+" />
                    </div>
                    <p className="font-mono text-xs text-text-muted uppercase tracking-wider mt-1">Trainees Mentored</p>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-bold text-accent">
                      <CountUp end={10} suffix="+" />
                    </div>
                    <p className="font-mono text-xs text-text-muted uppercase tracking-wider mt-1">Current Members</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                {TEAM_CATEGORIES.map((cat) => (
                  <div key={cat.role}>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-3">{cat.role}</h3>
                    <div className="space-y-2">
                      {cat.members.map((m) => (
                        <div key={m} className="stagger-child animated-card p-4 bg-white rounded-2xl border border-border/60">
                          <p className="font-body text-sm text-text-primary">{m}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollFadeIn>
    </>
  )
}
