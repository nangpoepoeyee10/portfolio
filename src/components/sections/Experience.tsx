import { BriefcaseBusiness } from 'lucide-react';
import { experience } from '@/data/experience';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function Experience() {
  return (
    <section id="experience" className="section section-tinted">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="02"
            label="THE JOURNEY SO FAR"
            title="Experience that builds perspective."
            description="Hands-on development across the application lifecycle, from requirements to production."
          />
        </Reveal>

        <div className="timeline">
          {experience.map((job, i) => (
            <Reveal key={job.company} className="timeline-item">
              <div className="timeline-period">
                <span className="timeline-dot" />
                <span>
                  {job.start} — {job.end}
                </span>
                {i === 0 && <small>Current role</small>}
              </div>

              <div className="experience-card">
                <div className="experience-top">
                  <div className="company-icon" aria-hidden="true">
                    <BriefcaseBusiness size={22} />
                  </div>
                  <div>
                    <h3>{job.company}</h3>
                    <p>
                      {job.role}
                      {job.location && <span> · {job.location}</span>}
                    </p>
                  </div>
                </div>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
