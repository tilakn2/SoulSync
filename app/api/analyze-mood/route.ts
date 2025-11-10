import { NextRequest, NextResponse } from 'next/server'
import { groq } from '@/lib/groq'
import { MoodAnalysisResponse } from '@/types/mood'

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json()

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text input is required' },
        { status: 400 }
      )
    }

    const prompt = `You are a music curator and emotional intelligence expert. Analyze the following text describing someone's mood, feelings, and day:

"${text}"

Extract:

1. Primary emotion (e.g., happy, sad, anxious, calm, energetic, nostalgic, angry, peaceful, melancholic, excited)

2. Energy level (1-10 scale)

3. Musical preferences (if mentioned, otherwise infer from mood)

4. Suggested music characteristics (tempo, genre, mood, era)

Then, generate a list of exactly 20 songs that would perfectly match this mood. For each song, provide:

- Song title
- Artist name
- Brief reason why it fits (one sentence)

Format your response as JSON:

{
  "mood_analysis": {
    "primary_emotion": "string",
    "energy_level": number,
    "vibe": "string description",
    "playlist_name": "creative playlist name based on mood"
  },
  "songs": [
    {
      "title": "Song Title",
      "artist": "Artist Name",
      "reason": "Why this song fits"
    }
  ]
}

Ensure diversity in artists and avoid repeating the same artist more than twice. Prioritize well-known songs that are likely available on Spotify.`

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    })

    const result = JSON.parse(
      completion.choices[0].message.content || '{}'
    ) as MoodAnalysisResponse

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error analyzing mood:', error)
    return NextResponse.json(
      { error: 'Failed to analyze mood. Please try again.' },
      { status: 500 }
    )
  }
}

