'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#b8a896] via-[#a89885] to-[#968775] flex items-center justify-center p-4">
      
      {/* Book Container - SMALLER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full max-w-xl aspect-[3/4]"
      >
        
        {/* Main Book Cover */}
        <div 
          className="relative h-full w-full shadow-2xl overflow-visible"
          style={{
            background: `
              linear-gradient(135deg, 
                #2a1f15 0%,
                #3d2817 15%,
                #4a3520 30%,
                #3d2817 50%,
                #2a1f15 70%,
                #1a0f0a 85%,
                #2a1f15 100%
              )`,
            clipPath: `polygon(
              0% 0%,
              100% 0.5%,
              100.5% 25%,
              100% 50%,
              100.5% 75%,
              100% 99.5%,
              75% 100%,
              50% 99.5%,
              25% 100%,
              0% 99.5%,
              0.5% 75%,
              0% 50%,
              0.5% 25%
            )`,
            borderRadius: '3px'
          }}
        >
          
          {/* Very dark leather texture */}
          <div 
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: `
                url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='5' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
              mixBlendMode: 'overlay'
            }}
          />
          
          {/* Spine (left side) - DARKER */}
          <div 
            className="absolute left-0 top-0 bottom-0 w-14"
            style={{
              background: `linear-gradient(to right,
                #1a0f0a 0%,
                #2a1f15 30%,
                #3d2817 50%,
                #2a1f15 70%,
                #1a0f0a 100%
              )`,
              boxShadow: `
                inset -8px 0 12px rgba(0,0,0,0.8),
                inset 2px 0 4px rgba(92,69,48,0.2)
              `,
            }}
          >
            {/* Spine bands */}
            <div className="absolute inset-x-0.5 top-10 bottom-10 flex flex-col justify-between py-4">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i}
                  className="h-1 w-full"
                  style={{
                    background: 'linear-gradient(to bottom, rgba(92,69,48,0.5), rgba(0,0,0,0.7))',
                    boxShadow: 'inset 0 1px 1px rgba(0,0,0,0.9), 0 1px 0 rgba(92,69,48,0.2)'
                  }}
                />
              ))}
            </div>
          </div>
          
          {/* Main cover area */}
          <div className="absolute inset-0 left-14 p-6">
            
            {/* Ornate embossed border frame */}
            <div 
              className="relative h-full w-full"
              style={{
                border: '2px solid #3d2817',
                borderRadius: '2px',
                boxShadow: `
                  inset 0 0 0 1px rgba(92,69,48,0.4),
                  inset 2px 2px 6px rgba(0,0,0,0.7),
                  inset -2px -2px 4px rgba(92,69,48,0.15)
                `
              }}
            >
              
              {/* MASSIVE CORNER EMBROIDERY - Top Left */}
              <div className="absolute -top-2 -left-2 w-40 h-40 pointer-events-none opacity-90">
                <svg viewBox="0 0 160 160" className="w-full h-full">
                  {/* Large outer flourish */}
                  <path d="M 0,60 Q 15,30 35,20 Q 50,15 65,25 Q 75,35 70,50 Q 65,65 50,70 Q 35,72 25,65 Q 10,55 5,75" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <path d="M 60,0 Q 30,15 20,35 Q 15,50 25,65 Q 35,75 50,70 Q 65,65 70,50 Q 72,35 65,25 Q 55,10 75,5" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  
                  {/* Multiple circles */}
                  <circle cx="35" cy="35" r="18" fill="none" stroke="#5c4530" strokeWidth="2.5" opacity="0.8"/>
                  <circle cx="35" cy="35" r="12" fill="none" stroke="#6b5436" strokeWidth="2" opacity="0.7"/>
                  <circle cx="35" cy="35" r="6" fill="#5c4530" opacity="0.6"/>
                  
                  {/* Leaf clusters */}
                  <ellipse cx="50" cy="20" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(45 50 20)"/>
                  <ellipse cx="20" cy="50" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(-45 20 50)"/>
                  <ellipse cx="45" cy="25" rx="6" ry="10" fill="#5c4530" opacity="0.6" transform="rotate(30 45 25)"/>
                  <ellipse cx="25" cy="45" rx="6" ry="10" fill="#5c4530" opacity="0.6" transform="rotate(-30 25 45)"/>
                  
                  {/* Inner swirls */}
                  <path d="M 35,20 Q 45,25 45,35 Q 45,45 35,50 Q 25,45 25,35 Q 25,25 35,20" 
                        fill="#3d2817" opacity="0.7"/>
                  
                  {/* Vine details */}
                  <path d="M 10,10 Q 20,15 30,20 Q 25,25 20,30 Q 15,25 10,20" 
                        stroke="#4a3520" strokeWidth="2" fill="none" opacity="0.6"/>
                  <path d="M 15,5 Q 25,10 35,15" 
                        stroke="#5c4530" strokeWidth="1.5" fill="none" opacity="0.5"/>
                </svg>
              </div>
              
              {/* Top Right Corner - Mirrored */}
              <div className="absolute -top-2 -right-2 w-40 h-40 transform scale-x-[-1] opacity-90">
                <svg viewBox="0 0 160 160" className="w-full h-full">
                  <path d="M 0,60 Q 15,30 35,20 Q 50,15 65,25 Q 75,35 70,50 Q 65,65 50,70 Q 35,72 25,65 Q 10,55 5,75" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <path d="M 60,0 Q 30,15 20,35 Q 15,50 25,65 Q 35,75 50,70 Q 65,65 70,50 Q 72,35 65,25 Q 55,10 75,5" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <circle cx="35" cy="35" r="18" fill="none" stroke="#5c4530" strokeWidth="2.5" opacity="0.8"/>
                  <circle cx="35" cy="35" r="12" fill="none" stroke="#6b5436" strokeWidth="2" opacity="0.7"/>
                  <circle cx="35" cy="35" r="6" fill="#5c4530" opacity="0.6"/>
                  <ellipse cx="50" cy="20" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(45 50 20)"/>
                  <ellipse cx="20" cy="50" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(-45 20 50)"/>
                  <ellipse cx="45" cy="25" rx="6" ry="10" fill="#5c4530" opacity="0.6" transform="rotate(30 45 25)"/>
                  <ellipse cx="25" cy="45" rx="6" ry="10" fill="#5c4530" opacity="0.6" transform="rotate(-30 25 45)"/>
                  <path d="M 35,20 Q 45,25 45,35 Q 45,45 35,50 Q 25,45 25,35 Q 25,25 35,20" 
                        fill="#3d2817" opacity="0.7"/>
                </svg>
              </div>
              
              {/* Bottom Left Corner */}
              <div className="absolute -bottom-2 -left-2 w-40 h-40 transform scale-y-[-1] opacity-90">
                <svg viewBox="0 0 160 160" className="w-full h-full">
                  <path d="M 0,60 Q 15,30 35,20 Q 50,15 65,25 Q 75,35 70,50 Q 65,65 50,70 Q 35,72 25,65 Q 10,55 5,75" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <path d="M 60,0 Q 30,15 20,35 Q 15,50 25,65 Q 35,75 50,70 Q 65,65 70,50 Q 72,35 65,25 Q 55,10 75,5" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <circle cx="35" cy="35" r="18" fill="none" stroke="#5c4530" strokeWidth="2.5" opacity="0.8"/>
                  <circle cx="35" cy="35" r="12" fill="none" stroke="#6b5436" strokeWidth="2" opacity="0.7"/>
                  <circle cx="35" cy="35" r="6" fill="#5c4530" opacity="0.6"/>
                  <ellipse cx="50" cy="20" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(45 50 20)"/>
                  <ellipse cx="20" cy="50" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(-45 20 50)"/>
                  <path d="M 35,20 Q 45,25 45,35 Q 45,45 35,50 Q 25,45 25,35 Q 25,25 35,20" 
                        fill="#3d2817" opacity="0.7"/>
                </svg>
              </div>
              
              {/* Bottom Right Corner */}
              <div className="absolute -bottom-2 -right-2 w-40 h-40 transform scale-[-1] opacity-90">
                <svg viewBox="0 0 160 160" className="w-full h-full">
                  <path d="M 0,60 Q 15,30 35,20 Q 50,15 65,25 Q 75,35 70,50 Q 65,65 50,70 Q 35,72 25,65 Q 10,55 5,75" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <path d="M 60,0 Q 30,15 20,35 Q 15,50 25,65 Q 35,75 50,70 Q 65,65 70,50 Q 72,35 65,25 Q 55,10 75,5" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <circle cx="35" cy="35" r="18" fill="none" stroke="#5c4530" strokeWidth="2.5" opacity="0.8"/>
                  <circle cx="35" cy="35" r="12" fill="none" stroke="#6b5436" strokeWidth="2" opacity="0.7"/>
                  <circle cx="35" cy="35" r="6" fill="#5c4530" opacity="0.6"/>
                  <ellipse cx="50" cy="20" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(45 50 20)"/>
                  <ellipse cx="20" cy="50" rx="8" ry="14" fill="#4a3520" opacity="0.7" transform="rotate(-45 20 50)"/>
                </svg>
              </div>
              
              {/* HEAVY Side embroidery - Left */}
              <div className="absolute -left-3 top-1/4 w-24 h-64 opacity-85">
                <svg viewBox="0 0 100 260" className="w-full h-full">
                  {/* Main vine */}
                  <path d="M 50,10 Q 60,50 55,90 Q 50,130 55,170 Q 60,210 50,250" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  
                  {/* Flowers and leaves */}
                  <ellipse cx="50" cy="40" rx="12" ry="20" fill="#4a3520" opacity="0.7" transform="rotate(20 50 40)"/>
                  <ellipse cx="50" cy="70" rx="10" ry="16" fill="#5c4530" opacity="0.6" transform="rotate(-15 50 70)"/>
                  <ellipse cx="50" cy="110" rx="14" ry="22" fill="#4a3520" opacity="0.75" transform="rotate(25 50 110)"/>
                  <ellipse cx="50" cy="150" rx="11" ry="18" fill="#5c4530" opacity="0.65" transform="rotate(-20 50 150)"/>
                  <ellipse cx="50" cy="190" rx="13" ry="21" fill="#4a3520" opacity="0.7" transform="rotate(15 50 190)"/>
                  <ellipse cx="50" cy="230" rx="10" ry="16" fill="#5c4530" opacity="0.6" transform="rotate(-18 50 230)"/>
                  
                  {/* Decorative circles */}
                  <circle cx="50" cy="60" r="6" fill="#3d2817" opacity="0.7"/>
                  <circle cx="50" cy="130" r="7" fill="#3d2817" opacity="0.7"/>
                  <circle cx="50" cy="210" r="6" fill="#3d2817" opacity="0.7"/>
                </svg>
              </div>
              
              {/* Heavy Side embroidery - Right */}
              <div className="absolute -right-3 top-1/4 w-24 h-64 transform scale-x-[-1] opacity-85">
                <svg viewBox="0 0 100 260" className="w-full h-full">
                  <path d="M 50,10 Q 60,50 55,90 Q 50,130 55,170 Q 60,210 50,250" 
                        fill="none" stroke="#4a3520" strokeWidth="3" opacity="0.9"/>
                  <ellipse cx="50" cy="40" rx="12" ry="20" fill="#4a3520" opacity="0.7" transform="rotate(20 50 40)"/>
                  <ellipse cx="50" cy="70" rx="10" ry="16" fill="#5c4530" opacity="0.6" transform="rotate(-15 50 70)"/>
                  <ellipse cx="50" cy="110" rx="14" ry="22" fill="#4a3520" opacity="0.75" transform="rotate(25 50 110)"/>
                  <ellipse cx="50" cy="150" rx="11" ry="18" fill="#5c4530" opacity="0.65" transform="rotate(-20 50 150)"/>
                  <ellipse cx="50" cy="190" rx="13" ry="21" fill="#4a3520" opacity="0.7" transform="rotate(15 50 190)"/>
                  <ellipse cx="50" cy="230" rx="10" ry="16" fill="#5c4530" opacity="0.6" transform="rotate(-18 50 230)"/>
                  <circle cx="50" cy="60" r="6" fill="#3d2817" opacity="0.7"/>
                  <circle cx="50" cy="130" r="7" fill="#3d2817" opacity="0.7"/>
                  <circle cx="50" cy="210" r="6" fill="#3d2817" opacity="0.7"/>
                </svg>
              </div>
              
              {/* Top border embroidery */}
              <div className="absolute -top-3 left-1/4 right-1/4 h-20 opacity-80">
                <svg viewBox="0 0 200 80" className="w-full h-full" preserveAspectRatio="none">
                  <path d="M 20,40 Q 50,20 100,40 Q 150,20 180,40" 
                        fill="none" stroke="#4a3520" strokeWidth="2.5" opacity="0.9"/>
                  <ellipse cx="100" cy="40" rx="15" ry="8" fill="#5c4530" opacity="0.6"/>
                  <circle cx="60" cy="30" r="5" fill="#4a3520" opacity="0.7"/>
                  <circle cx="140" cy="30" r="5" fill="#4a3520" opacity="0.7"/>
                </svg>
              </div>
              
              {/* Bottom border embroidery */}
              <div className="absolute -bottom-3 left-1/4 right-1/4 h-20 transform scale-y-[-1] opacity-80">
                <svg viewBox="0 0 200 80" className="w-full h-full" preserveAspectRatio="none">
                  <path d="M 20,40 Q 50,20 100,40 Q 150,20 180,40" 
                        fill="none" stroke="#4a3520" strokeWidth="2.5" opacity="0.9"/>
                  <ellipse cx="100" cy="40" rx="15" ry="8" fill="#5c4530" opacity="0.6"/>
                  <circle cx="60" cy="30" r="5" fill="#4a3520" opacity="0.7"/>
                  <circle cx="140" cy="30" r="5" fill="#4a3520" opacity="0.7"/>
                </svg>
              </div>
              
              {/* Content - ANCIENT FONT */}
              <div className="relative h-full flex flex-col items-center justify-center px-20">
                
                {/* Title - ANCIENT FONT STYLE */}
                <h1 
                  className="text-4xl font-bold text-center tracking-[0.5em] mb-5"
                  style={{
                    fontFamily: "'Cinzel', 'Crimson Text', Georgia, serif",
                    color: '#a89885',
                    textShadow: `
                      2px 3px 4px rgba(0,0,0,0.9),
                      -1px -1px 1px rgba(92,69,48,0.4),
                      1px 1px 0 rgba(0,0,0,0.7)
                    `,
                    letterSpacing: '0.5em',
                    fontWeight: 700
                  }}
                >
                  ROOTED
                </h1>
                
                {/* Simple line */}
                <div 
                  className="w-28 h-px my-6"
                  style={{
                    background: 'rgba(92,69,48,0.5)',
                    boxShadow: '0 1px 0 rgba(0,0,0,0.7)'
                  }}
                />
                
                {/* Tagline - SMALLER, ANCIENT */}
                <p 
                  className="text-sm text-center italic mb-14 leading-relaxed"
                  style={{
                    fontFamily: "'Crimson Text', Georgia, serif",
                    color: '#968775',
                    textShadow: '1px 1px 3px rgba(0,0,0,0.8)',
                    letterSpacing: '0.05em'
                  }}
                >
                  Nature's remedies,<br/>digitally preserved
                </p>
                
                {/* Button */}
                <motion.button
                  onClick={() => router.push('/chat')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-9 py-2.5 font-sans font-semibold text-sm text-white rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, #5a7c3e 0%, #4a6b2e 100%)',
                    boxShadow: `
                      0 6px 18px rgba(0,0,0,0.5),
                      inset 0 1px 0 rgba(255,255,255,0.2)
                    `
                  }}
                >
                  Open Book
                </motion.button>
                
              </div>
              
            </div>
            
          </div>
          
          {/* Overall shadow/depth - DARKER */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: `
                inset 0 0 80px rgba(0,0,0,0.7),
                inset 30px 30px 60px rgba(0,0,0,0.5)
              `
            }}
          />
          
        </div>
        
        {/* Book shadow - DARKER */}
        <div 
          className="absolute inset-0 -z-10 blur-3xl opacity-80"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.8), transparent 70%)',
            transform: 'translateY(12px) scale(0.9)'
          }}
        />
        
      </motion.div>
      
    </div>
  )
}