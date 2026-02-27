import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { distance, intersections, weather, wind, contactName, routeName } = await req.json()

    const prompt = `You are the AI safety engine inside RideSafe, a solo cyclist safety app.

Route details:
- Name: ${routeName || 'Unnamed route'}
- Distance: ${distance} km
- High-risk intersections: ${intersections}
- Weather: ${weather}
- Wind: ${wind}
${contactName ? `- Emergency contact: ${contactName}` : ''}

Generate a safety alert as STRICT JSON only — no markdown, no text outside the JSON object:
{
  "riskLevel": "Low" | "Medium" | "High",
  "riskScore": <integer 1-100>,
  "headline": "<Punchy sentence, max 12 words, captures the core risk. Human tone.>",
  "summary": "<2-3 plain-language sentences. Write like a knowledgeable friend. Specific to conditions.>",
  "factors": [
    { "emoji": "<emoji>", "name": "<name>", "severity": "high"|"medium"|"low", "explanation": "<1 sentence, plain English, specific to a cyclist>" }
  ],
  "recommendations": ["<specific action>", "<specific action>", "<specific action>"],
  "combinedRisk": "<1 sentence explaining why combined conditions are worse than each alone>",
  "shouldNotify": <true if riskLevel is High or conditions are genuinely dangerous>,
  "notificationMessage": "<If shouldNotify: warm, specific message for ${contactName || 'emergency contact'}. Otherwise empty string.>"
}

Risk calibration:
- Low (1-33): Minor caution, route is generally safe
- Medium (34-66): Notable hazards, extra care needed
- High (67-100): Serious conditions, consider postponing`

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = message.content
      .filter(b => b.type === 'text')
      .map(b => (b as { type: 'text'; text: string }).text)
      .join('')

    const parsed = JSON.parse(text.replace(/```json|```/g, '').trim())
    return NextResponse.json(parsed)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to generate alert' }, { status: 500 })
  }
}
