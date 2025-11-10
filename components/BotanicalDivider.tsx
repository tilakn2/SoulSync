'use client'

import { motion } from 'framer-motion'

export default function BotanicalDivider() {
  return (
    <div className="w-full py-8 md:py-12 flex items-center justify-center">
      <motion.svg 
        viewBox="0 0 400 80" 
        className="w-full max-w-2xl h-20 md:h-24" 
        preserveAspectRatio="xMidYMid meet"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <defs>
          <linearGradient id="vineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2a1f15" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#3d2817" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#2a1f15" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4a3520" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#5c4530" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        
        {/* Main vine - animated */}
        <motion.path 
          d="M 30,40 Q 100,15 200,40 Q 300,65 370,40" 
          fill="none" 
          stroke="url(#vineGrad)" 
          strokeWidth="2.5" 
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* Secondary vine */}
        <motion.path 
          d="M 50,45 Q 120,25 190,45 Q 260,65 330,45" 
          fill="none" 
          stroke="#3d2817" 
          strokeWidth="1.8" 
          strokeLinecap="round"
          opacity="0.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 0.3, ease: "easeInOut" }}
        />
        
        {/* Enhanced leaves with more detail */}
        <motion.ellipse 
          cx="80" cy="30" 
          rx="10" ry="15" 
          fill="url(#leafGrad)" 
          transform="rotate(35 80 30)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
        <motion.ellipse 
          cx="140" cy="25" 
          rx="12" ry="16" 
          fill="url(#leafGrad)" 
          transform="rotate(-30 140 25)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
        <motion.ellipse 
          cx="200" cy="40" 
          rx="11" ry="17" 
          fill="url(#leafGrad)" 
          transform="rotate(25 200 40)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        />
        <motion.ellipse 
          cx="260" cy="50" 
          rx="10" ry="15" 
          fill="url(#leafGrad)" 
          transform="rotate(-35 260 50)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        />
        <motion.ellipse 
          cx="320" cy="35" 
          rx="9" ry="14" 
          fill="url(#leafGrad)" 
          transform="rotate(28 320 35)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        />
        
        {/* Small decorative elements */}
        <motion.circle 
          cx="110" cy="40" 
          r="4" 
          fill="#5c4530" 
          opacity="0.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        />
        <motion.circle 
          cx="200" cy="40" 
          r="5" 
          fill="#5c4530" 
          opacity="0.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
        />
        <motion.circle 
          cx="290" cy="40" 
          r="4" 
          fill="#5c4530" 
          opacity="0.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1.7 }}
        />
        
        {/* Small root tendrils */}
        <motion.path
          d="M 60,40 Q 55,35 50,30"
          fill="none"
          stroke="#3d2817"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
        />
        <motion.path
          d="M 340,40 Q 345,35 350,30"
          fill="none"
          stroke="#3d2817"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.9 }}
        />
      </motion.svg>
    </div>
  )
}

