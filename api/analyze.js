import { runAnalysis } from '../server/analyze.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
    return res.status(500).json({
      error: 'ANTHROPIC_API_KEY is not set. Add it in Vercel project settings.',
    })
  }

  const { userInput } = req.body ?? {}

  if (!userInput || typeof userInput !== 'string' || !userInput.trim()) {
    return res.status(400).json({ error: 'userInput is required' })
  }

  try {
    const parsed = await runAnalysis(userInput, apiKey)
    return res.status(200).json(parsed)
  } catch (error) {
    console.error('Analyze error:', error)
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to analyze situation',
    })
  }
}
