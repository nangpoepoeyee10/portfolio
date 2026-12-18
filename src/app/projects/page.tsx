import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectGrid } from '@/components/projects/ProjectGrid';

export const metadata: Metadata = {
  title: 'Projects',
  description: `Explore ${projects.length} professional projects spanning fintech, lending, loyalty, enterprise applications, education, logistics, and social services.`,
  alternates: { canonical: '/projects' },
};

export default function Projects() {
  return (
    <main id="main" className="container projects-page">
      <Link className="back-link" href="/">
        <ArrowLeft size={15} /> Back to home
      </Link>
      <div className="projects-page-heading">
        <p className="eyebrow">
          <span>THE PROJECT COLLECTION</span>
        </p>
        <h1>
          Built for the <span>real world.</span>
        </h1>
        <p>
          {projects.length} projects across industries — one focus: building practical applications
          that help people and businesses.
        </p>
      </div>
      <ProjectGrid projects={projects} />
      <div className="projects-bottom">
        <p>Have a challenge worth solving?</p>
        <Link href="/#contact" className="text-link">
          Let’s talk <span>↗</span>
        </Link>
      </div>
    </main>
  );
}
