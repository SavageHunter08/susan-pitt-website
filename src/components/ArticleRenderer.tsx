'use client'

import ScrollFadeIn from '@/components/ScrollFadeIn'
import PullQuote from '@/components/PullQuote'
import type { ArticleSection } from '@/data/posts'

interface ArticleRendererProps {
  content: ArticleSection[]
}

export default function ArticleRenderer({ content }: ArticleRendererProps) {
  return (
    <div className="article-body">
      {content.map((section, i) => {
        switch (section.type) {
          case 'paragraph':
            return (
              <ScrollFadeIn key={i} variant="fade-up">
                <p
                  className={`font-body text-text-primary leading-[1.8] mb-6 ${
                    i === 0
                      ? 'text-lg md:text-xl text-text-muted'
                      : 'text-[1.05rem] md:text-[1.1rem]'
                  }`}
                >
                  {section.text}
                </p>
              </ScrollFadeIn>
            )

          case 'heading':
            if (section.level === 3) {
              return (
                <ScrollFadeIn key={i} variant="blur">
                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-display text-text-primary mt-12 mb-4">
                    {section.text}
                  </h3>
                </ScrollFadeIn>
              )
            }
            return (
              <ScrollFadeIn key={i} variant="blur">
                <div className="mt-16 mb-6">
                  <div className="w-12 h-[2px] bg-accent/30 mb-4" />
                  <h2 className="font-display text-2xl md:text-3xl font-bold tracking-display text-text-primary">
                    {section.text}
                  </h2>
                </div>
              </ScrollFadeIn>
            )

          case 'pull-quote':
            return (
              <ScrollFadeIn key={i} variant="scale">
                <div className="my-10">
                  <PullQuote
                    quote={section.quote || ''}
                    attribution={section.attribution}
                  />
                </div>
              </ScrollFadeIn>
            )

          case 'callout':
            return (
              <ScrollFadeIn key={i} variant="fade-up">
                <div className="article-callout my-10">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-accent"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <p className="font-body text-sm md:text-[0.95rem] text-text-primary/80 leading-relaxed">
                      {section.text}
                    </p>
                  </div>
                </div>
              </ScrollFadeIn>
            )

          case 'list':
            return (
              <ScrollFadeIn key={i} variant="fade-up">
                <ul className="space-y-3 my-6 ml-1">
                  {section.items?.map((item, j) => (
                    <li
                      key={j}
                      className="font-body text-[1.05rem] text-text-primary leading-relaxed flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </ScrollFadeIn>
            )

          default:
            return null
        }
      })}
    </div>
  )
}
