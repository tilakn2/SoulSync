# Debugging Guide

## Common Issues and Solutions

### 1. "Failed to create playlist" Error

**Check the browser console and terminal for detailed error messages.**

#### Possible Causes:

**A. Authentication Issues:**
- **Symptom**: Error says "Not authenticated" or "Spotify access token missing"
- **Solution**: 
  1. Make sure you've signed in with Spotify (you should see a Spotify login screen)
  2. Check that your Spotify app has the correct redirect URI: `http://127.0.0.1:3000/api/auth/callback/spotify`
  3. Try signing out and signing in again

**B. Spotify API Permissions:**
- **Symptom**: Error says "Permission denied" or status 403
- **Solution**:
  1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
  2. Select your app
  3. Check that your app has these scopes enabled:
     - `user-read-email`
     - `playlist-modify-public`
     - `playlist-modify-private`
  4. The scopes are set in the NextAuth configuration

**C. Token Expired:**
- **Symptom**: Error says "Spotify authentication expired"
- **Solution**: Sign out and sign in again with Spotify

**D. API Rate Limits:**
- **Symptom**: Error says "Too many requests"
- **Solution**: Wait a minute and try again

**E. Missing Songs:**
- **Symptom**: Playlist created but with fewer than 20 songs
- **Solution**: This is normal - some songs might not be found on Spotify. The app will create a playlist with the songs it finds.

### 2. How to Debug

1. **Check Browser Console:**
   - Open Developer Tools (F12 or Cmd+Option+I)
   - Go to Console tab
   - Look for error messages when you click "Curate My Playlist"

2. **Check Terminal/Server Logs:**
   - Look at the terminal where you ran `npm run dev`
   - You'll see detailed error logs there

3. **Check Network Tab:**
   - Open Developer Tools
   - Go to Network tab
   - Try creating a playlist
   - Look for failed requests (they'll be red)
   - Click on them to see the error response

### 3. Testing Authentication

To verify authentication is working:

1. Open browser console
2. Type: `fetch('/api/auth/session').then(r => r.json()).then(console.log)`
3. You should see your session with an `accessToken`

If you don't see an `accessToken`, you need to sign in with Spotify first.

### 4. Testing Spotify API Directly

If authentication works but playlist creation fails, test the Spotify API:

1. Make sure you're signed in
2. Check the terminal logs for specific Spotify API errors
3. Common errors:
   - `401 Unauthorized`: Token expired or invalid
   - `403 Forbidden`: Missing permissions
   - `429 Too Many Requests`: Rate limit exceeded

### 5. Quick Fixes

**If nothing works:**
1. Clear browser cache and cookies
2. Restart the dev server (`Ctrl+C` then `npm run dev`)
3. Sign out and sign in again with Spotify
4. Check that `.env.local` has correct Spotify credentials
5. Verify redirect URI matches exactly in Spotify dashboard

