'use client';

import { useState } from 'react';
import { Code2, Database, Cloud, Terminal, Wrench, Layers } from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiExpo,
  SiPhp,
  SiLaravel,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiSqlite,
  SiGit,
  SiDocker,
  SiPrisma,
  SiOdoo,
  SiMoodle,
  SiGraphql,
  SiCloudflare,
} from '@icons-pack/react-simple-icons';
import { skillGroups } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const techIcons: Record<string, React.ElementType> = {
  React: SiReact,
  'Next.js': SiNextdotjs,
  'React Native': SiReact,
  HTML5: SiHtml5,
  CSS3: SiCss,
  JavaScript: SiJavascript,
  'Tailwind CSS': SiTailwindcss,
  Bootstrap: SiBootstrap,
  Expo: SiExpo,
  PHP: SiPhp,
  Laravel: SiLaravel,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  SQLite: SiSqlite,
  Git: SiGit,
  Docker: SiDocker,
  Prisma: SiPrisma,
  Odoo: SiOdoo,
  Moodle: SiMoodle,
  GraphQL: SiGraphql,
  Cloudflare: SiCloudflare,
};

const groupIcons: Record<string, React.ElementType> = {
  frontend: Code2,
  backend: Terminal,
  database: Database,
  tools: Wrench,
  cloud: Cloud,
};

export function Skills() {
  const [selected, setSelected] = useState<string>('all');
  const visibleGroups =
    selected === 'all' ? skillGroups : skillGroups.filter((g) => g.icon === selected);

  return (
    <section id="skills" className="section container">
      <Reveal>
        <SectionHeading
          number="03"
          label="MY TOOLKIT"
          title="The right tools. A practical mindset."
          description="A versatile stack for building across the web — from the first interaction to the final deployment."
        />
      </Reveal>

      <div className="skills-filter-bar" role="group" aria-label="Filter skills by category">
        <button
          type="button"
          className="skills-filter-btn"
          aria-pressed={selected === 'all'}
          onClick={() => setSelected('all')}
        >
          <Layers size={14} aria-hidden="true" />
          All skills
        </button>
        {skillGroups.map((group) => {
          const Icon = groupIcons[group.icon] || Code2;
          return (
            <button
              type="button"
              key={group.icon}
              className="skills-filter-btn"
              aria-pressed={selected === group.icon}
              onClick={() => setSelected(group.icon)}
            >
              <Icon size={14} aria-hidden="true" />
              {group.name}
            </button>
          );
        })}
      </div>

      <div className={`skills-grid ${selected !== 'all' ? 'single-view' : ''}`}>
        {visibleGroups.map((group) => {
          const Icon = groupIcons[group.icon] || Code2;
          return (
            <Reveal className={`skill-card skill-${group.icon}`} key={group.name}>
              <div className="skill-heading">
                <Icon size={21} aria-hidden="true" />
                <h3>{group.name}</h3>
              </div>
              <p>{group.description}</p>
              <div className="skill-tags">
                {group.skills.map((skill) => {
                  const TechIcon =
                    techIcons[skill] || (group.icon === 'database' ? Database : Cloud);
                  return (
                    <span key={skill}>
                      <TechIcon size={15} aria-hidden="true" />
                      {skill}
                    </span>
                  );
                })}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
