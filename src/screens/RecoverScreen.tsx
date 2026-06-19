import { Mic, Pencil } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'
import VoiceInput from '../components/VoiceInput'
import { mockRecentActivity, mockUser } from '../data/mockData'
import { analyzeSituation } from '../services/analyze'

const MAX_CHARS = 500

export default function RecoverScreen() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'type' | 'voice'>('type')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  async function goToAnalysis(userInput: string) {
    setIsLoading(true)
    setError(null)

    try {
      const analysis = await analyzeSituation(userInput)
      navigate(`/analysis/${analysis.id}`, { state: { analysis } })
    } catch (err) {
      setError(err instanceof Error ? err.message : '분석에 실패했어요. 다시 시도해주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  function handleSubmit() {
    if (!input.trim() || isLoading) return
    void goToAnalysis(input)
  }

  return (
    <AppShell>
      <div className="px-5 pt-6">
        <p className="text-base font-semibold">Hello, {mockUser.name} 👋</p>
        <h1 className="mt-4 text-[26px] font-bold leading-tight tracking-tight">
          오늘 무슨 일 있으셨나요?
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
          그 순간엔 놓쳤어도, 나중에 이해하고 자신감 있게 대화할 수 있어요.
        </p>

        <div className="mt-8">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode('type')}
              disabled={isLoading}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors disabled:opacity-50 ${
                mode === 'type'
                  ? 'border-neutral-900 bg-neutral-100 text-black'
                  : 'border-neutral-200 bg-white text-neutral-500'
              }`}
            >
              <Pencil className="h-4 w-4" strokeWidth={1.75} />
              Type
            </button>
            <button
              type="button"
              onClick={() => setMode('voice')}
              disabled={isLoading}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors disabled:opacity-50 ${
                mode === 'voice'
                  ? 'border-neutral-900 bg-neutral-100 text-black'
                  : 'border-neutral-200 bg-white text-neutral-500'
              }`}
            >
              <Mic className="h-4 w-4" strokeWidth={1.75} />
              Voice
            </button>
          </div>

          {mode === 'type' ? (
            <>
              <div className="mt-3 rounded-2xl border border-neutral-200 bg-surface p-4">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
                  placeholder="오늘 못 알아들은 거, 기억나는 만큼만 써주세요."
                  rows={5}
                  disabled={isLoading}
                  className="input-card-height w-full resize-none bg-transparent text-[15px] leading-relaxed placeholder:text-neutral-400 focus:outline-none disabled:opacity-60"
                />
                <p className="mt-2 text-xs text-muted">
                  {input.length}/{MAX_CHARS}
                </p>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!input.trim() || isLoading}
                className="mt-4 w-full rounded-full bg-black py-4 text-[15px] font-semibold text-white transition-opacity disabled:opacity-40"
              >
                {isLoading ? '분석 중...' : '도와줘! 이해하고 싶어'}
              </button>
            </>
          ) : (
            <VoiceInput
              onComplete={goToAnalysis}
              isLoading={isLoading}
            />
          )}

          {error && (
            <p className="mt-3 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
        </div>

        <section className="mt-10">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
            최근 검색한 상황
          </h2>
          <ul className="mt-3 divide-y divide-neutral-100">
            {mockRecentActivity.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigate(`/analysis/${item.analysisId}`)}
                  className="flex w-full items-start justify-between gap-4 py-4 text-left"
                >
                  <span className="text-[15px] leading-snug">{item.title}</span>
                  <span className="shrink-0 text-sm text-muted">{item.date}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AppShell>
  )
}
