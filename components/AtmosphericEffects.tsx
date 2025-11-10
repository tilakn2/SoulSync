'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

// Enhanced floating herb particles with more variety
export function HerbParticles() {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 18 + Math.random() * 15,
    size: 1.5 + Math.random() * 4,
    type: Math.floor(Math.random() * 3), // 0: small, 1: medium, 2: large
  }))

  const getParticleStyle = (type: number, size: number) => {
    const styles = [
      // Small particles - herb dust
      {
        background: 'radial-gradient(circle, rgba(74,107,46,0.5) 0%, rgba(61,40,23,0.2) 100%)',
        boxShadow: '0 0 6px rgba(74,107,46,0.4), 0 0 12px rgba(74,107,46,0.2)',
      },
      // Medium particles - leaf fragments
      {
        background: 'radial-gradient(circle, rgba(92,69,48,0.6) 0%, rgba(61,40,23,0.3) 100%)',
        boxShadow: '0 0 8px rgba(92,69,48,0.5), 0 0 16px rgba(92,69,48,0.25)',
      },
      // Large particles - larger herb pieces
      {
        background: 'radial-gradient(circle, rgba(106,84,54,0.7) 0%, rgba(74,53,32,0.4) 100%)',
        boxShadow: '0 0 10px rgba(106,84,54,0.6), 0 0 20px rgba(106,84,54,0.3)',
      },
    ]
    return styles[type] || styles[1]
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map((particle) => {
        const style = getParticleStyle(particle.type, particle.size)
        return (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              ...style,
            }}
            animate={{
              y: [0, -40, -80, -40, 0, 20, 0],
              x: [0, 15, -15, 10, -10, 5, 0],
              opacity: [0.2, 0.6, 0.5, 0.7, 0.4, 0.5, 0.2],
              scale: [1, 1.3, 0.9, 1.2, 0.8, 1.1, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )
      })}
      
      {/* Sparkle effects - light herb dust */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${10 + (i * 7)}%`,
            top: `${15 + (i * 6)}%`,
            width: '2px',
            height: '2px',
            background: 'rgba(168,152,133,0.8)',
            boxShadow: '0 0 4px rgba(168,152,133,0.6), 0 0 8px rgba(168,152,133,0.4)',
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

// Enhanced light rays with more atmospheric depth
export function LightRays() {
  const rays = [
    { left: '15%', delay: 0, duration: 9, width: '1px', intensity: 0.12 },
    { left: '25%', delay: 1, duration: 11, width: '1px', intensity: 0.1 },
    { left: '35%', delay: 0.5, duration: 10, width: '0.5px', intensity: 0.08 },
    { left: '65%', delay: 1.5, duration: 12, width: '1px', intensity: 0.1 },
    { left: '75%', delay: 2, duration: 9, width: '1px', intensity: 0.12 },
    { left: '85%', delay: 0.8, duration: 11, width: '0.5px', intensity: 0.08 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
      {rays.map((ray, i) => (
        <motion.div
          key={i}
          className="absolute top-0 h-full"
          style={{
            left: ray.left,
            width: ray.width,
            background: `linear-gradient(to bottom, transparent, rgba(168,152,133,${ray.intensity}), rgba(184,168,150,${ray.intensity * 0.8}), transparent)`,
            boxShadow: `0 0 ${15 + i * 2}px rgba(168,152,133,${ray.intensity * 1.5}), 0 0 ${25 + i * 3}px rgba(168,152,133,${ray.intensity})`,
          }}
          animate={{
            opacity: [ray.intensity * 0.5, ray.intensity * 1.5, ray.intensity * 0.5],
            x: [-2, 2, -2],
            scaleY: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: ray.duration,
            delay: ray.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Central light glow around book area */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: '600px',
          height: '800px',
          background: 'radial-gradient(ellipse, rgba(168,152,133,0.08) 0%, rgba(150,135,117,0.04) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          opacity: [0.6, 0.9, 0.6],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}

// Enhanced mist wisps with more organic movement
export function MistWisps() {
  const wisps = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 25 + Math.random() * 20,
    size: 150 + Math.random() * 150,
    height: 80 + Math.random() * 120,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
      {wisps.map((wisp) => (
        <motion.div
          key={wisp.id}
          className="absolute rounded-full blur-2xl"
          style={{
            left: `${wisp.x}%`,
            top: `${wisp.y}%`,
            width: `${wisp.size}px`,
            height: `${wisp.height}px`,
            background: 'radial-gradient(ellipse, rgba(168,152,133,0.12) 0%, rgba(150,135,117,0.08) 30%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          animate={{
            x: [0, 60, -40, 30, -20, 10, 0],
            y: [0, -50, 40, -30, 25, -15, 0],
            opacity: [0.08, 0.2, 0.15, 0.18, 0.12, 0.16, 0.08],
            scale: [1, 1.4, 0.9, 1.2, 0.95, 1.1, 1],
            rotate: [0, 5, -5, 3, -3, 0],
          }}
          transition={{
            duration: wisp.duration,
            delay: wisp.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Subtle ground mist */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-64 blur-3xl"
        style={{
          background: 'linear-gradient(to top, rgba(168,152,133,0.15) 0%, rgba(150,135,117,0.1) 50%, transparent 100%)',
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
          height: ['256px', '320px', '256px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}

