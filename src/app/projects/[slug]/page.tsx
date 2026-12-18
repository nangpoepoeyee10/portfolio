import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectArt } from '@/components/projects/ProjectArt';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  return {
    title: p?.title || 'Project not found',
    description: p?.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: p?.title, description: p?.description },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  let sectionNumber = 1;
  const nextNum = () => String(sectionNumber++).padStart(2, '0');

  return (
    <main id="main" className="container detail-page">
      <Link className="back-link" href="/projects">
        <ArrowLeft size={15} /> All projects
      </Link>

      <header className="detail-header">
        <p className="eyebrow">{p.category}</p>
        <h1>{p.title}</h1>
        <p>{p.description}</p>
      </header>

      <ProjectArt project={p} large />
      <p className="concept-note">
        {p.image
          ? 'Project screenshot.'
          : 'Abstract concept artwork — not a screenshot of the production system.'}
      </p>

      <div className="detail-layout">
        <div>
          <section className="detail-section">
            <span className="card-overline">{nextNum()} / OVERVIEW</span>
            <h2>A system with a practical purpose.</h2>
            <p>{p.description}</p>
            {p.slug === 'dmis-ticketing-targeting' && (
              <div className="privacy-note">
                <ShieldCheck size={20} />
                <p>
                  This privacy-sensitive project is presented at a functional level. No participant
                  records or confidential information are displayed. The project association does
                  not imply direct employment by UNICEF.
                </p>
              </div>
            )}
          </section>

          {p.problem && (
            <section className="detail-section">
              <span className="card-overline">{nextNum()} / BUSINESS CONTEXT</span>
              <h2>The business problem</h2>
              <p>{p.problem}</p>
            </section>
          )}

          <section className="detail-section">
            <span className="card-overline">{nextNum()} / CAPABILITIES</span>
            <h2>What the platform supports.</h2>
            <ul className="detail-features">
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={16} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </section>

          {p.role && (
            <section className="detail-section">
              <span className="card-overline">{nextNum()} / CONTRIBUTIONS</span>
              <h2>My role & contributions</h2>
              <p>{p.role}</p>
            </section>
          )}

          {p.architecture && (
            <section className="detail-section">
              <span className="card-overline">{nextNum()} / ARCHITECTURE</span>
              <h2>Architecture overview</h2>
              <p>{p.architecture}</p>
            </section>
          )}

          {p.challenges && (
            <section className="detail-section">
              <span className="card-overline">{nextNum()} / ENGINEERING</span>
              <h2>Challenges & solutions</h2>
              <p>{p.challenges}</p>
            </section>
          )}
        </div>

        <aside className="project-facts">
          <span className="card-overline">PROJECT AT A GLANCE</span>
          <dl>
            <dt>Category</dt>
            <dd>{p.category}</dd>
            <dt>Industry domain</dt>
            <dd>{p.group}</dd>
            <dt>Core modules</dt>
            <dd>{p.features.length} key capabilities</dd>
            {p.technologies.length > 0 && (
              <>
                <dt>Technology stack</dt>
                <dd>{p.technologies.join(' · ')}</dd>
              </>
            )}
            <dt>Visuals</dt>
            <dd>{p.image ? 'Screenshot supplied' : 'Illustrative concept artwork'}</dd>
          </dl>
          <p>Interested in learning more about my work on systems like this?</p>
          <Link href="/#contact" className="text-link">
            Get in touch <ArrowUpRight size={15} />
          </Link>
        </aside>
      </div>

      <Link href={`/projects/${next.slug}`} className="next-project">
        <div>
          <span className="eyebrow">NEXT PROJECT</span>
          <h2>{next.title}</h2>
        </div>
        <ArrowRight size={28} />
      </Link>
    </main>
  );
}
