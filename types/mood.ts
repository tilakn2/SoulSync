export interface MoodAnalysis {
  primary_emotion: string
  energy_level: number
  vibe: string
  playlist_name: string
}

export interface Song {
  title: string
  artist: string
  reason: string
  spotifyUri?: string
  albumArt?: string
}

export interface MoodAnalysisResponse {
  mood_analysis: MoodAnalysis
  songs: Song[]
}

