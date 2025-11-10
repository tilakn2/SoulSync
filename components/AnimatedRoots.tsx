'use client'

import { motion } from 'framer-motion'

interface RootProps {
  delay?: number
  duration?: number
  path: string
  className?: string
  viewBox?: string
  strokeWidth?: number
}

const RootPath = ({ delay = 0, duration = 8, path, className = '', viewBox = "0 0 200 200", strokeWidth = 2 }: RootProps) => {
  return (
    <motion.svg
      className={`absolute ${className}`}
      viewBox={viewBox}
      initial="hidden"
      animate="visible"
      style={{ overflow: 'visible' }}
      preserveAspectRatio="none"
    >
      {/* Main root path - darker, thicker */}
      <motion.path
        d={path}
        fill="none"
        stroke="#2a1f15"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: [0, 0.4, 0.6, 0.5, 0.4],
            transition: {
              pathLength: { duration, delay, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" },
              opacity: { duration, delay, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }
            }
          }
        }}
      />
      {/* Secondary root path - lighter, thinner */}
      <motion.path
        d={path}
        fill="none"
        stroke="#3d2817"
        strokeWidth={strokeWidth * 0.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: [0, 0.25, 0.4, 0.3, 0.25],
            transition: {
              pathLength: { duration: duration * 1.3, delay: delay + 0.3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" },
              opacity: { duration: duration * 1.3, delay: delay + 0.3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }
            }
          }
        }}
      />
      {/* Accent root path - subtle highlight */}
      <motion.path
        d={path}
        fill="none"
        stroke="#4a3520"
        strokeWidth={strokeWidth * 0.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: [0, 0.15, 0.25, 0.2, 0.15],
            transition: {
              pathLength: { duration: duration * 1.5, delay: delay + 0.6, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" },
              opacity: { duration: duration * 1.5, delay: delay + 0.6, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }
            }
          }
        }}
      />
    </motion.svg>
  )
}

