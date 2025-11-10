'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import BotanicalDivider from '@/components/BotanicalDivider'
import HerbCard from '@/components/HerbCard'

export default function ChatPage() {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant', content: string }>>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Based on your description of "${userMessage}", I recommend a soothing herbal remedy. Mix chamomile, lavender, and eucalyptus in equal parts. Steep for 10 minutes in hot water, then strain.`
      }])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: `
        radial-gradient(ellipse at 20% 30%, rgba(212,196,176,0.15) 0%, transparent 50%),
        radial-gradient(ellipse at 80% 70%, rgba(196,180,160,0.12) 0%, transparent 50%),
        radial-gradient(ellipse at top, rgba(245,240,232,0.25) 0%, transparent 50%),
        linear-gradient(135deg, #f5f0e8 0%, #ede5d8 20%, #e8ddd0 40%, #e0d5c8 50%, #e8ddd0 60%, #ede5d8 80%, #f5f0e8 100%)
      `,
    }}>
      {/* Enhanced aged paper texture with more depth */}
      <div 
        className="fixed inset-0 opacity-35 pointer-events-none z-0"
        style={{
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E"),
            linear-gradient(45deg, rgba(212,196,176,0.12) 25%, transparent 25%, transparent 75%, rgba(212,196,176,0.12) 75%),
            linear-gradient(45deg, rgba(212,196,176,0.12) 25%, transparent 25%, transparent 75%, rgba(212,196,176,0.12) 75%),
            radial-gradient(circle at 30% 40%, rgba(196,180,160,0.08) 0%, transparent 40%),
            radial-gradient(circle at 70% 60%, rgba(180,164,144,0.08) 0%, transparent 40%)
          `,
          backgroundSize: '200px 200px, 20px 20px, 40px 40px, 300px 300px, 250px 250px',
          backgroundPosition: '0 0, 0 0, 20px 20px, 0 0, 0 0',
        }}
      />

      {/* Enhanced botanical watermarks - multiple subtle illustrations */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-6">
        <svg viewBox="0 0 800 800" className="w-full h-full">
          {/* Top left botanical */}
          <g transform="translate(100, 100)">
            <path d="M 0,50 Q 30,20 60,40 Q 80,60 70,80 Q 60,100 40,90 Q 20,80 10,60" 
                  fill="none" stroke="#3d2817" strokeWidth="1.5" opacity="0.3"/>
            <ellipse cx="40" cy="60" rx="12" ry="18" fill="#4a3520" opacity="0.2" transform="rotate(45 40 60)"/>
          </g>
          {/* Top right */}
          <g transform="translate(600, 120) scale(-1, 1)">
            <path d="M 0,50 Q 30,20 60,40 Q 80,60 70,80 Q 60,100 40,90 Q 20,80 10,60" 
                  fill="none" stroke="#3d2817" strokeWidth="1.5" opacity="0.3"/>
            <ellipse cx="40" cy="60" rx="12" ry="18" fill="#4a3520" opacity="0.2" transform="rotate(45 40 60)"/>
          </g>
          {/* Bottom left */}
          <g transform="translate(120, 600)">
            <path d="M 0,50 Q 30,20 60,40 Q 80,60 70,80 Q 60,100 40,90 Q 20,80 10,60" 
                  fill="none" stroke="#3d2817" strokeWidth="1.5" opacity="0.3"/>
            <ellipse cx="40" cy="60" rx="12" ry="18" fill="#4a3520" opacity="0.2" transform="rotate(-45 40 60)"/>
          </g>
          {/* Bottom right */}
          <g transform="translate(680, 620) scale(-1, 1)">
            <path d="M 0,50 Q 30,20 60,40 Q 80,60 70,80 Q 60,100 40,90 Q 20,80 10,60" 
                  fill="none" stroke="#3d2817" strokeWidth="1.5" opacity="0.3"/>
            <ellipse cx="40" cy="60" rx="12" ry="18" fill="#4a3520" opacity="0.2" transform="rotate(-45 40 60)"/>
          </g>
        </svg>
      </div>

      {/* Enhanced animated root borders with more detail */}
      <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
        {/* Left border - more elaborate */}
        <motion.svg
          className="absolute left-0 top-0 bottom-0 w-40 md:w-48"
          viewBox="0 0 120 1000"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 2 }}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="leftRootGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2a1f15" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#3d2817" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2a1f15" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 60,0 Q 70,120 65,240 Q 60,360 65,480 Q 70,600 60,720 Q 55,840 60,1000"
            fill="none"
            stroke="url(#leftRootGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.path
            d="M 50,0 Q 55,100 52,200 Q 50,300 52,400 Q 55,500 50,600 Q 48,700 50,800 Q 52,900 50,1000"
            fill="none"
            stroke="#3d2817"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 5, delay: 0.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          />
          {[120, 280, 440, 600, 760].map((y, i) => (
            <motion.ellipse
              key={i}
              cx="60"
              cy={y}
              rx="10"
              ry="14"
              fill="#4a3520"
              opacity="0.5"
              transform={`rotate(${i * 25} 60 ${y})`}
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 4 + i * 0.5,
                delay: i * 0.3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
          {/* Small root branches */}
          {[200, 350, 500, 650, 800].map((y, i) => (
            <motion.path
              key={`branch-${i}`}
              d={`M 60,${y} Q ${45 + i * 2},${y + 30} ${35 + i * 3},${y + 50} Q ${30 + i * 2},${y + 70} ${25 + i},${y + 90}`}
              fill="none"
              stroke="#3d2817"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.4, 0.3, 0.4, 0] }}
              transition={{
                duration: 3 + i * 0.3,
                delay: i * 0.4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.svg>

        {/* Right border - mirrored and enhanced */}
        <motion.svg
          className="absolute right-0 top-0 bottom-0 w-40 md:w-48"
          viewBox="0 0 120 1000"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 2, delay: 0.5 }}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="rightRootGrad" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#2a1f15" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#3d2817" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2a1f15" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 60,0 Q 50,120 55,240 Q 60,360 55,480 Q 50,600 60,720 Q 65,840 60,1000"
            fill="none"
            stroke="url(#rightRootGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, delay: 0.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.path
            d="M 70,0 Q 65,100 68,200 Q 70,300 68,400 Q 65,500 70,600 Q 72,700 70,800 Q 68,900 70,1000"
            fill="none"
            stroke="#3d2817"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 5, delay: 1, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          />
          {[140, 300, 460, 620, 780].map((y, i) => (
            <motion.ellipse
              key={i}
              cx="60"
              cy={y}
              rx="10"
              ry="14"
              fill="#4a3520"
              opacity="0.5"
              transform={`rotate(${-i * 25} 60 ${y})`}
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 4 + i * 0.5,
                delay: i * 0.3 + 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
          {/* Small root branches */}
          {[220, 370, 520, 670, 820].map((y, i) => (
            <motion.path
              key={`branch-r-${i}`}
              d={`M 60,${y} Q ${75 - i * 2},${y + 30} ${85 - i * 3},${y + 50} Q ${90 - i * 2},${y + 70} ${95 - i},${y + 90}`}
              fill="none"
              stroke="#3d2817"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.4, 0.3, 0.4, 0] }}
              transition={{
                duration: 3 + i * 0.3,
                delay: i * 0.4 + 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          className="pt-8 pb-6 px-4 md:px-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-6xl mx-auto">
            <h1
              className="text-4xl md:text-5xl font-bold text-center mb-2"
              style={{
                fontFamily: "'Cinzel', serif",
                color: '#3d2817',
                textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
              }}
            >
              Apothecary Journal
            </h1>
            <p
              className="text-center text-lg"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: '#5c4530',
                fontStyle: 'italic',
              }}
            >
              Describe your ailment, and I shall provide nature's remedy
            </p>
          </div>
        </motion.header>

        <BotanicalDivider />

        {/* Chat interface */}
        <div className="flex-1 max-w-4xl mx-auto w-full px-4 md:px-8 pb-8">
          <motion.div
            className="bg-[#f5f0e8] rounded-lg shadow-xl border-2 border-[#d4c4b0] p-6 md:p-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{
              background: `
                linear-gradient(135deg, #f5f0e8 0%, #ede5d8 100%),
                url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")
              `,
              backgroundSize: '100% 100%, 50px 50px',
              minHeight: '400px',
            }}
          >
            {/* Messages */}
            <div className="space-y-6 mb-6 max-h-[500px] overflow-y-auto pr-2">
              {messages.length === 0 && (
                <div className="text-center py-12">
                  <p
                    className="text-lg"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: '#5c4530',
                      fontStyle: 'italic',
                    }}
                  >
                    Begin by describing your symptoms or ailment...
                  </p>
                </div>
              )}
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      msg.role === 'user'
                        ? 'bg-[#4a6b2e] text-white'
                        : 'bg-[#e8ddd0] text-[#3d2817] border border-[#d4c4b0]'
                    }`}
                    style={{
                      fontFamily: msg.role === 'user' ? "'Cormorant Garamond', serif" : "'Cormorant Garamond', serif",
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    }}
                  >
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="bg-[#e8ddd0] rounded-lg p-4 border border-[#d4c4b0]">
                    <div className="flex space-x-2">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-[#5c4530] rounded-full"
                          animate={{ y: [0, -8, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input form */}
            <form onSubmit={handleSubmit} className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your ailment..."
                className="flex-1 px-4 py-3 rounded-lg border-2 border-[#d4c4b0] bg-white focus:outline-none focus:border-[#4a6b2e] focus:ring-2 focus:ring-[#4a6b2e]/20"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.1rem',
                  color: '#3d2817',
                }}
              />
              <motion.button
                type="submit"
                disabled={isLoading || !input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-lg text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #5a7c3e 0%, #4a6b2e 100%)',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.1rem',
                }}
              >
                Send
              </motion.button>
            </form>
          </motion.div>

          {/* Suggested items */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h2
              className="text-3xl font-bold mb-6 text-center"
              style={{
                fontFamily: "'Cinzel', serif",
                color: '#3d2817',
              }}
            >
              Suggested Remedies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <HerbCard
                name="Chamomile Blend"
                description="A soothing herbal mixture perfect for relaxation and sleep. Hand-picked and carefully dried."
                price="$12.99"
              />
              <HerbCard
                name="Eucalyptus Essence"
                description="Fresh eucalyptus leaves for respiratory relief and aromatic therapy."
                price="$15.99"
              />
              <HerbCard
                name="Lavender Collection"
                description="Premium dried lavender flowers for stress relief and natural fragrance."
                price="$18.99"
              />
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

