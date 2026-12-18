import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { siteUrl } from '@/lib/metadata';
export default function sitemap():MetadataRoute.Sitemap{return siteUrl?['/','/projects',...projects.map(p=>`/projects/${p.slug}`)].map(path=>({url:new URL(path,siteUrl).toString(),changeFrequency:'monthly',priority:path==='/'?1:0.7})):[];}
