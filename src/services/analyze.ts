import type { Analysis, Category } from '../data/mockData'

const CATEGORY_META: Record<
  Exclude<Category, 'All'>,
  { thumbnail: string; thumbnailBg: string }
> = {
  Sports: { thumbnail: '🏀', thumbnailBg: '#1d4ed8' },
  'TV & Movies': { thumbnail: '📺', thumbnailBg: '#059669' },
  Work: { thumbnail: '💼', thumbnailBg: '#dc2626' },
  Jokes: { thumbnail: '😂', thumbnailBg: '#7c3aed' },
  Culture: { thumbnail: '🌎', thumbnailBg: '#0891b2' },
}

interface ClaudeAnalysisPayload {
  title: string
  category: Exclude<Category, 'All'>
  whatHappened: {
    term: string
    tag: string
    description: string
    emoji?: string
  }
  whyTalking: string
  missingContext: string
  whyThisMatters: Analysis['whyThisMatters']
  suggestedPhrases: { id: string; text: string }[]
}

function formatDate() {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export async function analyzeSituation(userInput: string): Promise<Analysis> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userInput }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error ?? 'Failed to analyze situation')
  }

  const payload = data as ClaudeAnalysisPayload
  const category = payload.category ?? 'Culture'
  const meta = CATEGORY_META[category] ?? CATEGORY_META.Culture

  return {
    id: `generated-${Date.now()}`,
    userInput: userInput.trim(),
    title: payload.title,
    category,
    date: formatDate(),
    thumbnail: meta.thumbnail,
    thumbnailBg: meta.thumbnailBg,
    whatHappened: payload.whatHappened,
    whyTalking: payload.whyTalking,
    missingContext: payload.missingContext,
    whyThisMatters: {
      ...payload.whyThisMatters,
      importanceScore: Math.min(5, Math.max(1, payload.whyThisMatters.importanceScore)) as
        | 1
        | 2
        | 3
        | 4
        | 5,
    },
    suggestedPhrases: payload.suggestedPhrases.map((phrase, index) => ({
      id: phrase.id ?? String(index + 1),
      text: phrase.text,
    })),
  }
}
