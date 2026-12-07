'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Eye } from 'lucide-react';
import { useId, useState } from 'react';
import type { Project } from '@/content/site';

export type ProjectListItem = Pick<Project, 'slug' | 'title' | 'summary' | 'cover' | 'tags'>;

function Preview({ project }: { project: ProjectListItem }) {
  return (
    <figure className="project-preview" key={project.slug}>
      <div className="preview-media">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(max-width: 760px) 90vw, 560px"
            unoptimized
          />
        ) : (
          <div className="preview-unavailable">
            <code>./{project.slug}</code>
            <p>Interface preview unavailable</p>
          </div>
        )}
      </div>
      <figcaption className="preview-caption">
        <span>{project.title}</span>
        {project.tags[0] && <span className="preview-platform">{project.tags[0]}</span>}
      </figcaption>
    </figure>
  );
}

export function ProjectList({ items, reveal = false }: { items: ProjectListItem[]; reveal?: boolean }) {
  const id = useId();
  const [active, setActive] = useState(items[0]?.slug);
  const [expanded, setExpanded] = useState<string>();
  const current = items.find(project => project.slug === active) ?? items[0];

  return (
    <div className="project-browser">
      <ul className="project-list">
        {items.map((project, index) => {
          const open = expanded === project.slug;
          const previewId = `${id}-${project.slug}`;

          return (
            <li
              key={project.slug}
              className="project-row"
              data-active={current?.slug === project.slug}
              data-reveal={reveal ? index : undefined}
              onPointerEnter={event => {
                if (event.pointerType !== 'touch') setActive(project.slug);
              }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="project-link"
                onFocus={() => setActive(project.slug)}
              >
                <div>
                  <span className="project-name">{project.title}</span>
                  <p className="project-summary">{project.summary}</p>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="preview-toggle"
                aria-label={`${open ? 'Hide' : 'Show'} ${project.title} preview`}
                aria-expanded={open}
                aria-controls={previewId}
                onClick={() => {
                  setActive(project.slug);
                  setExpanded(open ? undefined : project.slug);
                }}
              >
                <Eye size={17} aria-hidden="true" />
              </button>
              <div id={previewId} className="preview-inline" hidden={!open}>
                {open && <Preview project={project} />}
              </div>
            </li>
          );
        })}
      </ul>
      {current && (
        <div className="preview-pane" data-reveal={reveal ? 'image' : undefined}>
          <div className="preview-stack">
            {items.map(project => (
              <div key={project.slug} className="preview-layer" data-visible={current.slug === project.slug} aria-hidden={current.slug !== project.slug}>
                <Preview project={project} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
