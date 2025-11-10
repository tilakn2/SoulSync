'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { useRouter } from 'next/navigation'
import AlbumGrid from './AlbumGrid'
import Button from './Button'
import { getMoodMessage } from '@/lib/utils'
import { PlaylistResult as PlaylistResultType } from '@/types/playlist'

interface PlaylistResultProps {
  playlist: PlaylistResultType
}

export default function PlaylistResult({ playlist }: PlaylistResultProps) {
  const router = useRouter()
  const moodMessage = getMoodMessage(playlist.moodDescription)

  const handleOpenSpotify = () => {
    window.open(playlist.playlistUrl, '_blank')
  }

  const handleCreateAnother = () => {
    router.push('/')
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-6xl"
      >
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-8"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {moodMessage}
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-xl md:text-2xl text-white/80 font-medium"
          >
            {playlist.playlistName}
          </motion.h3>
        </motion.div>

        {/* Album Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-8"
        >
          <AlbumGrid songs={playlist.songs} />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            onClick={handleOpenSpotify}
            variant="spotify"
            className="flex items-center gap-2"
          >
            <ExternalLink className="w-5 h-5" />
            Open in Spotify
          </Button>
          <Button
            onClick={handleCreateAnother}
            variant="secondary"
          >
            Create Another Playlist
          </Button>
        </motion.div>
      </motion.div>
    </div>
  )
}

