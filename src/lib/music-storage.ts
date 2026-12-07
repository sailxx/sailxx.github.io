import type { TrackDetails } from './music-library';

export type LocalTrack = TrackDetails & { file: File };

const database = 'sailxx-pocket-radio';
const storeName = 'tracks';

function openLibrary(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open(database, 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore(storeName, { keyPath: 'id' });
    opening.onsuccess = () => resolve(opening.result);
    opening.onerror = () => reject(opening.error);
  });
}

export async function readLocalTracks(): Promise<LocalTrack[]> {
  const library = await openLibrary();
  try {
    return await new Promise((resolve, reject) => {
      const request = library.transaction(storeName).objectStore(storeName).getAll();
      request.onsuccess = () => resolve(request.result as LocalTrack[]);
      request.onerror = () => reject(request.error);
    });
  } finally {
    library.close();
  }
}

async function updateLibrary(change: (store: IDBObjectStore) => void): Promise<void> {
  const library = await openLibrary();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = library.transaction(storeName, 'readwrite');
      transaction.oncomplete = () => resolve();
      transaction.onabort = () => reject(transaction.error);
      change(transaction.objectStore(storeName));
    });
  } finally {
    library.close();
  }
}

export function saveLocalTracks(tracks: LocalTrack[]) {
  return updateLibrary(store => { for (const track of tracks) store.put(track); });
}

export function deleteLocalTrack(id: string) {
  return updateLibrary(store => { store.delete(id); });
}
