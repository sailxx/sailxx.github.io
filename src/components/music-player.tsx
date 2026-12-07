'use client';

import { Minus, Pause, Play, Plus, Search, SkipBack, SkipForward, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties } from 'react';
import { PocketDevice } from '@/components/pocket-device';
import type { StreamTrack, TrackDetails } from '@/lib/music-library';
import { deleteLocalTrack, readLocalTracks, saveLocalTracks, type LocalTrack } from '@/lib/music-storage';

const audioExtensions = /\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i;
const initialVolume = 50;
const views = [
  { id: 'tracks', label: 'All tracks' },
  { id: 'artist', label: 'Artists' },
  { id: 'genre', label: 'Genres' },
  { id: 'decade', label: 'Decades' },
] as const;
type View = typeof views[number]['id'];

function groupLabel(item: TrackDetails, view: View) {
  switch (view) {
    case 'artist': return item.artist ?? 'Unknown artist';
    case 'genre': return item.genre ?? 'Unknown genre';
    case 'decade': return item.year ? `${Math.floor(item.year / 10) * 10}s` : 'Unknown year';
    case 'tracks': return '';
  }
}

function clock(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

export function MusicPlayer({ published }: { published: StreamTrack[] }) {
  const audio = useRef<HTMLAudioElement>(null);
  const nativeVolume = useRef(true);
  const output = useRef<{ context: AudioContext; gain: GainNode }>(null);
  const lastAudibleVolume = useRef(initialVolume);
  const picker = useRef<HTMLInputElement>(null);
  const upload = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const objectUrl = useRef<{ id: string; url: string }>(null);
  const unsaved = useRef(new Set<string>());
  const request = useRef(0);
  const [local, setLocal] = useState<LocalTrack[]>([]);
  const [catalog, setCatalog] = useState<StreamTrack[]>([]);
  const [catalogError, setCatalogError] = useState(false);
  const [view, setView] = useState<View>('tracks');
  const [group, setGroup] = useState('');
  const [query, setQuery] = useState('');
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(initialVolume);
  const [muted, setMuted] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const tracks = useMemo(() => [...published, ...catalog, ...local], [published, catalog, local]);
  const { groups, sections, queue } = useMemo(() => {
    const groups = new Map<string, number>();
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = new Map<string, typeof tracks>();
    for (const item of tracks) {
      const label = groupLabel(item, view);
      if (label) groups.set(label, (groups.get(label) ?? 0) + 1);
      if (group && label !== group) continue;
      const terms = [item.title, item.artist, item.album, item.genre, item.year, groupLabel(item, 'decade')].join(' ').toLowerCase();
      if (!words.every(word => terms.includes(word))) continue;
      const section = group ? '' : label;
      const items = matches.get(section);
      if (items) items.push(item);
      else matches.set(section, [item]);
    }
    const byLabel = ([left]: [string, unknown], [right]: [string, unknown]) => left.localeCompare(right, 'en', { numeric: true });
    const sections = [...matches].sort(byLabel);
    return { groups: [...groups].sort(byLabel), sections, queue: sections.flatMap(([, items]) => items) };
  }, [tracks, view, group, query]);
  const track = tracks.find(item => item.id === selected) ?? queue[0];
  const index = queue.findIndex(item => item.id === track?.id);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_GITHUB_PAGES === 'true') return;
    const controller = new AbortController();
    void fetch('/api/music', { signal: controller.signal }).then(async response => {
      if (response.status === 404) return;
      if (!response.ok) throw new Error('Music catalog unavailable');
      const items = await response.json() as StreamTrack[];
      if (!controller.signal.aborted) setCatalog(items);
    }).catch(() => { if (!controller.signal.aborted) setCatalogError(true); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const player = audio.current;
    if (player) {
      player.volume = initialVolume / 100;
      nativeVolume.current = player.volume === initialVolume / 100;
    }
    let active = true;
    void readLocalTracks().then(
      stored => { if (active) setLocal(stored); },
      () => { if (active) setStatus('Saved tracks are unavailable in this browser.'); },
    ).then(() => { if (active) setReady(true); });
    return () => {
      active = false;
      player?.pause();
      if (output.current) void output.current.context.close().catch(() => undefined);
      output.current = null;
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current.url);
      objectUrl.current = null;
    };
  }, []);

  function applyVolume(level: number, silent: boolean) {
    const player = audio.current;
    if (!player) return;
    const value = level / 100;
    if (output.current) {
      const { context, gain } = output.current;
      gain.gain.setTargetAtTime(silent ? 0 : value, context.currentTime, 0.015);
    } else {
      player.volume = value;
    }
    player.muted = silent;
  }

  function changeVolume(level: number) {
    const bounded = Math.max(0, Math.min(100, level));
    if (bounded > 0) lastAudibleVolume.current = bounded;
    setVolume(bounded);
    setMuted(false);
    applyVolume(bounded, false);
  }

  function toggleMute() {
    if (!muted && volume === 0) {
      changeVolume(lastAudibleVolume.current);
      return;
    }
    setMuted(!muted);
    applyVolume(volume, !muted);
  }

  async function importFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = '';
    if (!files.length) return;
    const stamp = Date.now();
    const additions = files.filter(file => file.size > 0 && (file.type.startsWith('audio/') || audioExtensions.test(file.name))).map((file, order) => ({
      id: `${stamp}-${String(order).padStart(6, '0')}-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      title: file.name.replace(/\.[^.]+$/, '') || file.name,
      file,
    }));
    if (!additions.length) {
      setStatus('Choose an audio file such as MP3, M4A, or WAV.');
      return;
    }
    setLocal(previous => [...previous, ...additions]);
    setBusy(true);
    const skipped = files.length - additions.length;
    try {
      await saveLocalTracks(additions);
      setStatus(`${additions.length} ${additions.length === 1 ? 'track' : 'tracks'} added.${skipped ? ` ${skipped} unsupported or empty ${skipped === 1 ? 'file skipped.' : 'files skipped.'}` : ''}`);
    } catch {
      for (const track of additions) unsaved.current.add(track.id);
      setStatus('Tracks added for this session. This browser could not save the files.');
    } finally {
      setBusy(false);
    }
  }

  function playTrack(next: StreamTrack | LocalTrack) {
    const player = audio.current;
    if (!player) return;
    if (!nativeVolume.current && !output.current && typeof AudioContext === 'function') {
      let context: AudioContext | undefined;
      try {
        context = new AudioContext();
        const gain = context.createGain();
        gain.gain.value = muted ? 0 : volume / 100;
        context.createMediaElementSource(player).connect(gain).connect(context.destination);
        output.current = { context, gain };
      } catch {
        if (context) void context.close().catch(() => undefined);
      }
    }
    if (output.current && output.current.context.state !== 'running') {
      void output.current.context.resume().catch(() => undefined);
    }
    applyVolume(volume, muted);
    const attempt = ++request.current;
    const previousUrl = objectUrl.current;
    let src: string;
    if ('file' in next) {
      objectUrl.current = previousUrl?.id === next.id ? previousUrl : { id: next.id, url: URL.createObjectURL(next.file) };
      src = objectUrl.current.url;
    } else {
      objectUrl.current = null;
      src = next.src;
    }

    setError('');
    setSelected(next.id);
    if (player.getAttribute('src') !== src || player.error) {
      setDuration(0);
      setPosition(0);
      player.src = src;
    }
    if (previousUrl && previousUrl !== objectUrl.current) URL.revokeObjectURL(previousUrl.url);

    void player.play().catch(() => {
      if (request.current === attempt) setError('Could not play this track. Try an MP3 or a different audio file.');
    });
  }

  function step(direction: number) {
    if (!track) return;
    if (direction === -1 && audio.current && audio.current.currentTime > 3) {
      audio.current.currentTime = 0;
      return;
    }
    if (!queue.length) return;
    const next = index < 0 ? (direction === 1 ? 0 : queue.length - 1) : (index + direction + queue.length) % queue.length;
    playTrack(queue[next]);
  }

  function toggle() {
    if (audio.current?.paused === false) {
      request.current++;
      audio.current.pause();
    } else if (track) playTrack(track);
  }

  async function removeTrack(id: string) {
    setBusy(true);
    try {
      if (!unsaved.current.delete(id)) await deleteLocalTrack(id);
    } catch {
      setStatus('Could not remove the saved track. Try again.');
      setBusy(false);
      return;
    }
    if (objectUrl.current?.id === id && audio.current) {
      request.current++;
      audio.current.pause();
      audio.current.removeAttribute('src');
      audio.current.load();
      URL.revokeObjectURL(objectUrl.current.url);
      objectUrl.current = null;
      setSelected(undefined);
      setPlaying(false);
      setPosition(0);
      setDuration(0);
      setError('');
    }
    setLocal(previous => previous.filter(item => item.id !== id));
    setStatus('Track removed.');
    setBusy(false);
    requestAnimationFrame(() => upload.current?.focus({ preventScroll: true }));
  }

  const shownDuration = duration || track?.seconds;
  const selectedView = views.find(option => option.id === view);
  const shownVolume = muted ? 0 : volume;

  return <div className="pocket-layout">
    <div className="section-heading">
      <h2 className="display" id="music-title" data-reveal><span className="section-marker">Music</span></h2>
      <button ref={upload} className="action pocket-upload" type="button" disabled={!ready || busy} onClick={() => picker.current?.click()}><Plus size={18} aria-hidden="true" /> Add tracks</button>
      <input ref={picker} type="file" multiple accept="audio/*,.mp3,.m4a,.aac,.ogg,.opus,.wav,.flac" hidden onChange={importFiles} />
    </div>
    <audio ref={audio} preload="none" hidden
      onLoadedMetadata={({ currentTarget }) => setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)}
      onTimeUpdate={({ currentTarget }) => setPosition(currentTarget.currentTime)}
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onEnded={() => { setPlaying(false); if (queue.length > 1 || (queue.length && index < 0)) step(1); }}
      onError={({ currentTarget }) => {
        if (!currentTarget.getAttribute('src')) return;
        setPlaying(false);
        setError('Could not load this track. Try an MP3 or a different audio file.');
      }}
    />
    <div className="pocket-device" data-reveal="image" data-ui>
      <PocketDevice>
        <div className="pocket-screen">
          <div className="pocket-readout">
            <span>{index >= 0 ? `Track ${index + 1} / ${queue.length}` : track ? (playing ? 'Now playing' : 'Paused') : 'No track loaded'}</span>
            {track && (playing ? <Play size={14} fill="currentColor" aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />)}
          </div>
          <p className="pocket-track-title" aria-live="polite" title={track?.title}>{track?.title ?? 'Standby'}</p>
          <p className="pocket-track-credit" title={track?.artist}>{[track?.artist, track?.year].filter(Boolean).join(' · ')}</p>
          <input type="range" className="pocket-seek" aria-label="Seek" aria-valuetext={clock(position)} min={0} max={duration || 1} step={0.1} value={Math.min(position, duration)} disabled={!duration} style={{ '--seek': `${duration ? Math.min(100, position / duration * 100) : 0}%` } as CSSProperties} onChange={event => {
            const player = audio.current;
            if (!player) return;
            player.currentTime = Number(event.currentTarget.value);
            setPosition(player.currentTime);
          }} />
          <div className="pocket-times" aria-hidden="true"><span>{clock(position)}</span><span>{shownDuration ? clock(shownDuration) : '–:––'}</span></div>
        </div>
        <div className="pocket-wheel">
          <button type="button" className="pocket-louder" aria-label="Volume up" disabled={shownVolume === 100} onClick={() => changeVolume(shownVolume + 5)}><Plus size={16} aria-hidden="true" /></button>
          <button type="button" className="pocket-previous" aria-label="Previous track" disabled={!track} onClick={() => step(-1)}><SkipBack size={17} aria-hidden="true" /></button>
          <button type="button" className="pocket-play" aria-label={playing ? 'Pause' : 'Play'} disabled={!track} onClick={toggle}>
            {playing ? <Pause size={20} fill="currentColor" aria-hidden="true" /> : <Play size={20} fill="currentColor" aria-hidden="true" />}
          </button>
          <button type="button" className="pocket-next" aria-label="Next track" disabled={!queue.length || (index >= 0 && queue.length === 1)} onClick={() => step(1)}><SkipForward size={17} aria-hidden="true" /></button>
          <button type="button" className="pocket-quieter" aria-label="Volume down" disabled={shownVolume === 0} onClick={() => changeVolume(volume - 5)}><Minus size={16} aria-hidden="true" /></button>
        </div>
      </PocketDevice>
      <div className="pocket-volume-panel">
        <button type="button" className="pocket-mute" aria-label={muted || volume === 0 ? 'Unmute' : 'Mute'} onClick={toggleMute}>
          {muted || volume === 0 ? <VolumeX size={19} aria-hidden="true" /> : <Volume2 size={19} aria-hidden="true" />}
        </button>
        <input type="range" className="pocket-volume" aria-label="Volume" min={0} max={100} step={1} value={shownVolume} aria-valuetext={muted ? 'Muted' : `${shownVolume}%`} style={{ '--volume': `${shownVolume}%` } as CSSProperties} onChange={event => changeVolume(Number(event.currentTarget.value))} />
        <span className="pocket-volume-value" aria-hidden="true">{shownVolume}%</span>
      </div>
      {error && <p className="pocket-error" role="status">{error}</p>}
    </div>
    <div className="pocket-library" data-reveal="1">
      <div className="pocket-library-heading">
        <h3>Music library</h3>
        {!!tracks.length && <span className="pocket-count" aria-live="polite">{queue.length === tracks.length ? queue.length : `${queue.length} / ${tracks.length}`} {tracks.length === 1 ? 'track' : 'tracks'}</span>}
      </div>
      {tracks.length ? <>
        <div className="pocket-views" role="group" aria-label="Browse music">
          {views.map(option => <button key={option.id} type="button" aria-pressed={option.id === view} onClick={() => {
            setView(option.id);
            setGroup('');
            if (list.current) list.current.scrollTop = 0;
          }}>{option.label}</button>)}
        </div>
        <div className="pocket-filters">
          <label className="pocket-search">
            <Search size={16} aria-hidden="true" />
            <input type="search" aria-label="Search tracks" placeholder="Search tracks" value={query} onChange={event => {
              setQuery(event.currentTarget.value);
              if (list.current) list.current.scrollTop = 0;
            }} />
          </label>
          {view !== 'tracks' && <select aria-label={`Filter by ${view}`} value={group} onChange={event => {
            setGroup(event.currentTarget.value);
            if (list.current) list.current.scrollTop = 0;
          }}>
            <option value="">All {selectedView?.label.toLowerCase()}</option>
            {groups.map(([label, count]) => <option key={label} value={label}>{label} ({count})</option>)}
          </select>}
        </div>
        {queue.length ? <div ref={list} className="pocket-list" role="region" aria-label="Track list" tabIndex={0}>
          {sections.map(([label, items]) => <div key={label} className="pocket-group">
            {label && <h4>{label}</h4>}
            <ol className="pocket-queue">
              {items.map(item => {
                const current = item.id === track?.id;
                const active = current && playing;
                const credit = [item.artist, item.album, item.year].filter(Boolean).join(' · ');
                return <li key={item.id}>
                  <button type="button" className="pocket-song" aria-current={current ? 'true' : undefined} aria-label={`${active ? 'Pause' : 'Play'} ${item.title}${item.artist ? ` by ${item.artist}` : ''}`} onClick={() => current ? toggle() : playTrack(item)}>
                    {active ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                    <span className="pocket-song-text">
                      <span>{item.title}</span>
                      {credit && <small>{credit}</small>}
                    </span>
                    {item.seconds !== undefined && <span className="pocket-song-time" aria-hidden="true">{clock(item.seconds)}</span>}
                  </button>
                  {'file' in item && <button type="button" className="pocket-remove" aria-label={`Remove ${item.title}`} disabled={busy} onClick={() => void removeTrack(item.id)}><X size={17} aria-hidden="true" /></button>}
                </li>;
              })}
            </ol>
          </div>)}
        </div> : <p className="pocket-local-note">No tracks match these filters.</p>}
      </> : <p className="pocket-local-note">Add audio files from your device. They stay in this browser.</p>}
      {catalogError && <p className="pocket-status" role="status">The computer’s music library is unavailable.</p>}
      {status && <p className="pocket-status" role="status">{status}</p>}
    </div>
  </div>;
}
