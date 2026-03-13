import Image from 'next/image'
import Link from 'next/link'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import ConnectCTA from '@/components/ConnectCTA'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Expertise',
  description:
    'Thyroid, parathyroid, and adrenal surgery with a focus on shared decision-making and minimizing unnecessary treatment.',
}

const SPECIALTIES = [
  {
    id: 'thyroid',
    title: 'Thyroid Surgery',
    icon: 'thyroid',
    conditions: [
      'Thyroid nodules and cysts',
      'Thyroid cancer (papillary, follicular, medullary, anaplastic)',
      'Multinodular goiter',
      'Graves\' disease',
      'Recurrent thyroid disease',
    ],
    procedures: [
      'Total thyroidectomy',
      'Thyroid lobectomy',
      'Completion thyroidectomy',
      'Central neck dissection',
      'Lateral neck dissection',
    ],
    approach:
      "Thyroid surgery is where I spend most of my clinical time — and where my research and clinical work converge most directly. The discovery of a thyroid nodule or small thyroid cancer can be frightening, but the majority of thyroid nodules are benign, and many thyroid cancers grow so slowly that they may never cause harm. My approach starts with a careful conversation about what we know, what we don't, and what the evidence says about each patient's particular situation. When surgery is the right choice, I aim for the most precise, least disruptive operation possible.",
  },
  {
    id: 'parathyroid',
    title: 'Parathyroid Surgery',
    icon: 'parathyroid',
    conditions: [
      'Primary hyperparathyroidism',
      'Secondary hyperparathyroidism',
      'Tertiary hyperparathyroidism',
      'Parathyroid cancer (rare)',
    ],
    procedures: [
      'Focused (minimally invasive) parathyroidectomy',
      'Four-gland exploration',
      'Subtotal parathyroidectomy',
    ],
    approach:
      "Hyperparathyroidism is one of the most common endocrine disorders, yet it's frequently underdiagnosed. When a parathyroid gland produces too much hormone, calcium levels rise — leading to kidney stones, bone loss, fatigue, and cognitive changes. Surgery is the only cure, and when performed by an experienced endocrine surgeon, the success rate exceeds 95%. I use preoperative imaging to plan a focused approach whenever possible, minimizing operative time and recovery.",
  },
  {
    id: 'adrenal',
    title: 'Adrenal Surgery',
    icon: 'adrenal',
    conditions: [
      'Adrenal adenomas',
      'Pheochromocytoma and paraganglioma',
      'Adrenocortical carcinoma',
      'Cushing\'s syndrome',
      'Conn\'s syndrome (primary aldosteronism)',
    ],
    procedures: [
      'Laparoscopic adrenalectomy',
      'Posterior retroperitoneoscopic adrenalectomy',
      'Open adrenalectomy',
    ],
    approach:
      "Adrenal tumors are increasingly discovered incidentally on imaging obtained for other reasons. The key clinical questions are whether the tumor is producing excess hormones and whether there is concern for malignancy. I work closely with endocrinologists to complete a thorough hormonal evaluation before recommending surgery. When surgery is indicated, I favor minimally invasive approaches — including the posterior retroperitoneoscopic technique, which avoids entering the abdominal cavity entirely.",
  },
]

export default function ExpertisePage() {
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
                  Clinical Expertise &middot; Endocrine Surgery
                </p>
              </HeroEntrance>
              <HeroEntrance delay={200}>
                <h1 className="font-display text-hero font-bold tracking-display leading-[1.08] text-text-primary">
                  What I treat and how I approach it.
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={350}>
                <p className="font-body text-lg text-text-muted leading-body max-w-xl">
                  I specialize in surgery of the thyroid, parathyroid, and adrenal glands.
                  My clinical philosophy centers on precision, clear communication, and the
                  belief that patients should be active participants in their care.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={450}>
                <p className="font-mono text-[12px] text-text-muted/80 tracking-wide">
                  Board Certified &middot; American Board of Surgery &middot; Focused Practice in Thyroid &amp; Parathyroid
                </p>
              </HeroEntrance>
              <HeroEntrance delay={550}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="#thyroid"
                    className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                  >
                    View Specialties
                  </Link>
                  <Link
                    href="#sdm"
                    className="inline-flex items-center px-8 py-3.5 border border-border text-text-primary font-body font-semibold text-sm rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    Shared Decision-Making
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Right — Photo */}
            <HeroEntrance delay={300} className="lg:col-span-2 relative hero-photo-entrance">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/speaking-conference.jpg"
                  alt="Dr. Susan C. Pitt in a clinical setting"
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

      {/* ========== SPECIALTY SECTIONS ========== */}
      {SPECIALTIES.map((spec, i) => (
        <section
          key={spec.id}
          id={spec.id}
          className={`py-24 lg:py-28 ${i % 2 === 0 ? 'bg-bg-primary' : 'bg-bg-secondary'}`}
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <ScrollFadeIn variant="blur">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center">
                  {spec.icon === 'thyroid' && (
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                    </svg>
                  )}
                  {spec.icon === 'parathyroid' && (
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  )}
                  {spec.icon === 'adrenal' && (
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                  )}
                </div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display">{spec.title}</h2>
              </div>
              <div className="animated-divider mb-10" />
            </ScrollFadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
              {/* Conditions */}
              <ScrollFadeIn variant="fade-up" delay={0}>
                <div className="animated-card bg-white rounded-2xl border border-border/60 p-8 h-full">
                  <div className="animated-icon w-8 h-8 rounded-lg bg-accent/[0.07] flex items-center justify-center mb-5">
                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-4">Conditions Treated</h3>
                  <ul className="space-y-3">
                    {spec.conditions.map((c) => (
                      <li key={c} className="font-body text-sm text-text-muted leading-relaxed flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollFadeIn>

              {/* Procedures */}
              <ScrollFadeIn variant="fade-up" delay={150}>
                <div className="animated-card bg-white rounded-2xl border border-border/60 p-8 h-full">
                  <div className="animated-icon w-8 h-8 rounded-lg bg-accent-warm/[0.1] flex items-center justify-center mb-5">
                    <svg className="w-4 h-4 text-accent-warm" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.384 3.09A.75.75 0 015 17.583V5.42a.75.75 0 011.036-.692l5.384 3.09a.75.75 0 010 1.344l-5.384 3.09zM15.75 4.5v15" />
                    </svg>
                  </div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-accent-warm mb-4">Procedures</h3>
                  <ul className="space-y-3">
                    {spec.procedures.map((p) => (
                      <li key={p} className="font-body text-sm text-text-muted leading-relaxed flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-1.5 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollFadeIn>

              {/* Approach */}
              <ScrollFadeIn variant="fade-up" delay={300}>
                <div className="bg-white rounded-2xl border border-border/60 p-8 h-full">
                  <div className="w-8 h-8 rounded-lg bg-accent/[0.07] flex items-center justify-center mb-5">
                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                  </div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-4">My Approach</h3>
                  <p className="font-body text-sm text-text-muted leading-body">{spec.approach}</p>
                </div>
              </ScrollFadeIn>
            </div>
          </div>
        </section>
      ))}

      {/* ========== SHARED DECISION-MAKING ========== */}
      <div id="sdm">
        <ConnectCTA
          heading="Shared Decision-Making"
          description="For patients with low-risk thyroid cancer, the choice between surgery and active surveillance is deeply personal. I developed the Thyroid Cancer Treatment Choice Toolkit to help patients and their doctors navigate this decision together."
          buttonText="Learn About the Toolkit"
          buttonHref="/research#grants"
        />
      </div>
    </>
  )
}
