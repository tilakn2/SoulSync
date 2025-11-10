'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PlaylistResult from '@/components/PlaylistResult'
import LoadingScreen from '@/components/LoadingScreen'
import { PlaylistResult as PlaylistResultType } from '@/types/playlist'

export default function PlaylistPage() {
  const [playlist, setPlaylist] = useState<PlaylistResultType | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const stored = sessionStorage.getItem('playlistResult')
    if (stored) {
      try {
        const playlistData = JSON.parse(stored) as PlaylistResultType
        setPlaylist(playlistData)
      } catch (error) {
        console.error('Error parsing playlist data:', error)
        router.push('/')
      }
    } else {
      router.push('/')
    }
    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return <LoadingScreen isVisible={true} />
  }

  if (!playlist) {
    return null
  }

  return <PlaylistResult playlist={playlist} />
}

