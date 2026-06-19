import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { runAnalysis } from './analyze.js'

dotenv.config({ path: '.env.local' })
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.post('/api/analyze', async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
    return res.status(500).json({
      error: 'ANTHROPIC_API_KEY is not set. Add it to .env.local in the project root.',
    })
  }

  const { userInput } = req.body

  if (!userInput || typeof userInput !== 'string' || !userInput.trim()) {
    return res.status(400).json({ error: 'userInput is required' })
  }

  try {
    const parsed = await runAnalysis(userInput, apiKey)
    res.json(parsed)
  } catch (error) {
    console.error('Analyze error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to analyze situation',
    })
  }
})

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`)
})
