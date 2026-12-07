import { writeFile } from 'node:fs/promises';
import { site } from '../src/content/site.ts';
import { fetchContributionCalendar } from '../src/lib/github-activity.ts';

let calendar;
try {
  calendar = await fetchContributionCalendar(site.handle);
} catch (error) {
  console.warn('Using the checked-in GitHub activity snapshot.', error.message);
}

if (calendar) {
  await writeFile(new URL('../src/content/github-activity-snapshot.json', import.meta.url), JSON.stringify(calendar) + '\n');
  console.log(`Updated GitHub activity through ${calendar.days.at(-1).date}.`);
}
