import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function FeaturedProjects() {
  const totalCount = projects.length;

  return (
    <section id="projects" className="section section-tinted">
      <div className="container">
        <Reveal className="heading-with-link">
          <SectionHeading
            number="04"
            label="SELECTED WORK"
            title="Real systems. Real-world purpose."
            description="A selection of professional projects I have contributed to, across industries and business needs."
          />
          <Link href="/projects" className="text-link">
            All projects <span>{totalCount}</span>
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>

        <div className="project-grid">
          {projects
            .filter((p) => p.featured)
            .map((project, i) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} index={i} />
              </Reveal>
            ))}
        </div>

        <div className="center-action">
          <Link href="/projects" className="button secondary">
            View all {totalCount} projects <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
