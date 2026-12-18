import { Braces, Database, Server, Workflow } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const capabilities = [
  {
    icon: Braces,
    title: 'Full-Stack Development',
    description: 'From responsive interfaces to business logic.',
  },
  {
    icon: Workflow,
    title: 'Backend & API Integration',
    description: 'Connecting applications and services cleanly.',
  },
  {
    icon: Database,
    title: 'Database & System Design',
    description: 'Structured data and maintainable systems.',
  },
  {
    icon: Server,
    title: 'Deployment & Infrastructure',
    description: 'Bringing applications reliably into production.',
  },
];

export function About() {
  return (
    <section id="about" className="section container">
      <Reveal>
        <SectionHeading
          number="01"
          label="A LITTLE ABOUT ME"
          title="Built on curiosity. Driven by purpose."
        />
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-copy">
          <h3>
            Hi, I’m Poe Poe.
            <br />A developer who connects the dots.
          </h3>
          <p>
            I am a full-stack web developer with over three years of professional experience
            building and maintaining web applications. My work spans payment platforms, human
            resource systems, accounting software, point-of-sale systems, learning platforms, and
            enterprise solutions.
          </p>
          <p>
            I work across frontend development, backend APIs, databases, system integration, and
            deployment. I focus on practical, reliable applications that solve business problems
            and make everyday experiences better.
          </p>
          <p>
            Clean code, maintainable architecture, continuous learning, and teamwork guide the way
            I work.
          </p>
          <div className="about-location">
            <span className="tiny-dot" /> Based in Yangon, Myanmar
          </div>
        </Reveal>

        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, description }) => (
            <Reveal key={title} className="capability-card">
              <div className="capability-icon-wrap" aria-hidden="true">
                <Icon size={20} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="about-strip">
        <span>THE WORK I CARE ABOUT</span>
        <p>
          Useful products. Reliable systems. <strong>Thoughtful details.</strong>
        </p>
      </Reveal>
    </section>
  );
}
