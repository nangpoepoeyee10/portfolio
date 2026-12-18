'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';

const links = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Certificates', 'Contact'];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    if (pathname !== '/') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -65% 0px' },
    );

    links.forEach((label) => {
      const node = document.getElementById(label.toLowerCase());
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const href = (label: string) => {
    if (label === 'Projects' && pathname !== '/') return '/projects';
    return `/#${label.toLowerCase()}`;
  };

  return (
    <header className="navbar">
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <div className="nav-inner">
        <Link href="/" aria-label="Poe home" className="wordmark">
          Poe<span>.</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((label) => (
            <Link
              key={label}
              href={href(label)}
              aria-current={
                (
                  pathname.startsWith('/projects')
                    ? label === 'Projects'
                    : active === label.toLowerCase()
                )
                  ? 'page'
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>

        <a href={`mailto:${profile.email}`} className="nav-contact">
          Let’s talk <ArrowUpRight size={14} />
        </a>

        <button
          className="mobile-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            {links.map((label) => (
              <Link key={label} href={href(label)} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
