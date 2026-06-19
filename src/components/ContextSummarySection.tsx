import type { Analysis } from '../data/mockData'

interface ContextSummarySectionProps {
  whatHappened: Analysis['whatHappened']
  whyTalking: string
  missingContext: string
  whyThisMatters: Analysis['whyThisMatters']
}

type ContextBlock = {
  label: string
  paragraphs: string[]
}

function buildBlocks({
  whyTalking,
  missingContext,
  whyThisMatters,
}: Pick<ContextSummarySectionProps, 'whyTalking' | 'missingContext' | 'whyThisMatters'>): ContextBlock[] {
  const whyParagraphs = [whyTalking, whyThisMatters.whyPeopleBringItUp].filter(Boolean)
  const takeawayParagraphs = [
    whyThisMatters.commonInUS,
    whyThisMatters.shouldYouKnow,
    whyThisMatters.futureUsefulness,
  ].filter(Boolean)

  return [
    { label: '왜들 이 얘기를 했을까', paragraphs: whyParagraphs },
    { label: '내가 놓친 맥락', paragraphs: [missingContext].filter(Boolean) },
    { label: '알아두면 좋은 점', paragraphs: takeawayParagraphs },
  ].filter((block) => block.paragraphs.length > 0)
}

export default function ContextSummarySection({
  whatHappened,
  whyTalking,
  missingContext,
  whyThisMatters,
}: ContextSummarySectionProps) {
  const blocks = buildBlocks({ whyTalking, missingContext, whyThisMatters })

  return (
    <section className="mt-8">
      <h2 className="text-base font-bold">이해하기</h2>
      <div className="mt-3 overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm">
        <div className="border-b border-neutral-100 bg-surface px-4 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {whatHappened.emoji && (
              <span className="text-xl" aria-hidden>
                {whatHappened.emoji}
              </span>
            )}
            <span className="text-base font-bold">{whatHappened.term}</span>
            {whatHappened.tag && (
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-tag-sports">
                {whatHappened.tag}
              </span>
            )}
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
            {whatHappened.description}
          </p>
        </div>

        <ul className="divide-y divide-neutral-100">
          {blocks.map((block) => (
            <li key={block.label} className="px-4 py-4">
              <p className="text-xs font-semibold text-muted">{block.label}</p>
              <div className="mt-1.5 space-y-2">
                {block.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${block.label}-${index}`}
                    className="text-[15px] leading-relaxed text-neutral-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
