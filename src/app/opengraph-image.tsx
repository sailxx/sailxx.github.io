import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name} / ${site.handle} — portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: 72, color: '#f6f6f6', background: '#000000' }}>
    <div style={{ fontSize: 30, color: '#ff3b32' }}>Portfolio</div>
    <div style={{ fontSize: 230, letterSpacing: -20 }}>{`${site.handle}.`}</div>
    <div style={{ fontSize: 32, color: '#a9a9a9' }}>{`${site.name} / Apps & tools`}</div>
  </div>, size);
}
