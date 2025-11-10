'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface HerbCardProps {
  name: string
  description: string
  price: string
  image?: string
}

export default function HerbCard({ name, description, price, image }: HerbCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative bg-[#f5f0e8] rounded-lg p-6 shadow-lg border-2 border-[#d4c4b0] overflow-hidden group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ 
        scale: 1.03,
        boxShadow: "0 16px 32px rgba(0,0,0,0.2), 0 0 30px rgba(92,69,48,0.3), inset 0 0 20px rgba(74,107,46,0.1)"
      }}
      style={{
        background: `
          linear-gradient(135deg, #f5f0e8 0%, #ede5d8 50%, #e8ddd0 100%),
          url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")
        `,
        backgroundSize: '100% 100%, 50px 50px',
      }}
    >
      {/* Pressed herb specimen border effect - more detailed */}
      <div className="absolute inset-0 border-2 border-dashed border-[#c4b5a0] opacity-40 rounded-lg" />
      <div className="absolute inset-2 border border-[#b8a896] opacity-20 rounded-lg" />
      
      {/* Enhanced corner decorations - botanical style */}
      <div className="absolute top-2 left-2 w-10 h-10 opacity-25">
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <path d="M 2,12 Q 6,8 12,12 Q 18,16 22,12" fill="none" stroke="#3d2817" strokeWidth="1.5" strokeLinecap="round"/>
          <ellipse cx="12" cy="12" rx="3" ry="5" fill="#4a3520" opacity="0.3" transform="rotate(30 12 12)"/>
        </svg>
      </div>
      <div className="absolute bottom-2 right-2 w-10 h-10 opacity-25 transform rotate-180">
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <path d="M 2,12 Q 6,8 12,12 Q 18,16 22,12" fill="none" stroke="#3d2817" strokeWidth="1.5" strokeLinecap="round"/>
          <ellipse cx="12" cy="12" rx="3" ry="5" fill="#4a3520" opacity="0.3" transform="rotate(30 12 12)"/>
        </svg>
      </div>
      <div className="absolute top-2 right-2 w-8 h-8 opacity-20">
        <svg viewBox="0 0 20 20" className="w-full h-full">
          <circle cx="10" cy="10" r="4" fill="none" stroke="#3d2817" strokeWidth="1"/>
          <circle cx="10" cy="10" r="2" fill="#4a3520" opacity="0.4"/>
        </svg>
      </div>
      <div className="absolute bottom-2 left-2 w-8 h-8 opacity-20">
        <svg viewBox="0 0 20 20" className="w-full h-full">
          <circle cx="10" cy="10" r="4" fill="none" stroke="#3d2817" strokeWidth="1"/>
          <circle cx="10" cy="10" r="2" fill="#4a3520" opacity="0.4"/>
        </svg>
      </div>

      {/* Animated root vines on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Root curling from corners */}
        <motion.svg
          className="absolute top-0 left-0 w-32 h-32"
          viewBox="0 0 100 100"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isHovered ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <path
            d="M 0,100 Q 20,80 40,60 Q 60,40 80,20 Q 90,10 100,0"
            fill="none"
            stroke="#3d2817"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse cx="50" cy="50" rx="6" ry="8" fill="#4a3520" opacity="0.5" transform="rotate(45 50 50)"/>
        </motion.svg>
        <motion.svg
          className="absolute bottom-0 right-0 w-32 h-32"
          viewBox="0 0 100 100"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isHovered ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        >
          <path
            d="M 100,0 Q 80,20 60,40 Q 40,60 20,80 Q 10,90 0,100"
            fill="none"
            stroke="#3d2817"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse cx="50" cy="50" rx="6" ry="8" fill="#4a3520" opacity="0.5" transform="rotate(-45 50 50)"/>
        </motion.svg>
        <motion.svg
          className="absolute top-0 right-0 w-28 h-28"
          viewBox="0 0 80 80"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isHovered ? { pathLength: 1, opacity: 0.5 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          <path
            d="M 80,0 Q 60,15 40,30 Q 20,45 0,60"
            fill="none"
            stroke="#4a3520"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.svg>
        <motion.svg
          className="absolute bottom-0 left-0 w-28 h-28"
          viewBox="0 0 80 80"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isHovered ? { pathLength: 1, opacity: 0.5 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          <path
            d="M 0,80 Q 20,65 40,50 Q 60,35 80,20"
            fill="none"
            stroke="#4a3520"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.svg>
      </motion.div>

      <div className="relative z-10">
        <h3 
          className="text-2xl md:text-3xl font-bold mb-3"
          style={{
            fontFamily: "'Cinzel', serif",
            color: '#3d2817',
            textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
          }}
        >
          {name}
        </h3>
        <p 
          className="text-sm md:text-base mb-5 leading-relaxed"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#5c4530',
            lineHeight: '1.7',
          }}
        >
          {description}
        </p>
        <div className="flex items-center justify-between pt-2 border-t border-[#d4c4b0] border-opacity-50">
          <span 
            className="text-xl font-semibold"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#4a6b2e',
              textShadow: '0 1px 2px rgba(0,0,0,0.1)',
            }}
          >
            {price}
          </span>
          <motion.button
            whileHover={{ scale: 1.08, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 rounded-md text-sm font-medium text-white relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #5a7c3e 0%, #4a6b2e 50%, #3a5a1e 100%)',
              fontFamily: "'Cormorant Garamond', serif",
              boxShadow: '0 4px 12px rgba(74,107,46,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
            <span className="relative z-10">Add to Cart</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '200%' }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>
        </div>
      </div>

      {/* Enhanced glow on hover with root theme */}
      <motion.div
        className="absolute inset-0 rounded-lg pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          background: 'radial-gradient(circle at center, rgba(74,107,46,0.15), rgba(92,69,48,0.1), transparent 70%)',
        }}
      />
      
      {/* Subtle pressed paper effect */}
      <div 
        className="absolute inset-0 rounded-lg pointer-events-none opacity-30"
        style={{
          background: 'linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.02) 50%, transparent 100%)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
        }}
      />
    </motion.div>
  )
}

