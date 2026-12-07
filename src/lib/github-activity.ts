import { execFile } from 'node:child_process';
import { join } from 'node:path';
import { promisify } from 'node:util';
const runFile = promisify(execFile);

async function loadCalendarHtml(url: string) {
  try {
    const response = await fetch(url, {
      headers: { Accept: 'text/html', 'Accept-Language': 'en' },
      signal: AbortSignal.timeout(process.platform === 'win32' ? 3500 : 9000),
    });
    if (!response.ok) throw new Error('GitHub did not return contributions');
    return await response.text();
  } catch (error) {
    if (process.platform !== 'win32') throw error;
    // On Windows, use the system HTTP client if Node cannot reach GitHub.
    const curl = join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'curl.exe');
    const { stdout } = await runFile(curl, [
      '--disable', '--fail', '--silent', '--show-error', '--connect-timeout', '4', '--max-time', '7',
      '--header', 'Accept-Language: en', url,
    ], { windowsHide: true, timeout: 8000, maxBuffer: 1_000_000 });
    return stdout;
  }
}

export async function fetchContributionCalendar(handle: string) {
  const html = await loadCalendarHtml(`https://github.com/users/${encodeURIComponent(handle)}/contributions`);
  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-component-[\d-]+)"[^>]*>\s*([\d,]+|No) contributions? on /g)) {
    counts.set(id, count === 'No' ? 0 : Number(count.replaceAll(',', '')));
  }

  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bContributionCalendar-day\b[^>]*>/g)) {
    const date = cell.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
    const id = cell.match(/\bid="(contribution-day-component-[\d-]+)"/)?.[1];
    const count = id ? counts.get(id) : undefined;
    if (date && level !== undefined && count !== undefined) days.push({ date, level: Number(level), count });
  }

  days.sort((left, right) => left.date.localeCompare(right.date));
  const start = Date.parse(days[0]?.date);
  if (days.length < 365 || days.length > 367 || !Number.isFinite(start) || days.some((day, index) => Date.parse(day.date) !== start + index * 86_400_000)) {
    throw new Error('Incomplete contribution calendar');
  }
  const total = days.reduce((sum, day) => sum + day.count, 0);
  return { days, total };
}
