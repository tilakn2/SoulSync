import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../auth/[...nextauth]/route'
import { createSpotifyClient } from '@/lib/spotify'
import { Song } from '@/types/mood'
import { PlaylistSong } from '@/types/playlist'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      console.error('No session found')
      return NextResponse.json({ 
        error: 'Not authenticated. Please sign in with Spotify first.' 
      }, { status: 401 })
    }

    if (!(session as any).accessToken) {
      console.error('No access token in session')
      return NextResponse.json({ 
        error: 'Spotify access token missing. Please sign in again.' 
      }, { status: 401 })
    }

    const { songs, playlistName, moodDescription } = await req.json()

    if (!songs || !Array.isArray(songs) || songs.length === 0) {
      return NextResponse.json(
        { error: 'Songs array is required' },
        { status: 400 }
      )
    }

    const spotifyApi = createSpotifyClient((session as any).accessToken)

    // Get user ID
    let userId: string
    try {
      const me = await spotifyApi.getMe()
      if (!me || !me.body || !me.body.id) {
        console.error('Invalid response from getMe:', me)
        return NextResponse.json(
          { error: 'Failed to get user information from Spotify.' },
          { status: 500 }
        )
      }
      userId = me.body.id
      console.log('Got user ID:', userId)
    } catch (error: any) {
      console.error('Error getting user info:', error)
      if (error.statusCode === 401) {
        return NextResponse.json(
          { error: 'Spotify authentication expired. Please sign in again.' },
          { status: 401 }
        )
      }
      throw error
    }

    // Create playlist
    let playlist
    try {
      console.log('Creating playlist with:', { userId, playlistName, moodDescription })
      console.log('Spotify API client type:', typeof spotifyApi)
      console.log('createPlaylist method exists?', typeof spotifyApi.createPlaylist === 'function')
      
      // Note: createPlaylist no longer takes userId as first parameter
      // It uses the authenticated user automatically
      const playlistResult = spotifyApi.createPlaylist(playlistName, {
        description: `Created by SoulSync based on your mood: ${moodDescription}`,
        public: false,
      })
      
      console.log('createPlaylist returned:', typeof playlistResult)
      console.log('Is it a promise?', playlistResult instanceof Promise)
      
      playlist = await playlistResult
      
      console.log('After await, playlist is:', typeof playlist)
      
      if (!playlist) {
        console.error('Playlist is null or undefined')
        return NextResponse.json(
          { error: 'Failed to create playlist. No response from Spotify.' },
          { status: 500 }
        )
      }
      
      console.log('Playlist response type:', typeof playlist)
      console.log('Playlist has body?', 'body' in playlist)
      console.log('Playlist keys:', Object.keys(playlist || {}))
      try {
        console.log('Playlist response:', JSON.stringify(playlist, null, 2))
      } catch (e) {
        console.log('Could not stringify playlist (circular reference?), showing structure:', {
          hasBody: playlist ? ('body' in playlist) : false,
          bodyKeys: playlist?.body ? Object.keys(playlist.body) : 'no body',
          directKeys: playlist ? Object.keys(playlist) : 'playlist is undefined',
        })
      }
      
      // Check if response has body property
      if (!playlist.body) {
        console.error('Playlist response missing body:', playlist)
        // Sometimes the response might be directly the body
        if (playlist.id || playlist.external_urls) {
          console.log('Response appears to be body directly, wrapping it')
          playlist = { body: playlist }
        } else {
          return NextResponse.json(
            { error: 'Failed to create playlist. Invalid response structure from Spotify.' },
            { status: 500 }
          )
        }
      }
      
      if (!playlist.body.id) {
        console.error('Playlist body missing id:', playlist.body)
        return NextResponse.json(
          { error: 'Failed to create playlist. Playlist ID missing.' },
          { status: 500 }
        )
      }
      
      console.log('Playlist created successfully:', playlist.body.id)
    } catch (error: any) {
      console.error('Error creating playlist:', error)
      console.error('Error details:', {
        message: error.message,
        statusCode: error.statusCode,
        body: error.body,
        stack: error.stack,
      })
      
      if (error.statusCode === 401) {
        return NextResponse.json(
          { error: 'Spotify authentication expired. Please sign in again.' },
          { status: 401 }
        )
      }
      if (error.statusCode === 403) {
        return NextResponse.json(
          { error: 'Permission denied. Please check your Spotify app permissions.' },
          { status: 403 }
        )
      }
      if (error.body && error.body.error) {
        return NextResponse.json(
          { error: `Spotify error: ${error.body.error.message || error.body.error}` },
          { status: error.statusCode || 500 }
        )
      }
      throw error
    }

    // Search for songs and collect URIs
    const trackUris: string[] = []
    const foundSongs: PlaylistSong[] = []
    let notFoundCount = 0

    for (const song of songs) {
      try {
        const searchResult = await spotifyApi.searchTracks(
          `track:${song.title} artist:${song.artist}`,
          { limit: 1 }
        )

        if (searchResult && searchResult.body && searchResult.body.tracks?.items && searchResult.body.tracks.items.length > 0) {
          const track = searchResult.body.tracks.items[0]
          if (track && track.uri) {
            trackUris.push(track.uri)
            foundSongs.push({
              title: song.title,
              artist: song.artist,
              reason: song.reason,
              spotifyUri: track.uri,
              albumArt: track.album?.images?.[0]?.url || '',
              trackId: track.id,
            })
          } else {
            notFoundCount++
          }
        } else {
          notFoundCount++
        }
      } catch (error) {
        console.error(`Failed to find song: ${song.title} by ${song.artist}`, error)
        notFoundCount++
      }
    }

    // Add tracks to playlist
    if (trackUris.length > 0) {
      try {
        // Spotify API allows max 100 tracks per request, so we might need to batch
        const batchSize = 100
        for (let i = 0; i < trackUris.length; i += batchSize) {
          const batch = trackUris.slice(i, i + batchSize)
          const addResult = await spotifyApi.addTracksToPlaylist(playlist.body.id, batch)
          if (!addResult || !addResult.body) {
            console.warn('Warning: addTracksToPlaylist returned invalid response:', addResult)
          }
        }
        console.log(`Added ${trackUris.length} tracks to playlist`)
      } catch (error: any) {
        console.error('Error adding tracks to playlist:', error)
        // Continue anyway - playlist is created, just tracks might not be added
        // We'll still return success with the songs we found
      }
    } else {
      console.warn('No tracks found to add to playlist')
    }

      if (!playlist.body.external_urls || !playlist.body.external_urls.spotify) {
        console.error('Missing playlist URL:', playlist.body)
        return NextResponse.json(
          { error: 'Playlist created but URL is missing.' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        playlistUrl: playlist.body.external_urls.spotify,
        playlistId: playlist.body.id,
        songs: foundSongs,
        songsFound: foundSongs.length,
        songsNotFound: notFoundCount,
      })
  } catch (error: any) {
    console.error('Error creating playlist:', error)
    
    if (error.statusCode === 429) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in a minute.' },
        { status: 429 }
      )
    }

    // Return more detailed error message
    const errorMessage = error.message || error.body?.error?.message || 'Failed to create playlist. Please try again.'
    console.error('Playlist creation error details:', {
      message: errorMessage,
      statusCode: error.statusCode,
      body: error.body,
    })

    return NextResponse.json(
      { error: errorMessage },
      { status: error.statusCode || 500 }
    )
  }
}

