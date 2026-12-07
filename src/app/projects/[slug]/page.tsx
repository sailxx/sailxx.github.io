import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PageTransition } from '@/components/page-transition';
import { ProjectArt, Tags } from '@/components/project';
import { Command } from '@/components/shell';
import { projects } from '@/content/site';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;

async function getProject(params: Props['params']) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  return { title: project.title, description: project.description, alternates: { canonical: `/projects/${project.slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  return <PageTransition key={project.slug}><main className="wrap subpage detail" id="main" tabIndex={-1}>
    <Link href="/projects" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
    <article><div className="subhead">
      <Command>cat ./{project.slug}/README.md</Command>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <Tags items={project.tags} />
      <div className="project-actions">
        <a className="action" href={project.repository}>GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>
        {project.url && <a className="text-link" href={project.url}>Open project <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </div>
    </div>
      <ProjectArt project={project} />
      {project.notes && <div className="project-notes"><h2>About the project</h2><p>{project.notes}</p></div>}
    </article>
  </main></PageTransition>;
}
