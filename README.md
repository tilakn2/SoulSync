# SoulSync - Your Mood, Your Soundtrack

A mood-based Spotify playlist generator that uses AI to analyze your emotions and create personalized playlists.

## Features

- **Mood Analysis**: Describe your feelings through text or voice, and AI analyzes your mood
- **Voice Input**: Record your mood using your microphone with real-time transcription
- **Personalized Playlists**: Get a curated 20-song Spotify playlist that matches your emotional state
- **Beautiful UI**: Modern, futuristic design with glassmorphism effects and smooth animations
- **Spotify Integration**: Seamless OAuth authentication and playlist creation

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes
- **APIs**: 
  - Groq API (LLM for mood analysis and song generation)
  - Spotify Web API (playlist creation)
  - NextAuth.js (Spotify OAuth)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Groq API key ([Get one here](https://console.groq.com/))
- Spotify Developer account ([Create app here](https://developer.spotify.com/dashboard))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd aapp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
# Groq API
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxx

# Spotify API
SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
SPOTIFY_REDIRECT_URI=http://127.0.0.1:3000/api/auth/callback/spotify

# NextAuth
NEXTAUTH_URL=http://127.0.0.1:3000
NEXTAUTH_SECRET=your_random_secret_here
```

4. Generate a NextAuth secret:
```bash
openssl rand -base64 32
```

5. Set up Spotify App:
   - Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Create a new app
   - Add `http://127.0.0.1:3000/api/auth/callback/spotify` to Redirect URIs
   - Copy Client ID and Client Secret to `.env.local`

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
aapp/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts          # NextAuth configuration
│   │   ├── analyze-mood/
│   │   │   └── route.ts              # Groq mood analysis endpoint
│   │   ├── create-playlist/
│   │   │   └── route.ts              # Spotify playlist creation
│   │   └── transcribe/
│   │       └── route.ts               # Audio transcription
│   ├── playlist/
│   │   └── page.tsx                   # Playlist result page
│   ├── layout.tsx                     # Root layout
│   ├── page.tsx                       # Landing page
│   └── globals.css                     # Global styles
├── components/
│   ├── AlbumGrid.tsx                  # Album art grid display
│   ├── Button.tsx                     # Reusable button component
│   ├── LoadingScreen.tsx              # Loading overlay
│   ├── MoodInput.tsx                  # Text/voice input component
│   ├── PlaylistResult.tsx             # Playlist display
│   ├── SessionProvider.tsx            # NextAuth session provider
│   └── VoiceRecorder.tsx               # Voice recording UI
├── lib/
│   ├── groq.ts                        # Groq API client
│   ├── spotify.ts                     # Spotify API helpers
│   └── utils.ts                       # Utility functions
├── types/
│   ├── mood.ts                        # Mood analysis types
│   └── playlist.ts                    # Playlist types
└── .env.local.example                  # Environment variables template
```

## Usage

1. **Describe Your Mood**: Type or record how you're feeling
2. **Analyze**: AI analyzes your mood and selects 20 perfect songs
3. **Authenticate**: Connect your Spotify account (first time only)
4. **Get Playlist**: Your personalized playlist is created and ready to play!

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Update Spotify redirect URI to production URL:
   - Go to Spotify Developer Dashboard
   - Update Redirect URI to: `https://your-domain.vercel.app/api/auth/callback/spotify`
5. Update `NEXTAUTH_URL` in Vercel to your production URL
6. Deploy!

### Environment Variables for Production

Make sure to set all environment variables in your deployment platform:
- `GROQ_API_KEY`
- `SPOTIFY_CLIENT_ID`
- `SPOTIFY_CLIENT_SECRET`
- `SPOTIFY_REDIRECT_URI` (production URL)
- `NEXTAUTH_URL` (production URL)
- `NEXTAUTH_SECRET`

## Features in Detail

### Voice Recording
- Uses browser MediaRecorder API
- Real-time audio visualization
- Automatic transcription via Groq Whisper
- 60-second maximum recording time

### Mood Analysis
- Uses Groq's Llama 3.3 70B model
- Extracts primary emotion, energy level, and vibe
- Generates creative playlist name
- Selects 20 diverse songs matching the mood

### Spotify Integration
- OAuth 2.0 authentication
- Searches for songs by title and artist
- Creates private playlists
- Handles missing songs gracefully

## Error Handling

The app handles various error scenarios:
- Missing or invalid API keys
- Spotify authentication failures
- Song search failures (continues with found songs)
- Rate limiting (shows user-friendly message)
- Network errors (retries automatically)

## Performance

- Lazy loading for album art images
- Optimized animations with Framer Motion
- Server-side API routes for security
- Efficient Spotify API batching

## Security

- API keys never exposed to client
- Server-side validation of all inputs
- HTTPS required in production
- CSRF protection via NextAuth

## Troubleshooting

### "Failed to access microphone"
- Check browser permissions
- Ensure HTTPS in production (required for microphone access)

### "Failed to create playlist"
- Verify Spotify authentication
- Check Spotify API rate limits
- Ensure redirect URI matches exactly

### "Failed to analyze mood"
- Verify Groq API key is correct
- Check API quota/limits
- Ensure internet connection

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a pull request.

## Support

For issues or questions, please open an issue on GitHub.
