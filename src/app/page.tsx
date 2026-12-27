import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Credentials } from '@/components/sections/Credentials';
import { Contact } from '@/components/sections/Contact';
import { projects } from '@/data/projects';

const highlights = [
  { value: '3+', label: 'Years of professional web development' },
  { value: String(projects.length), label: 'Real-world systems across industries' },
  { value: 'Full-Stack', label: 'Interfaces, APIs, databases & deployment' },
  { value: 'B.C.Sc · Mini MBA', label: 'Computer Science & Operations Management' },
];

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <div className="expertise-strip" aria-label="Career highlights">
        <div className="container highlights-grid">
          {highlights.map((item) => (
            <div key={item.label} className="highlight-item">
              <span className="highlight-value">{item.value}</span>
              <span className="highlight-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <About />
      <Experience />
      <Skills />
      <FeaturedProjects />
      <Credentials />
      <Contact />
    </main>
  );
}
