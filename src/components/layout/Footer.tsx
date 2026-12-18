import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
export function Footer(){return <footer className="footer container"><Link href="/" className="wordmark">Poe<span>.</span></Link><p>Thoughtfully built. Always evolving.</p><div><span>© {new Date().getFullYear()} {profile.displayName}</span><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">LinkedIn <ArrowUpRight size={13}/></a></div></footer>;}
