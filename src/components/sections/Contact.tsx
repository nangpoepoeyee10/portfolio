'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '@/data/profile';
import { Reveal } from '@/components/ui/Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setError(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(true);
    }
  }

  return (
    <section id="contact" className="contact-section container">
      <Reveal className="contact-card">
        <div className="contact-glow" />
        <p className="eyebrow">
          <span>06</span> THE NEXT CONVERSATION
        </p>
        <h2>
          Let’s build something
          <br />
          <span>together.</span>
        </h2>
        <p className="contact-description">
          I’m interested in collaborating on meaningful web applications, backend systems, and
          modern digital solutions. Feel free to reach out to discuss opportunities or projects.
        </p>

        <div className="contact-actions">
          <a href={gmailUrl} target="_blank" rel="noreferrer" className="button primary">
            <Send size={16} /> Compose in Gmail <ArrowUpRight size={16} />
          </a>
          <a href={`mailto:${profile.email}`} className="button secondary">
            <Mail size={16} /> Email app
          </a>
          <a href={profile.linkedin} className="button secondary" target="_blank" rel="noreferrer">
            <Linkedin size={16} /> LinkedIn <ArrowUpRight size={15} />
          </a>
          {profile.resume && (
            <a href={profile.resume} download className="button secondary">
              <Download size={16} /> Download resume
            </a>
          )}
        </div>

        <div className="contact-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="button" onClick={copy} aria-label="Copy email address">
            {copied ? <Check size={15} /> : <Copy size={15} />}
          </button>
          <span className="copy-status" role="status">
            {copied ? 'Copied!' : error ? 'Please select and copy the email.' : ''}
          </span>
        </div>

        <p className="contact-location">
          <MapPin size={14} />
          {profile.location}
        </p>
      </Reveal>
    </section>
  );
}
