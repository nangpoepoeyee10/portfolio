import Link from 'next/link';
export default function NotFound(){return <main id="main" className="container empty-state not-found"><p className="eyebrow">404</p><h1>This page hasn’t been built.</h1><p>Let’s get you back to the work.</p><Link href="/projects" className="button primary">Explore projects ↗</Link></main>;}
