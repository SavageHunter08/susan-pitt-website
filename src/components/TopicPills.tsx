'use client'

interface TopicPillsProps {
  pills: string[]
  activePill?: string
  onPillClick?: (pill: string) => void
}

export default function TopicPills({
  pills,
  activePill,
  onPillClick,
}: TopicPillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {pills.map((pill) => {
        const isActive = activePill === pill
        return (
          <button
            key={pill}
            onClick={() => onPillClick?.(pill)}
            className={`
              font-mono text-xs uppercase tracking-wider
              px-4 py-2 rounded-full
              transition-colors duration-200
              ${
                isActive
                  ? 'bg-accent text-white'
                  : 'bg-bg-secondary text-text-primary hover:bg-accent/10'
              }
            `}
          >
            {pill}
          </button>
        )
      })}
    </div>
  )
}
