# Vlad / sailxx

A Next.js and TypeScript portfolio with an interactive terminal, selected work, a GitHub activity calendar, a setup section, and contact links. The project index is at /projects.

## Run locally

    npm ci
    npm run dev

Use npm run lint and npm run build to check the production build. Start it with npm start.

## Content

Profile details, contact links, and project entries live in src/content/site.ts. featured controls which projects appear on the home page. Project artwork comes from the respective repositories.

Global colors and layout live in src/app/globals.css. The console sits over falling code. The scene respects reduced motion. Use `matrix pause` or `matrix play` in the terminal to control it.

The interactive terminal runs in the browser. Type `help` for commands, `ls projects` to browse the portfolio, or `echo "hello" > ~/sandbox/hello.txt` to create a local file. Use the arrow keys for history and Tab for completion.

The activity calendar reads the public GitHub contribution graph for the profile in `src/content/site.ts`. The Next.js server caches it for 15 minutes. While GitHub is unreachable, the calendar shows the latest graph it loaded or the dated snapshot in `src/content`.

Pocket Radio is in the Music section. **Add tracks** adds audio from your device to this browser's library. To publish tracks for every visitor, place MP3, M4A, AAC, OGG, Opus, WAV, or FLAC files in `public/music` and rebuild. The site uses each filename as the track title and lists the tracks alphabetically with natural number ordering.

On the local preview, `POCKET_RADIO_CATALOG` in `.env.local` points to a private JSON catalog. It contains an absolute `folder` and a `tracks` array with an `id`, a relative `file` path to an MP3 or FLAC, a `title`, and optional `artist`, `album`, `genre`, `year`, and `seconds`. Run the preview bound to `127.0.0.1` to stream from that catalog. The catalog and audio stay outside the project. Tracks with release years appear under the corresponding decade.

Set SITE_URL to the public HTTPS address when deploying. The local site is excluded from search indexing.

## GitHub Pages

The Pages workflow publishes a static export on pushes to `main` and refreshes the contribution calendar daily. It uses the checked-in snapshot if GitHub's contribution graph is temporarily unavailable.

Set `NEXT_PUBLIC_GITHUB_PAGES=true` when running a static build locally. The export goes to `out/`. The public player supports browser uploads and tracks explicitly placed in `public/music`. The catalog configured through `POCKET_RADIO_CATALOG` is local to the Next.js server.
