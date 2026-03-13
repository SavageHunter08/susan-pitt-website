interface PullQuoteProps {
  quote: string
  attribution?: string
}

export default function PullQuote({ quote, attribution }: PullQuoteProps) {
  return (
    <blockquote className="pull-quote border-l-4 border-accent pl-6 py-4 my-8">
      <p className="font-display italic text-xl md:text-2xl leading-relaxed text-text-primary">
        &ldquo;{quote}&rdquo;
      </p>
      {attribution && (
        <footer className="mt-3">
          <cite className="font-body text-sm text-text-muted not-italic">
            &mdash; {attribution}
          </cite>
        </footer>
      )}
    </blockquote>
  )
}
