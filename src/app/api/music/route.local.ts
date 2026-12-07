import { createReadStream } from 'node:fs';
import { readFile, realpath, stat } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { Readable } from 'node:stream';
import type { TrackDetails } from '@/lib/music-library';

type CatalogTrack = TrackDetails & { file: string };
type Catalog = { folder: string; tracks: CatalogTrack[] };

const localHost = /^(127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i;
const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Content-Type-Options': 'nosniff',
};
const formats: Record<string, string> = { '.flac': 'audio/flac', '.mp3': 'audio/mpeg' };

function byteRange(header: string, length: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, length - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1;
  return start <= end ? { start, end } : null;
}

export async function GET(request: Request) {
  const catalogPath = process.env.POCKET_RADIO_CATALOG;
  const id = new URL(request.url).searchParams.get('track');
  if (!catalogPath && id === null) return Response.json([], { headers: privateHeaders });

  const host = request.headers.get('host') ?? '';
  const forwardedHost = request.headers.get('x-forwarded-host') ?? host;
  const fetchSite = request.headers.get('sec-fetch-site');
  if (!catalogPath || !localHost.test(host) || !localHost.test(forwardedHost) ||
      (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none')) {
    return new Response(null, { status: 404, headers: privateHeaders });
  }

  const catalog = JSON.parse(await readFile(catalogPath, 'utf8')) as Catalog;
  if (id === null) {
    return Response.json(catalog.tracks.map(({ id, title, artist, album, genre, year, seconds }) => ({
      id, title, artist, album, genre, year, seconds, src: `/api/music?track=${encodeURIComponent(id)}`,
    })), { headers: privateHeaders });
  }

  const track = catalog.tracks.find(item => item.id === id);
  const contentType = track && formats[extname(track.file).toLowerCase()];
  if (!track || !contentType) return new Response(null, { status: 404, headers: privateHeaders });

  const folder = await realpath(catalog.folder).catch(() => null);
  const file = folder && await realpath(resolve(folder, track.file)).catch(() => null);
  const inside = folder && file && relative(folder, file);
  if (!inside || !file || inside === '..' || inside.startsWith(`..${sep}`) || isAbsolute(inside)) {
    return new Response(null, { status: 404, headers: privateHeaders });
  }
  const info = await stat(file).catch(() => null);
  if (!info?.isFile() || !info.size) return new Response(null, { status: 404, headers: privateHeaders });

  const header = request.headers.get('range');
  const range = header && byteRange(header, info.size);
  const headers = new Headers({ ...privateHeaders, 'Content-Type': contentType, 'Accept-Ranges': 'bytes' });
  if (header && !range) {
    headers.set('Content-Range', `bytes */${info.size}`);
    return new Response(null, { status: 416, headers });
  }
  if (range) headers.set('Content-Range', `bytes ${range.start}-${range.end}/${info.size}`);
  headers.set('Content-Length', String(range ? range.end - range.start + 1 : info.size));
  const body = request.method === 'HEAD' ? null : Readable.toWeb(createReadStream(file, range || undefined), {
    strategy: { highWaterMark: 65_536, size: (chunk: Uint8Array) => chunk.byteLength },
  }) as ReadableStream<Uint8Array>;
  return new Response(body, { status: range ? 206 : 200, headers });
}

export const HEAD = GET;
