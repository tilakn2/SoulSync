import SpotifyWebApi from 'spotify-web-api-node'

export function createSpotifyClient(accessToken: string) {
  if (!accessToken) {
    throw new Error('Access token is required to create Spotify client')
  }
  
  const client = new SpotifyWebApi({
    accessToken,
  })
  
  return client
}

