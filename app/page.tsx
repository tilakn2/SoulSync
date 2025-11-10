'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSession, signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import MoodInput from '@/components/MoodInput'
import Button from '@/components/Button'
import LoadingScreen from '@/components/LoadingScreen'
import { MoodAnalysisResponse, Song } from '@/types/mood'
import { PlaylistResult } from '@/types/playlist'

export default function Home() {
  const [moodText, setMoodText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { data: session, status } = useSession()
  const router = useRouter()

  const handleCreatePlaylist = async () => {
    if (!moodText.trim()) {
      setError('Please describe your mood first')
      return
    }

    // Check authentication
    if (status === 'unauthenticated') {
      await signIn('spotify', { callbackUrl: '/' })
      return
    }

    if (status === 'loading') {
      return // Wait for auth to complete
    }

    setIsLoading(true)
    setError(null)

    try {
      // Step 1: Analyze mood
      const moodResponse = await fetch('/api/analyze-mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: moodText }),
      })

      if (!moodResponse.ok) {
        throw new Error('Failed to analyze mood')
      }

      const moodData: MoodAnalysisResponse = await moodResponse.json()

      // Step 2: Create playlist
      const playlistResponse = await fetch('/api/create-playlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          songs: moodData.songs,
          playlistName: moodData.mood_analysis.playlist_name,
          moodDescription: moodData.mood_analysis.vibe,
        }),
      })

      if (!playlistResponse.ok) {
        const errorData = await playlistResponse.json()
        const errorMessage = errorData.error || 'Failed to create playlist'
        console.error('Playlist creation failed:', {
          status: playlistResponse.status,
          error: errorMessage,
        })
        throw new Error(errorMessage)
      }

      const playlistData = await playlistResponse.json()

      // Store in sessionStorage and navigate
      const playlistResult: PlaylistResult = {
        playlistUrl: playlistData.playlistUrl,
        playlistId: playlistData.playlistId,
        playlistName: moodData.mood_analysis.playlist_name,
        songs: playlistData.songs || [],
        moodDescription: moodData.mood_analysis.primary_emotion,
      }

      sessionStorage.setItem('playlistResult', JSON.stringify(playlistResult))
      router.push('/playlist')
    } catch (err: any) {
      console.error('Error creating playlist:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            'radial-gradient(ellipse at 20% 50%, rgba(107, 70, 193, 0.3), transparent 50%)',
            'radial-gradient(ellipse at 80% 50%, rgba(59, 130, 246, 0.3), transparent 50%)',
            'radial-gradient(ellipse at 50% 20%, rgba(236, 72, 153, 0.3), transparent 50%)',
            'radial-gradient(ellipse at 20% 50%, rgba(107, 70, 193, 0.3), transparent 50%)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="relative z-10 w-full max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            SoulSync
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl text-white/80 mb-2"
          >
            Your mood, your soundtrack
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/60"
          >
            How are you feeling today?
          </motion.p>
        </motion.div>

        {/* Mood Input */}
        <MoodInput value={moodText} onInputChange={setMoodText} />

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-center"
          >
            {error}
          </motion.div>
        )}

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <Button
            onClick={handleCreatePlaylist}
            disabled={!moodText.trim() || isLoading}
            variant="primary"
            className="w-full sm:w-auto px-12 py-4 text-xl"
          >
            {isLoading ? 'Creating...' : 'Curate My Playlist ✨'}
          </Button>
        </motion.div>

        {/* Auth Status */}
        {status === 'unauthenticated' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center text-white/50 text-sm"
          >
            You'll be asked to connect your Spotify account
          </motion.p>
        )}
      </div>

      <LoadingScreen isVisible={isLoading} />
    </div>
  )
}
