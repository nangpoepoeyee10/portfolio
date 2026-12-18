import { profile } from '@/data/profile';
export const siteUrl = profile.siteUrl ? new URL(profile.siteUrl) : undefined;
export function absoluteUrl(path:string){return siteUrl ? new URL(path,siteUrl).toString():undefined;}