export default function AnimatedRoots() {
  // Roots growing from corners toward center (where book is)
  // These paths are designed to converge toward the center of the viewport
  const rootPaths = [
    // Top left corner - growing toward center-right
    { 
      path: "M 0,0 Q 50,30 120,80 Q 180,130 250,180 Q 300,220 350,250", 
      className: "top-0 left-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 0, 
      duration: 12,
      strokeWidth: 2.5
    },
    { 
      path: "M 20,20 Q 60,50 130,100 Q 200,150 270,200 Q 320,240 370,270", 
      className: "top-0 left-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 1.5, 
      duration: 14,
      strokeWidth: 2
    },
    { 
      path: "M 10,40 Q 40,70 100,120 Q 160,170 220,220 Q 280,260 340,290", 
      className: "top-0 left-0 w-[35vw] h-[45vh]", 
      viewBox: "0 0 400 300",
      delay: 3, 
      duration: 13,
      strokeWidth: 1.8
    },
    
    // Top right corner - growing toward center-left
    { 
      path: "M 400,0 Q 350,30 280,80 Q 220,130 150,180 Q 100,220 50,250", 
      className: "top-0 right-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 0.5, 
      duration: 11,
      strokeWidth: 2.5
    },
    { 
      path: "M 380,20 Q 340,50 270,100 Q 200,150 130,200 Q 80,240 30,270", 
      className: "top-0 right-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 2, 
      duration: 15,
      strokeWidth: 2
    },
    { 
      path: "M 390,40 Q 360,70 300,120 Q 240,170 180,220 Q 120,260 60,290", 
      className: "top-0 right-0 w-[35vw] h-[45vh]", 
      viewBox: "0 0 400 300",
      delay: 3.5, 
      duration: 12,
      strokeWidth: 1.8
    },
    
    // Bottom left corner - growing toward center-right
    { 
      path: "M 0,600 Q 50,570 120,520 Q 180,470 250,420 Q 300,380 350,350", 
      className: "bottom-0 left-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 0.3, 
      duration: 13,
      strokeWidth: 2.5
    },
    { 
      path: "M 20,580 Q 60,550 130,500 Q 200,450 270,400 Q 320,360 370,330", 
      className: "bottom-0 left-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 1.8, 
      duration: 14,
      strokeWidth: 2
    },
    { 
      path: "M 10,560 Q 40,530 100,480 Q 160,430 220,380 Q 280,340 340,310", 
      className: "bottom-0 left-0 w-[35vw] h-[45vh]", 
      viewBox: "0 0 400 300",
      delay: 3.2, 
      duration: 12,
      strokeWidth: 1.8
    },
    
    // Bottom right corner - growing toward center-left
    { 
      path: "M 400,600 Q 350,570 280,520 Q 220,470 150,420 Q 100,380 50,350", 
      className: "bottom-0 right-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 0.7, 
      duration: 12,
      strokeWidth: 2.5
    },
    { 
      path: "M 380,580 Q 340,550 270,500 Q 200,450 130,400 Q 80,360 30,330", 
      className: "bottom-0 right-0 w-[40vw] h-[50vh]", 
      viewBox: "0 0 400 300",
      delay: 2.3, 
      duration: 15,
      strokeWidth: 2
    },
    { 
      path: "M 390,560 Q 360,530 300,480 Q 240,430 180,380 Q 120,340 60,310", 
      className: "bottom-0 right-0 w-[35vw] h-[45vh]", 
      viewBox: "0 0 400 300",
      delay: 3.8, 
      duration: 13,
      strokeWidth: 1.8
    },
    
    // Side roots - growing horizontally toward center
    { 
      path: "M 0,300 Q 80,280 160,300 Q 240,320 320,300 Q 400,280 480,300", 
      className: "left-0 top-1/2 -translate-y-1/2 w-[60vw] h-[20vh]", 
      viewBox: "0 0 500 100",
      delay: 0.4, 
      duration: 16,
      strokeWidth: 2
    },
    { 
      path: "M 500,300 Q 420,320 340,300 Q 260,280 180,300 Q 100,320 20,300", 
      className: "right-0 top-1/2 -translate-y-1/2 w-[60vw] h-[20vh]", 
      viewBox: "0 0 500 100",
      delay: 1.2, 
      duration: 17,
      strokeWidth: 2
    },
    
    // Vertical side roots
    { 
      path: "M 300,0 Q 280,80 300,160 Q 320,240 300,320 Q 280,400 300,480 Q 320,560 300,640", 
      className: "top-0 left-1/2 -translate-x-1/2 w-[15vw] h-full", 
      viewBox: "0 0 100 700",
      delay: 0.6, 
      duration: 18,
      strokeWidth: 2
    },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {rootPaths.map((root, index) => (
        <RootPath
          key={index}
          path={root.path}
          className={root.className}
          viewBox={root.viewBox}
          delay={root.delay}
          duration={root.duration}
          strokeWidth={root.strokeWidth}
        />
      ))}
      
      {/* Small organic root details scattered around */}
      {Array.from({ length: 8 }).map((_, i) => {
        const positions = [
          { top: '10%', left: '15%' },
          { top: '15%', right: '20%' },
          { bottom: '12%', left: '18%' },
          { bottom: '18%', right: '15%' },
          { top: '50%', left: '5%' },
          { top: '50%', right: '5%' },
          { top: '25%', left: '50%' },
          { bottom: '25%', right: '50%' },
        ]
        const pos = positions[i]
        return (
          <motion.svg
            key={`detail-${i}`}
            className="absolute"
            style={{ ...pos, width: '120px', height: '120px' }}
            viewBox="0 0 100 100"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0.2, 0.3, 0] }}
            transition={{
              duration: 8 + i * 0.5,
              delay: i * 0.8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.path
              d={`M ${20 + i * 5},${30 + i * 3} Q ${40 + i * 2},${50 + i * 2} ${60 + i * 3},${70 + i * 4}`}
              fill="none"
              stroke="#3d2817"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{
                duration: 6 + i * 0.3,
                delay: i * 0.8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.svg>
        )
      })}
    </div>
  )
}

