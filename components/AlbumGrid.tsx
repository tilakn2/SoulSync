'use client'

import { motion } from 'framer-motion'
import { PlaylistSong } from '@/types/playlist'
import Image from 'next/image'

interface AlbumGridProps {
  songs: PlaylistSong[]
}

export default function AlbumGrid({ songs }: AlbumGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full">
      {songs.map((song, index) => (
        <motion.div
          key={`${song.title}-${song.artist}-${index}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
          whileHover={{ scale: 1.05, zIndex: 10 }}
          className="relative group cursor-pointer aspect-square rounded-lg overflow-hidden"
        >
          {song.albumArt ? (
            <Image
              src={song.albumArt}
              alt={`${song.title} by ${song.artist}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <div className="text-white text-center p-2">
                <div className="text-xs font-semibold truncate">{song.title}</div>
                <div className="text-xs opacity-80 truncate">{song.artist}</div>
              </div>
            </div>
          )}
          
          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-2 text-center"
          >
            <p className="text-white text-sm font-semibold mb-1 line-clamp-2">
              {song.title}
            </p>
            <p className="text-white/80 text-xs line-clamp-1">
              {song.artist}
            </p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}

