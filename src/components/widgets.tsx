import Image from 'next/image';
import { Activity, Headphones, CircleDashed, ArrowUpRight } from 'lucide-react';
import { site } from '@/content/site';
import { getNowPlaying } from '@/lib/now-playing';
import { Tags } from './project';

export async function NowPlaying() {
  const music = await getNowPlaying();
  const track = music.state === 'playing' ? music.track : null;
  const label = { disconnected: 'Not connected', unavailable: 'Temporarily unavailable', idle: 'Not playing', playing: 'Playing' }[music.state];
  return <article className="widget">
    <h3><Headphones size={16} aria-hidden="true" /> Now playing</h3>
    <div className="track">
      <div className="track-cover">{track?.cover ? <Image src={track.cover} alt="" width={52} height={52} unoptimized /> : <Headphones size={23} aria-hidden="true" />}</div>
      <div className="track-info"><strong>{track?.title ?? 'Nothing in the queue'}</strong><p>{track?.artist ?? (music.state === 'disconnected' ? 'No music service linked.' : music.state === 'unavailable' ? 'Could not load playback.' : 'No track is playing right now.')}</p></div>
    </div>
    <div className="widget-foot"><span className={track ? 'playing' : ''}><i />{label}</span>{track?.url && <a href={track.url}>Open track <ArrowUpRight size={13} aria-hidden="true" /></a>}</div>
  </article>;
}

export function RecentActivity() {
  return <article className="widget">
    <h3><Activity size={16} aria-hidden="true" /> Recent activity</h3>
    {site.activity.length ? <ul className="activity-list">{site.activity.map(({title, detail}, index) => <li key={`${title}-${index}`}><strong>{title}</strong><p>{detail}</p></li>)}</ul> :
      <div className="track"><div className="track-cover"><CircleDashed size={23} aria-hidden="true" /></div><div className="track-info"><strong>No updates yet</strong><p>No recent activity has been published.</p></div></div>}
    {site.interests.length > 0 && <div className="widget-foot interests"><span>Interests</span><Tags items={site.interests} /></div>}
  </article>;
}
