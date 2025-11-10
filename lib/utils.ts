export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

export function getMoodMessage(emotion: string): string {
  const messages: Record<string, string> = {
    sad: "Here's your playlist to lift your spirits 🎵",
    happy: "Here's your playlist to keep the vibes going ✨",
    energetic: "Here's your playlist to match your energy ⚡",
    calm: "Here's your playlist to help you unwind 🌙",
    nostalgic: "Here's your playlist to take you back 🕰️",
    anxious: "Here's your playlist to help you find peace 🧘",
    angry: "Here's your playlist to channel that energy 💪",
    peaceful: "Here's your playlist to maintain the serenity 🌸",
    melancholic: "Here's your playlist to embrace the mood 🎭",
    excited: "Here's your playlist to amplify the excitement 🚀",
  }
  
  return messages[emotion.toLowerCase()] || "Here's your personalized playlist 🎶"
}

