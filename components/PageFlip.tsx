'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ReactNode } from 'react'

interface PageFlipProps {
  isOpen: boolean
  children: ReactNode
  onAnimationComplete?: () => void
}

export default function PageFlip({ isOpen, children, onAnimationComplete }: PageFlipProps) {
  return (
    <AnimatePresence mode="wait">
      {!isOpen ? (
        <motion.div
          key="closed"
          initial={{ rotateY: 0, scale: 1, z: 0 }}
          animate={{ rotateY: 0, scale: 1, z: 0 }}
          exit={{ 
            rotateY: -90, 
            opacity: 0,
            scale: 0.95,
            z: -200,
            x: -50
          }}
          transition={{ 
            duration: 1.2, 
            ease: [0.4, 0, 0.2, 1],
          }}
          style={{
            transformStyle: "preserve-3d",
            perspective: "1200px",
            transformOrigin: "left center",
          }}
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          key="open"
          initial={{ 
            rotateY: 90, 
            opacity: 0,
            scale: 0.95,
            z: -200,
            x: 50
          }}
          animate={{ 
            rotateY: 0, 
            opacity: 1,
            scale: 1,
            z: 0,
            x: 0
          }}
          transition={{ 
            duration: 1.2, 
            ease: [0.4, 0, 0.2, 1],
          }}
          onAnimationComplete={onAnimationComplete}
          style={{
            transformStyle: "preserve-3d",
            perspective: "1200px",
            transformOrigin: "right center",
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

