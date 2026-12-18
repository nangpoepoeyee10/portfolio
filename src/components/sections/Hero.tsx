import Link from 'next/link';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Download,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { Reveal } from '@/components/ui/Reveal';
import { HeroCodeCard } from './HeroCodeCard';

export function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-glow" />
      <Reveal className="hero-content">
        <div className="experience-badge">
          <span /> 3+ years of professional experience
        </div>
        <p className="hero-intro">Hello, I’m</p>
        <h1>
          Nang Poe Poe Yee<span className="name-dot">.</span>
        </h1>
        <h2>
          Full-Stack <span>Web Developer</span>
        </h2>
        <p className="hero-description">
          I build scalable web applications and reliable digital solutions — from intuitive
          interfaces and backend APIs to databases, integrations, and production deployment.
        </p>
        <div className="hero-actions">
          <Link href="#projects" className="button primary">
            Explore my work <ArrowDownRight size={17} />
          </Link>
          <a href={`mailto:${profile.email}`} className="button secondary">
            Let’s connect <ArrowUpRight size={16} />
          </a>
          {profile.resume && (
            <a className="button secondary" href={profile.resume} download>
              <Download size={16} /> Download resume
            </a>
          )}
        </div>
        <div className="hero-meta">
          <span>
            <MapPin size={15} />
            {profile.location}
          </span>
          <span className="meta-divider" />
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Send email">
            <Mail size={16} />
          </a>
        </div>
        {profile.availability && <p className="availability">{profile.availability}</p>}
      </Reveal>

      <Reveal className="hero-visual">
        <div className="visual-orbit" />
        <HeroCodeCard />
        <div className="floating-stack">
          <div>
            <Layers3 size={19} />
          </div>
          <span>
            From interface
            <br />
            <strong>to infrastructure.</strong>
          </span>
          <ArrowUpRight size={16} />
        </div>
        <span className="visual-cross cross-one" aria-hidden="true">
          +
        </span>
        <span className="visual-cross cross-two" aria-hidden="true">
          +
        </span>
      </Reveal>

      <div className="hero-bottom">
        <a href="#about">
          <span className="scroll-icon">
            <ArrowDown size={12} />
          </span>{' '}
          SCROLL TO EXPLORE
        </a>
        <span>
          CRAFTING THE WEB, ONE SOLUTION AT A TIME <ArrowRight size={13} />
        </span>
      </div>
    </section>
  );
}
