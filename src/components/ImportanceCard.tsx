import type { WhyThisMatters } from '../data/mockData'
import ImportanceScore from './ImportanceScore'

interface ImportanceCardProps {
  score: WhyThisMatters['importanceScore']
}

export default function ImportanceCard({ score }: ImportanceCardProps) {
  return (
    <section className="mt-6">
      <h2 className="text-base font-bold">얼마나 알아두면 좋을까?</h2>
      <div className="mt-3 rounded-2xl border border-neutral-200 bg-gradient-to-br from-neutral-50 to-white px-4 py-5 shadow-sm">
        <ImportanceScore score={score} variant="prominent" />
      </div>
    </section>
  )
}
