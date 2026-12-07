import Image from 'next/image';
import type { Project } from '@/content/site';

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectArt({ project }: { project: Project }) {
  if (!project.cover) return null;

  return <div className={`art art-${project.slug}`}>
    <Image
      src={project.cover.src}
      alt={project.cover.alt}
      fill
      sizes="(max-width: 700px) 90vw, 1080px"
    />
  </div>;
}
