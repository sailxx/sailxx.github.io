import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

export type TrackDetails = {
  id: string;
  title: string;
  artist?: string;
  album?: string;
  genre?: string;
  year?: number;
  seconds?: number;
};

export type StreamTrack = TrackDetails & { src: string };

export async function publishedTracks(): Promise<StreamTrack[]> {
  try {
    const files = await readdir(join(process.cwd(), 'public', 'music'), { withFileTypes: true });
    return files
      .filter(file => file.isFile() && !file.name.startsWith('.') && /\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(file.name))
      .map(({ name }) => ({ id: `/music/${encodeURIComponent(name)}`, src: `/music/${encodeURIComponent(name)}`, title: name.replace(/\.[^.]+$/, '') }))
      .sort((left, right) => left.title.localeCompare(right.title, 'en', { numeric: true }));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}
