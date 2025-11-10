'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Square, Loader2 } from 'lucide-react'
import { formatTime } from '@/lib/utils'

interface VoiceRecorderProps {
  onTranscriptionComplete: (text: string) => void
  onError: (error: string) => void
}

export default function VoiceRecorder({
  onTranscriptionComplete,
  onError,
}: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [audioLevels, setAudioLevels] = useState<number[]>([])
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const maxRecordingTime = 60 // 60 seconds

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = setInterval(() => {
        setElapsedTime((prev) => {
          if (prev >= maxRecordingTime) {
            stopRecording()
            return maxRecordingTime
          }
          return prev + 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRecording])

  useEffect(() => {
    if (isRecording && analyserRef.current) {
      const updateAudioLevels = () => {
        const analyser = analyserRef.current
        if (!analyser) return

        const bufferLength = analyser.frequencyBinCount
        const dataArray = new Uint8Array(bufferLength)
        analyser.getByteFrequencyData(dataArray)

        // Get levels for visualization (simplified to 5 bars)
        const levels: number[] = []
        const step = Math.floor(bufferLength / 5)
        for (let i = 0; i < 5; i++) {
          levels.push(dataArray[i * step] / 255)
        }
        setAudioLevels(levels)

        animationFrameRef.current = requestAnimationFrame(updateAudioLevels)
      }
      updateAudioLevels()
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isRecording])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      
      // Set up audio context for visualization
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const source = audioContext.createMediaStreamSource(stream)
      const analyser = audioContext.createAnalyser()
      analyser.fftSize = 256
      source.connect(analyser)
      
      audioContextRef.current = audioContext
      analyserRef.current = analyser

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm',
      })

      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop())
        if (audioContextRef.current) {
          audioContextRef.current.close()
        }
      }

      mediaRecorder.start()
      mediaRecorderRef.current = mediaRecorder
      setIsRecording(true)
      setElapsedTime(0)
    } catch (error) {
      console.error('Error starting recording:', error)
      onError('Failed to access microphone. Please check permissions.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      transcribeAudio()
    }
  }

  const transcribeAudio = async () => {
    if (audioChunksRef.current.length === 0) {
      onError('No audio recorded')
      return
    }

    setIsTranscribing(true)

    try {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
      const formData = new FormData()
      formData.append('audio', audioBlob, 'recording.webm')

      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Transcription failed')
      }

      const data = await response.json()
      onTranscriptionComplete(data.text)
    } catch (error) {
      console.error('Error transcribing:', error)
      onError('Failed to transcribe audio. Please try typing instead.')
    } finally {
      setIsTranscribing(false)
      setElapsedTime(0)
      setAudioLevels([])
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isTranscribing}
        whileHover={!isTranscribing ? { scale: 1.1 } : {}}
        whileTap={!isTranscribing ? { scale: 0.95 } : {}}
        className={cn(
          'w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300',
          isRecording
            ? 'bg-red-500 animate-pulse-glow'
            : isTranscribing
            ? 'bg-gray-500 cursor-not-allowed'
            : 'gradient-primary shadow-lg shadow-purple-500/50'
        )}
      >
        <AnimatePresence mode="wait">
          {isTranscribing ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </motion.div>
          ) : isRecording ? (
            <motion.div
              key="stop"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <Square className="w-6 h-6 text-white fill-white" />
            </motion.div>
          ) : (
            <motion.div
              key="mic"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <Mic className="w-8 h-8 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="text-white text-sm font-medium">
              {formatTime(elapsedTime)}
            </div>
            <div className="flex items-end gap-1 h-12">
              {audioLevels.map((level, index) => (
                <motion.div
                  key={index}
                  className="w-2 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full"
                  animate={{
                    height: `${Math.max(level * 40, 4)}px`,
                  }}
                  transition={{ duration: 0.1 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isTranscribing && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white/70 text-sm"
        >
          Transcribing...
        </motion.p>
      )}
    </div>
  )
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

