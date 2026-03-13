import Image from 'next/image'
import Link from 'next/link'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import PullQuote from '@/components/PullQuote'
import CountUp from '@/components/CountUp'
import ConnectCTA from '@/components/ConnectCTA'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Advocacy',
  description:
    'Changing who surgery is for — and who gets to do it. Research, institutional leadership, public engagement, and the work of changing professional culture.',
}

export default function AdvocacyPage() {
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
                  Advocacy &middot; Equity &middot; Leadership
                </p>
              </HeroEntrance>
              <HeroEntrance delay={200}>
                <h1 className="font-display text-hero font-bold tracking-display leading-[1.08] text-text-primary">
                  Changing who surgery is for — and who gets to do it.
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={350}>
                <p className="font-body text-lg text-text-muted leading-body max-w-xl">
                  Surgery has a representation problem and an equity problem. I work on
                  both — through research, institutional leadership, public engagement, and
                  the slow, persistent labor of changing professional culture from the inside.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={450}>
                <p className="font-mono text-[12px] text-text-muted/80 tracking-wide">
                  Chair, Michigan Women&apos;s Surgical Collaborative &middot; Vice Chair for Faculty Development
                </p>
              </HeroEntrance>
              <HeroEntrance delay={550}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="#women"
                    className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-accent/15"
                  >
                    Women in Surgery
                  </Link>
                  <Link
                    href="#voice"
                    className="inline-flex items-center px-8 py-3.5 border border-border text-text-primary font-body font-semibold text-sm rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    #NYerORCoverChallenge
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Right — Photo */}
            <HeroEntrance delay={300} className="lg:col-span-2 relative hero-photo-entrance">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/speaking-podium.jpg"
                  alt="Dr. Pitt speaking at a surgical conference"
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

      {/* ========== WOMEN IN SURGERY ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary" id="women">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <ScrollFadeIn variant="blur">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Leadership</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                  Women in Surgery
                </h2>
                <div className="animated-divider mb-8" />
              </ScrollFadeIn>
              <ScrollFadeIn variant="fade-up" delay={100}>
                <p className="font-body text-text-muted leading-body mb-5">
                  As chair of the Michigan Women&apos;s Surgical Collaborative (MWSC) and Vice
                  Chair for Faculty Development in the Department of Surgery, I work to create
                  the conditions where women surgeons can thrive — not just survive.
                </p>
              </ScrollFadeIn>
              <ScrollFadeIn variant="fade-up" delay={150}>
                <p className="font-body text-text-muted leading-body mb-5">
                  This means addressing pay equity, promotion pathways, mentorship structures,
                  and the cultural norms that still make surgery an unwelcoming field for too
                  many talented people.
                </p>
              </ScrollFadeIn>
              <ScrollFadeIn variant="fade-up" delay={200}>
                <p className="font-body text-text-muted leading-body mb-8">
                  Our research has documented that women surgeons earn approximately $2.5 million
                  less over a career than their male colleagues — a gap that persists even after
                  accounting for specialty, hours worked, and academic rank. Data like this
                  doesn&apos;t just describe the problem. It creates the urgency to fix it.
                </p>
              </ScrollFadeIn>
              <ScrollFadeIn variant="fade-up" delay={250}>
                <PullQuote
                  quote="We cannot build a just healthcare system if the people who deliver care don't reflect the communities they serve."
                  attribution="Susan C. Pitt, MD"
                />
              </ScrollFadeIn>
            </div>

            <div className="space-y-5">
              <ScrollFadeIn variant="fade-right" delay={100}>
                <div className="animated-card p-8 bg-white rounded-2xl border border-border/60">
                  <div className="animated-icon w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center mb-5">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                    </svg>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-3">Michigan Women&apos;s Surgical Collaborative</h3>
                  <p className="font-body text-sm text-text-muted leading-relaxed">
                    A statewide initiative bringing together women surgeons across Michigan for
                    mentorship, research collaboration, and collective advocacy. The MWSC hosts
                    annual conferences, supports trainee development, and generates research on
                    gender equity in surgical practice.
                  </p>
                </div>
              </ScrollFadeIn>
              <ScrollFadeIn variant="fade-right" delay={200}>
                <div className="animated-card p-8 bg-white rounded-2xl border border-border/60">
                  <div className="animated-icon w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center mb-5">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                    </svg>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-3">Vice Chair for Faculty Development</h3>
                  <p className="font-body text-sm text-text-muted leading-relaxed">
                    In this role, I oversee mentoring programs, promotion support, and
                    professional development for faculty across the Department of Surgery at
                    Michigan — ensuring that career advancement is equitable and supported at
                    every stage.
                  </p>
                </div>
              </ScrollFadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ========== #NYerORCoverChallenge ========== */}
      <section className="py-28 lg:py-36 bg-bg-secondary overflow-hidden relative" id="voice">
        {/* Floating accent dots */}
        <div className="float-dot" style={{ left: '8%', bottom: '20%', animationDelay: '0s' }} />
        <div className="float-dot" style={{ left: '50%', bottom: '15%', animationDelay: '3s' }} />
        <div className="float-dot" style={{ left: '88%', bottom: '25%', animationDelay: '2s' }} />
        <div className="float-dot" style={{ left: '25%', bottom: '30%', animationDelay: '4.5s' }} />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
          <ScrollFadeIn variant="blur">
            <div className="text-center mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-4">Public Voice</p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-display text-text-primary mb-4">
                #NYerORCoverChallenge
              </h2>
              <div className="animated-divider mx-auto" />
              <p className="font-body text-lg text-text-muted leading-body max-w-2xl mx-auto mt-6">
                When a <span className="italic">New Yorker</span> cover depicted an operating
                room with no women, I helped launch a social media campaign that asked surgeons
                worldwide to share their own operating room teams — showing the reality of who
                does surgery today.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-14">
            {[
              { end: 90.2, suffix: 'M', label: 'People Reached', desc: 'Social media impressions worldwide' },
              { end: 53, suffix: '+', label: 'Countries', desc: 'Global participation across continents' },
              { end: 7, suffix: '', label: 'Continents', desc: 'Representation from every continent' },
              { end: 2.5, prefix: '$', suffix: 'M', label: 'Career Pay Gap', desc: 'Documented gap for women surgeons' },
            ].map((stat, index) => (
              <ScrollFadeIn key={stat.label} variant="scale" delay={index * 150} className="h-full">
                <div className="animated-card text-center p-6 lg:p-8 bg-white rounded-2xl border border-border/60 h-full">
                  <div className="font-display text-3xl lg:text-4xl font-bold text-accent tracking-display mb-2">
                    <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted mb-2">{stat.label}</p>
                  <p className="font-body text-xs text-text-muted/60 leading-relaxed">{stat.desc}</p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>

          <ScrollFadeIn variant="fade-up" delay={200}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="grid grid-cols-2 gap-5">
                <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                  <div className="aspect-square relative">
                    <Image
                      src="/images/team-casual.jpg"
                      alt="Pitt Lab team"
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
                      alt="Surgical team in the operating room"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                </div>
              </div>
              <div className="photo-hover relative rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
                <div className="aspect-[16/10] relative">
                  <Image
                    src="/images/speaking-mwsc.jpg"
                    alt="Dr. Pitt speaking at the MWSC conference"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ========== HEALTH EQUITY ========== */}
      <section className="py-24 lg:py-28 bg-bg-primary" id="equity">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">Research &amp; Practice</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
              Health Equity in Endocrine Surgery
            </h2>
            <div className="animated-divider mb-8" />
          </ScrollFadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <ScrollFadeIn variant="fade-up" delay={100}>
                <p className="font-body text-text-muted leading-body mb-5">
                  Equity is not an abstract principle — it&apos;s a measurable outcome. My
                  research documents specific disparities in who receives timely diagnosis,
                  evidence-based treatment, and high-quality surgical care for endocrine conditions.
                </p>
              </ScrollFadeIn>
              <ScrollFadeIn variant="fade-up" delay={200}>
                <p className="font-body text-text-muted leading-body">
                  Black patients with thyroid cancer are less likely to receive
                  guideline-concordant care. Patients in rural areas have fewer endocrine
                  surgeons and longer delays to treatment. Uninsured patients face barriers
                  at every step. These are solvable problems — but only if we measure them
                  honestly and act on the data.
                </p>
              </ScrollFadeIn>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {[
                { title: 'Racial Disparities', desc: 'Documenting gaps in thyroid cancer treatment by race and ethnicity', icon: 'equity' },
                { title: 'Geographic Access', desc: 'Mapping surgical access deserts in endocrine care', icon: 'map' },
                { title: 'Insurance & Socioeconomics', desc: 'Studying how coverage and income shape surgical outcomes', icon: 'shield' },
              ].map((item, index) => (
                <ScrollFadeIn key={item.title} variant="fade-right" delay={index * 100}>
                  <div className="animated-card p-6 bg-white rounded-2xl border border-border/60 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/[0.07] flex items-center justify-center shrink-0">
                      {item.icon === 'equity' && (
                        <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
                        </svg>
                      )}
                      {item.icon === 'map' && (
                        <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                        </svg>
                      )}
                      {item.icon === 'shield' && (
                        <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold mb-1">{item.title}</h3>
                      <p className="font-body text-sm text-text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollFadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT CTA ========== */}
      <ConnectCTA
        description="Interested in collaboration, speaking invitations, or advocacy partnerships? I'd love to hear from you."
      />
    </>
  )
}
