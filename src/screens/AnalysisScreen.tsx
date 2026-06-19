import {
  ArrowLeft,
  Bookmark,
  Copy,
  Share2,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import AppShell from '../components/AppShell'
import ContextSummarySection from '../components/ContextSummarySection'
import ImportanceCard from '../components/ImportanceCard'
import { getAnalysisById, getDefaultAnalysis, type Analysis } from '../data/mockData'

type AnalysisLocationState = {
  analysis?: Analysis
  userInput?: string
}

export default function AnalysisScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const locationState = location.state as AnalysisLocationState | null
  const analysis =
    locationState?.analysis ??
    (id ? getAnalysisById(id) : undefined) ??
    getDefaultAnalysis()
  const userInput = locationState?.analysis?.userInput ?? locationState?.userInput ?? analysis.userInput

  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<'helpful' | 'unsure' | null>(null)
  const [bookmarked, setBookmarked] = useState(analysis.bookmarked ?? false)

  async function copyPhrase(phraseId: string, text: string) {
    await navigator.clipboard.writeText(text)
    setCopiedId(phraseId)
    setTimeout(() => setCopiedId(null), 1500)
  }

  return (
    <AppShell
      headerLeft={
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex items-center text-neutral-800"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
      }
      headerRight={
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setBookmarked((b) => !b)}
            aria-label="Bookmark"
            className={bookmarked ? 'text-black' : 'text-neutral-700'}
          >
            <Bookmark className="h-5 w-5" fill={bookmarked ? 'currentColor' : 'none'} strokeWidth={1.75} />
          </button>
          <button type="button" aria-label="Share" className="text-neutral-700">
            <Share2 className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      }
    >
      <div className="px-5 pt-5">
        <p className="text-xs font-medium text-muted">상황 요약</p>
        <div className="mt-2 rounded-2xl bg-surface px-4 py-4">
          <p className="text-[15px] leading-relaxed">{userInput}</p>
        </div>

        <ContextSummarySection
          whatHappened={analysis.whatHappened}
          whyTalking={analysis.whyTalking}
          missingContext={analysis.missingContext}
          whyThisMatters={analysis.whyThisMatters}
        />

        <ImportanceCard score={analysis.whyThisMatters.importanceScore} />

        <section className="mt-8">
          <h2 className="text-base font-bold">다음엔 이렇게 말해보면 어때?</h2>
          <ul className="mt-3 space-y-3">
            {analysis.suggestedPhrases.map((phrase) => (
              <li
                key={phrase.id}
                className="relative flex items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-white px-4 py-4 shadow-sm"
              >
                <p className="text-[15px] leading-snug">{phrase.text}</p>
                <div className="flex shrink-0 items-center gap-2">
                  {copiedId === phrase.id && (
                    <span className="text-xs text-green-600">Copied!</span>
                  )}
                  <button
                    type="button"
                    onClick={() => copyPhrase(phrase.id, phrase.text)}
                    aria-label="Copy phrase"
                    className="text-neutral-400 hover:text-black"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 rounded-2xl bg-surface px-4 py-5">
          <p className="text-center text-sm font-medium">도움이 되었나요?</p>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setFeedback('helpful')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full border py-3 text-sm font-medium transition-colors ${
                feedback === 'helpful'
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-200 bg-white text-neutral-700'
              }`}
            >
              <ThumbsUp className="h-4 w-4" />
              도움됐어요
            </button>
            <button
              type="button"
              onClick={() => setFeedback('unsure')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full border py-3 text-sm font-medium transition-colors ${
                feedback === 'unsure'
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-200 bg-white text-neutral-700'
              }`}
            >
              <ThumbsDown className="h-4 w-4" />
              잘 모르겠어요
            </button>
          </div>
        </div>

        <p className="mt-6 pb-2 text-center text-sm text-muted">
          <Link to="/library" className="underline underline-offset-2">
            Library에서 저장된 항목 보기
          </Link>
        </p>
      </div>
    </AppShell>
  )
}
