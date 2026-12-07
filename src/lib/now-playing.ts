type Track = { title: string; artist: string; cover?: string; url?: string };
type Music = { state: 'disconnected' | 'unavailable' | 'idle' } | { state: 'playing'; track: Track };

function https(value: unknown) {
  if (typeof value !== 'string') return;
  try { const url = new URL(value); if (url.protocol === 'https:') return url.href; } catch { /* Not a public HTTPS URL. */ }
}

// Server-side adapter: the endpoint is set by the owner, never by a visitor.
export async function getNowPlaying(): Promise<Music> {
  if (!process.env.MUSIC_ENDPOINT) return { state: 'disconnected' };
  const endpoint = https(process.env.MUSIC_ENDPOINT);
  if (!endpoint) return { state: 'unavailable' };
  try {
    const token = process.env.MUSIC_TOKEN;
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      next: { revalidate: 60 }, signal: AbortSignal.timeout(3000), redirect: 'error',
    });
    if (!response.ok) return { state: 'unavailable' };
    const body = await response.json();
    if (body?.playing === false) return { state: 'idle' };
    const { title, artist, cover, url } = body?.track ?? {};
    if (body?.playing !== true || typeof title !== 'string' || !title.trim() || typeof artist !== 'string' || !artist.trim()) return { state: 'unavailable' };
    return { state: 'playing', track: { title: title.trim().slice(0, 160), artist: artist.trim().slice(0, 120), cover: https(cover), url: https(url) } };
  } catch { return { state: 'unavailable' }; }
}
