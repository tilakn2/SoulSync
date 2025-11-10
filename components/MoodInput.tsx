'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import VoiceRecorder from './VoiceRecorder'

interface MoodInputProps {
  onInputChange: (text: string) => void
  value: string
}

const placeholders = [
  "I'm feeling energetic after a great workout...",
  "It's been a tough day, I need something calming...",
  "I'm in a nostalgic mood, thinking about old memories...",
  "Feeling creative and ready to work on my project...",
  "I'm feeling anxious and need something to help me relax...",
  "Having a peaceful morning, want music to match...",
]

export default function MoodInput({ onInputChange, value }: MoodInputProps) {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0)
  const [characterCount, setCharacterCount] = useState(0)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    setCharacterCount(value.length)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [value])

  const handleTranscription = (text: string) => {
    onInputChange(text)
  }

  const handleError = (error: string) => {
    console.error('Voice recording error:', error)
    // Could show a toast notification here
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <motion.textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={placeholders[currentPlaceholder]}
          className="w-full bg-transparent text-white placeholder:text-white/50 resize-none focus:outline-none text-lg md:text-xl min-h-[120px] pr-16"
          style={{
            fontFamily: 'Inter, sans-serif',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#EC4899'
            e.target.parentElement?.classList.add('ring-2', 'ring-pink-500/50')
          }}
          onBlur={(e) => {
            e.target.style.borderColor = ''
            e.target.parentElement?.classList.remove('ring-2', 'ring-pink-500/50')
          }}
        />
        <div className="absolute bottom-4 right-4 text-white/40 text-sm">
          {characterCount}/500
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-6 flex justify-center"
      >
        <VoiceRecorder
          onTranscriptionComplete={handleTranscription}
          onError={handleError}
        />
      </motion.div>
    </motion.div>
  )
}

