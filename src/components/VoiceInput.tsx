import { Mic } from 'lucide-react'
import { useRef, useState } from 'react'

const MOCK_TRANSCRIPT =
  '다들 Knicks 얘기해서 나만 몰랐음 왜 다들 신나있는지 모르겠음'

const MIN_HOLD_MS = 400

interface VoiceInputProps {
  onComplete: (transcript: string) => Promise<void>
  isLoading?: boolean
}

function VoiceOrbPanel({
  isRecording,
  isProcessing,
}: {
  isRecording: boolean
  isProcessing: boolean
}) {
  return (
    <div className="input-card-height relative overflow-hidden">
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 ${
          isProcessing ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <div className="relative flex h-28 w-full items-center justify-center">
          <div
            className={`absolute h-24 w-24 rounded-full bg-gradient-to-br from-violet-200/80 to-blue-200/60 blur-xl ${
              isRecording ? 'voice-orb-recording' : 'voice-orb-float'
            }`}
          />
          <div
            className={`absolute h-16 w-16 rounded-full bg-gradient-to-br from-blue-100/90 to-indigo-200/70 blur-lg ${
              isRecording ? 'voice-orb-recording-delayed' : 'voice-orb-float-delayed'
            }`}
          />
          <div
            className={`relative z-10 h-14 w-14 rounded-full bg-white/70 shadow-sm backdrop-blur-sm ${
              isRecording ? 'scale-110 transition-transform duration-200' : ''
            }`}
          />
        </div>

        <p className="relative z-10 mt-1 px-4 text-center text-sm text-neutral-600">
          {isProcessing
            ? '듣고 정리하고 있어요...'
            : isRecording
              ? '편하게 말해보세요'
              : '말하는 동안 자동으로 받아적어요'}
        </p>
      </div>
    </div>
  )
}

export default function VoiceInput({ onComplete, isLoading = false }: VoiceInputProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const holdStartRef = useRef<number | null>(null)
  const busy = isLoading || isProcessing

  function startRecording() {
    if (busy) return
    holdStartRef.current = Date.now()
    setIsRecording(true)
  }

  function stopRecording() {
    if (!isRecording || holdStartRef.current === null) return

    const heldMs = Date.now() - holdStartRef.current
    holdStartRef.current = null
    setIsRecording(false)

    if (heldMs < MIN_HOLD_MS) return

    setIsProcessing(true)
    void onComplete(MOCK_TRANSCRIPT).finally(() => {
      setIsProcessing(false)
    })
  }

  return (
    <>
      <div className="mt-3 rounded-2xl border border-neutral-200 bg-surface p-4">
        <VoiceOrbPanel isRecording={isRecording} isProcessing={isProcessing} />
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <button
          type="button"
          disabled={busy}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            startRecording()
          }}
          onPointerUp={stopRecording}
          onPointerCancel={stopRecording}
          onPointerLeave={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) stopRecording()
          }}
          className={`relative flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 transition-all duration-200 touch-none select-none disabled:opacity-50 ${
            isRecording
              ? 'scale-110 border-neutral-900 bg-neutral-900 text-white shadow-lg'
              : 'border-neutral-300 bg-white text-neutral-800 shadow-sm active:scale-105'
          }`}
          aria-label="꾹 누르고 말하기"
        >
          {isRecording && (
            <>
              <span className="voice-ring absolute inset-0 rounded-full border-2 border-neutral-900/30" />
              <span className="voice-ring voice-ring-delay absolute inset-0 rounded-full border-2 border-neutral-900/20" />
            </>
          )}
          <Mic className="relative z-10 h-6 w-6" strokeWidth={1.75} />
        </button>
        <p className="text-xs text-muted">
          {isLoading || isProcessing ? '분석 중...' : '꾹 누르고 말하기'}
        </p>
      </div>
    </>
  )
}
