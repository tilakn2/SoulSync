export interface PlaylistResult {
  playlistUrl: string
  playlistId: string
  playlistName: string
  songs: PlaylistSong[]
  moodDescription: string
}

export interface PlaylistSong {
  title: string
  artist: string
  reason: string
  spotifyUri: string
  albumArt: string
  trackId?: string
}

