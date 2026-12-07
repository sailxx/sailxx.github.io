import { unstable_cache } from 'next/cache';
import { site } from '@/content/site';
import { fetchContributionCalendar } from '@/lib/github-activity';

const refreshSeconds = 15 * 60;
const getCalendar = unstable_cache(fetchContributionCalendar, ['github-contribution-calendar'], { revalidate: refreshSeconds });

export async function GET() {
  try {
    const data = await getCalendar(site.handle);
    return Response.json(data, { headers: { 'Cache-Control': `public, max-age=120, s-maxage=${refreshSeconds}, stale-while-revalidate=3600` } });
  } catch {
    return Response.json({ error: 'GitHub activity is temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
