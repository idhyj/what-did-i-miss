interface ImportanceScoreProps {
  score: 1 | 2 | 3 | 4 | 5
  variant?: 'default' | 'prominent'
}

const labels: Record<ImportanceScoreProps['score'], string> = {
  1: '알면 좋아요',
  2: '낮은 우선순위',
  3: '알아두면 좋아요',
  4: '꽤 중요해요',
  5: '꼭 알아두세요',
}

export default function ImportanceScore({ score, variant = 'default' }: ImportanceScoreProps) {
  if (variant === 'prominent') {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <div
          className="flex gap-1.5"
          aria-label={`중요도: ${score}점 / 5점`}
        >
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <span
              key={n}
              className={`h-3 w-8 rounded-full transition-colors ${
                n <= score ? 'bg-black' : 'bg-neutral-200'
              }`}
            />
          ))}
        </div>
        <div>
          <p className="text-3xl font-bold tracking-tight">{score}<span className="text-lg font-semibold text-muted">/5</span></p>
          <p className="mt-1 text-sm font-medium text-neutral-600">{labels[score]}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1" aria-label={`중요도: ${score}점 / 5점`}>
        {([1, 2, 3, 4, 5] as const).map((n) => (
          <span
            key={n}
            className={`h-2.5 w-6 rounded-full transition-colors ${
              n <= score ? 'bg-black' : 'bg-neutral-200'
            }`}
          />
        ))}
      </div>
      <span className="text-sm font-semibold">{score}/5</span>
      <span className="text-sm text-muted">{labels[score]}</span>
    </div>
  )
}
