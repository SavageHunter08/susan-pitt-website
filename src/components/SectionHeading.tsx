interface SectionHeadingProps {
  label?: string
  title: string
  description?: string
  centered?: boolean
}

export default function SectionHeading({
  label,
  title,
  description,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      {label && (
        <span className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-3">
          {label}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl tracking-display text-text-primary">
        {title}
      </h2>
      {description && (
        <p
          className={`font-body text-base md:text-lg text-text-muted leading-body mt-4 ${
            centered ? 'mx-auto max-w-prose' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
