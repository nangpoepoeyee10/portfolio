import Image from 'next/image';
import { ArrowUpRight, Award, GraduationCap, Languages } from 'lucide-react';
import { certificates } from '@/data/certificates';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function Credentials() {
  return (
    <section id="certificates" className="section container">
      <Reveal>
        <SectionHeading
          number="05"
          label="ALWAYS LEARNING"
          title="A foundation. And a forward mindset."
          description="Formal education, business management training, and the curiosity to keep growing."
        />
      </Reveal>

      <div className="credentials-layout">
        <div>
          <Reveal className="education-card">
            <span className="card-overline">
              <GraduationCap size={18} /> EDUCATION &amp; QUALIFICATIONS
            </span>

            <div className="education-list">
              {profile.education.map((edu) => (
                <div key={edu.degree} className="education-item">
                  <h3>{edu.degree}</h3>
                  <p>{edu.institution}</p>
                  {edu.modules && edu.modules.length > 0 && (
                    <div className="education-modules" aria-label="Completed modules">
                      {edu.modules.map((mod) => (
                        <span key={mod}>{mod}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <span className="education-line" />
          </Reveal>

          <Reveal className="language-card">
            <span className="card-overline">
              <Languages size={18} /> LANGUAGES
            </span>
            <div>
              <span>
                Burmese <small>Native</small>
              </span>
              <span>
                English <small>Intermediate</small>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="certificate-list">
          {certificates.map((cert, i) => (
            <Reveal key={cert.name} className="certificate-card">
              <div className="certificate-icon">
                <Award size={21} />
              </div>
              <div>
                <span className="certificate-number">
                  CERTIFICATE {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{cert.name}</h3>
                {cert.issuer && <p>{cert.issuer}</p>}
                {cert.date && <p>{cert.date}</p>}
                {cert.image && (
                  <Image src={cert.image} alt={cert.name} width={500} height={350} />
                )}
              </div>
              {cert.verification && (
                <a
                  href={cert.verification}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Verify ${cert.name}`}
                >
                  <ArrowUpRight size={20} />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
