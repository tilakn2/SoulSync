'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'spotify'
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  className,
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 font-semibold text-lg rounded-full relative overflow-hidden transition-all duration-300'
  
  const variants = {
    primary: 'gradient-primary text-white shadow-lg shadow-purple-500/50',
    secondary: 'glass text-white border border-white/20 hover:border-white/40',
    spotify: 'bg-[#1DB954] text-white hover:bg-[#1ed760] shadow-lg shadow-green-500/50',
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={cn(
        baseStyles,
        variants[variant],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && !disabled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '200%' }}
          transition={{ duration: 0.7 }}
        />
      )}
    </motion.button>
  )
}

