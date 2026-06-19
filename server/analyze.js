import Anthropic from '@anthropic-ai/sdk'

const SYSTEM_PROMPT = `You help immigrants in the US understand social and cultural context they missed in conversations.

Respond with ONLY valid JSON (no markdown fences) matching this schema:
{
  "title": "short Korean title summarizing the situation",
  "category": "Sports" | "TV & Movies" | "Work" | "Jokes" | "Culture",
  "whatHappened": {
    "term": "main reference or phrase",
    "tag": "category tag string",
    "description": "Korean explanation of what this was",
    "emoji": "single relevant emoji"
  },
  "whyTalking": "Korean — why people were talking about this",
  "missingContext": "Korean — what cultural context the user likely missed",
  "whyThisMatters": {
    "importanceScore": 1-5,
    "commonInUS": "Korean — how common this reference is in the US",
    "whyPeopleBringItUp": "Korean — why people bring it up",
    "shouldYouKnow": "Korean — whether the user should know this",
    "futureUsefulness": "Korean — how useful for future conversations"
  },
  "suggestedPhrases": [
    { "id": "1", "text": "natural English phrase they could say next time" }
  ]
}

Write explanations in Korean (except suggestedPhrases.text which must be English).
Be warm, practical, and specific to the user's situation.
Include 2-3 suggestedPhrases.`

function parseAnalysisJson(text) {
  const trimmed = text.trim()
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/)
  const raw = fenced ? fenced[1].trim() : trimmed
  return JSON.parse(raw)
}

export async function runAnalysis(userInput, apiKey) {
  const anthropic = new Anthropic({ apiKey })

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `The user missed context in a conversation. Here is what they remember:\n\n${userInput.trim()}`,
      },
    ],
  })

  const textBlock = message.content.find((block) => block.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude')
  }

  return parseAnalysisJson(textBlock.text)
}
