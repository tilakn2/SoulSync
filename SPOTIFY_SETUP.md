# Spotify Setup Guide

**IMPORTANT**: Spotify no longer accepts `localhost` redirect URIs. You must use `127.0.0.1` instead.

## Step 1: Create a Spotify App

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click **"Create app"**
4. Fill in the form:
   - **App name**: SoulSync (or any name you prefer)
   - **App description**: Mood-based playlist generator
   - **Website**: `http://127.0.0.1:3000` (for development)
   - **Redirect URI**: `http://127.0.0.1:3000/api/auth/callback/spotify`
   - **What API/SDKs are you planning to use?**: Web API
5. Check the agreement box
6. Click **"Save"**

## Step 2: Get Your Credentials

1. After creating the app, you'll see your app dashboard
2. Click **"Settings"** (gear icon) or find the **"Edit Settings"** button
3. You'll see:
   - **Client ID** - Copy this
   - **Client Secret** - Click "View client secret" and copy it

## Step 3: Add Redirect URI

1. In the app settings, scroll to **"Redirect URIs"**
2. Click **"Add redirect URI"**
3. Enter: `http://127.0.0.1:3000/api/auth/callback/spotify`
4. Click **"Add"**
5. Click **"Save"** at the bottom

**Important Notes:**
- **Use `127.0.0.1` instead of `localhost`** - Spotify no longer accepts `localhost` redirect URIs
- Use `http://` (not `https://`) for local development
- The port number (3000) must match your Next.js dev server port
- For production, you'll need to use `https://` with your production domain

## Step 4: Update .env.local

1. Open `.env.local` in your project root
2. Replace `your_client_id_here` with your **Client ID**
3. Replace `your_client_secret_here` with your **Client Secret**
4. Save the file

## Troubleshooting

### "Redirect URI mismatch" error
- Make sure the redirect URI in `.env.local` exactly matches the one in Spotify dashboard
- It should be: `http://127.0.0.1:3000/api/auth/callback/spotify`
- No trailing slashes, exact match required
- **Do NOT use `localhost` - Spotify doesn't accept it anymore**

### "Not secure" warning in Spotify dashboard
- This is **normal** for `127.0.0.1` URLs in development
- Spotify allows `http://127.0.0.1` for local development
- Just click through the warning and save

### Can't find Client Secret
- Click the "View client secret" button in your app settings
- It will be shown once - copy it immediately
- If you lose it, you can reset it in the app settings

## For Production Deployment

When deploying to Vercel or another platform:

1. Add your production redirect URI in Spotify dashboard:
   - `https://your-domain.vercel.app/api/auth/callback/spotify`
2. Update `NEXTAUTH_URL` in your production environment variables:
   - `https://your-domain.vercel.app`
3. Update `SPOTIFY_REDIRECT_URI` in production:
   - `https://your-domain.vercel.app/api/auth/callback/spotify`

