import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getPostBySlug, getRelatedPosts, POSTS } from '@/data/posts'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import HeroEntrance from '@/components/HeroEntrance'
import ConnectCTA from '@/components/ConnectCTA'
import ArticleRenderer from '@/components/ArticleRenderer'
import ReadingProgress from '@/components/ReadingProgress'

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      authors: ['Susan C. Pitt, MD, MPHS'],
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug, 3)

  return (
    <>
      <ReadingProgress />

      {/* ========== ARTICLE HERO ========== */}
      <section className="bg-bg-secondary pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <HeroEntrance delay={100}>
            <Link
              href="/writing"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted hover:text-accent transition-colors duration-300 mb-10"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              Back to Writing
            </Link>
          </HeroEntrance>

          <div className="text-center">
            <HeroEntrance delay={200}>
              <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-accent-warm px-3 py-1.5 bg-accent-warm/8 rounded-full mb-8">
                {post.category}
              </span>
            </HeroEntrance>

            <HeroEntrance delay={300}>
              <h1 className="font-display text-3xl md:text-4xl lg:text-[3.25rem] font-bold tracking-display leading-[1.12] text-text-primary mb-8 max-w-[800px] mx-auto">
                {post.title}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={400}>
              <div className="animated-divider mx-auto mb-8" />
            </HeroEntrance>

            <HeroEntrance delay={450}>
              <div className="flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>{post.readTime} read</span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={500}>
              <p className="font-body text-sm text-text-muted">
                By Susan C. Pitt, MD, MPHS
              </p>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* ========== ARTICLE BODY ========== */}
      <section className="py-16 lg:py-20 bg-bg-primary">
        <div className="max-w-prose mx-auto px-6">
          <ArticleRenderer content={post.content} />
        </div>
      </section>

      {/* ========== ARTICLE FOOTER ========== */}
      <section className="bg-bg-primary pb-16">
        <div className="max-w-prose mx-auto px-6">
          <hr className="border-t border-border/60 mb-8" />
          <div className="flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/writing"
              className="inline-block font-mono text-[10px] uppercase tracking-widest text-accent-warm px-4 py-2 bg-accent-warm/8 rounded-full hover:bg-accent-warm/15 transition-colors duration-300"
            >
              {post.category}
            </Link>
            <Link
              href="/writing"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted hover:text-accent transition-colors duration-300"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              All Writing
            </Link>
          </div>
        </div>
      </section>

      {/* ========== AUTHOR CARD ========== */}
      <section className="py-16 lg:py-20 bg-bg-secondary">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="fade-up">
            <div className="bg-white rounded-2xl border border-border/60 p-8 md:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-border/40">
                <Image
                  src="/images/closeup-portrait.jpg"
                  alt="Dr. Susan C. Pitt"
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-display text-lg font-bold text-text-primary mb-1">
                  Susan C. Pitt, MD, MPHS
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted mb-3">
                  Associate Professor of Surgery &middot; University of Michigan
                </p>
                <p className="font-body text-sm text-text-muted leading-relaxed mb-4">
                  Endocrine surgeon and health services researcher studying
                  overdiagnosis, shared decision-making, and equity in surgical
                  care.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent hover:text-accent-hover transition-colors duration-300"
                >
                  Learn more
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ========== RELATED POSTS ========== */}
      <section className="py-20 lg:py-24 bg-bg-primary">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <ScrollFadeIn variant="blur">
            <div className="mb-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted mb-3">
                Continue Reading
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-display mb-4">
                More from the Archive
              </h2>
              <div className="animated-divider" />
            </div>
          </ScrollFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((relPost, index) => (
              <ScrollFadeIn
                key={relPost.slug}
                variant="scale"
                delay={index * 100}
              >
                <Link
                  href={`/writing/${relPost.slug}`}
                  className="block h-full"
                >
                  <article className="animated-card group p-7 bg-white rounded-2xl border border-border/60 flex flex-col h-full">
                    <span className="inline-block self-start font-mono text-[10px] uppercase tracking-widest text-accent-warm mb-5 px-3 py-1.5 bg-accent-warm/8 rounded-full">
                      {relPost.category}
                    </span>
                    <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-accent transition-colors duration-300 mb-3 flex-1">
                      {relPost.title}
                    </h3>
                    <p className="font-body text-sm text-text-muted leading-relaxed mb-5">
                      {relPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-text-muted">
                        <span>{relPost.date}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>{relPost.readTime} read</span>
                      </div>
                      <svg
                        className="w-4 h-4 text-accent/40 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </article>
                </Link>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <ConnectCTA
        heading="Enjoyed this piece?"
        description="I write about overdiagnosis, equity, the emotional weight of surgical decision-making, and building a more just profession."
        buttonText="Get in Touch"
        buttonHref="/contact"
      />
    </>
  )
}
