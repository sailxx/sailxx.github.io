import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ChevronDown, SquareTerminal } from 'lucide-react';
import { ProjectList } from '@/components/project-list';
import { GitHubCalendar } from '@/components/github-calendar';
import { ScrollReveals } from '@/components/reveal';
import { MatrixScene } from '@/components/matrix-scene';
import { MusicPlayer } from '@/components/music-player';
import { PageTransition } from '@/components/page-transition';
import { Terminal } from '@/components/terminal';
import { TerminalClock } from '@/components/terminal-clock';
import { projects, setup, site } from '@/content/site';
import { publishedTracks } from '@/lib/music-library';

export default async function Home() {
  const playlist = await publishedTracks();
  return <PageTransition>
    <main id="main" tabIndex={-1}>
      <section id="intro" className="hero" aria-labelledby="hero-title">
        <MatrixScene />
        <div className="hero-content wrap">
          <div className="terminal-window" data-ui>
            <div className="terminal-titlebar">
              <span><SquareTerminal size={16} aria-hidden="true" /> Console</span>
              <TerminalClock />
            </div>
            <div className="hero-identity">
              <Image className="hero-portrait" src="/vlad.webp" alt={`Portrait of ${site.name}`} width={440} height={440} unoptimized loading="eager" />
              <div className="hero-copy">
                <h1 className="hero-title" id="hero-title">Hi, I’m {site.name}<span aria-hidden="true">.</span></h1>
                <p>I build apps for Android, Windows, Linux, and the web.</p>
                <div className="hero-links">
                  <a href="#work">Projects <ArrowDown size={14} aria-hidden="true" /></a>
                  <a href="#about">About <ArrowDown size={14} aria-hidden="true" /></a>
                  <a href="#music">Music <ArrowDown size={14} aria-hidden="true" /></a>
                </div>
              </div>
            </div>
            <Terminal />
          </div>
        </div>
      </section>

      <section id="work" className="work" aria-labelledby="work-title">
        <div className="wrap">
          <h2 className="display work-head" id="work-title" data-reveal><span className="section-marker">Selected work</span></h2>
          <ProjectList reveal items={projects.filter(project => project.featured).map(({ slug, title, summary, cover, tags }) => ({ slug, title, summary, cover, tags }))} />
          <Link className="action archive-action" href="/projects" data-reveal>
            All projects <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="github" className="work github-section" aria-labelledby="github-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 className="display" id="github-title" data-reveal><span className="section-marker">GitHub activity</span></h2>
            <a className="text-link" href={`https://github.com/${site.handle}`} data-reveal>@{site.handle} <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <GitHubCalendar />
        </div>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <div className="wrap">
          <h2 className="display about-title" id="about-title" data-reveal><span className="section-marker">About &amp; My Setup</span></h2>
          <div className="about-content">
            <p className="bio" data-reveal>{site.bio}</p>
            <p className="bio" data-reveal>One of those apps is Okto, a daily planner with a calendar, tasks, and a focus timer. I’m also interested in interface design, games, and building PCs.</p>
          </div>
          <div className="setup-list" id="setup" role="group" aria-label="My setup">
            {setup.map(({ label, values }, index) => (
              <details className="setup-card" key={label} open data-reveal={index}>
                <summary>{label}<ChevronDown size={15} aria-hidden="true" /></summary>
                <ul>{values.map(value => <li key={value}>{value}</li>)}</ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="music" className="music-section" aria-labelledby="music-title">
        <div className="wrap">
          <MusicPlayer published={playlist} />
        </div>
      </section>

      <ScrollReveals />
    </main>
  </PageTransition>;
}
