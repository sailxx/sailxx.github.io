import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '@/components/page-transition';
import { ProjectList } from '@/components/project-list';
import { Command } from '@/components/shell';
import { projects } from '@/content/site';

export const metadata: Metadata = { title: 'All projects', description: 'An index of open-source apps and tools.', alternates: { canonical: '/projects' } };

export default function ProjectsPage() {
  return <PageTransition><main className="wrap subpage" id="main" tabIndex={-1}>
    <Link href="/#work" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> Back to work</Link>
    <div className="subhead"><Command>ls -a ./projects</Command><h1>All projects</h1></div>
    <ProjectList items={projects.map(({ slug, title, summary, cover, tags }) => ({ slug, title, summary, cover, tags }))} />
  </main></PageTransition>;
}
