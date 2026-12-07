import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '@/components/page-transition';
import { Command } from '@/components/shell';

export default function NotFound() {
  return <PageTransition><main className="wrap subpage" id="main" tabIndex={-1}><div className="subhead"><Command>exit 404</Command><h1>Page not found</h1><p>Check the address or go back to the home page.</p></div><Link className="text-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back home</Link></main></PageTransition>;
}
