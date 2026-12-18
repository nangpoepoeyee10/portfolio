export const profile = {
  name: 'Nang Poe Poe Yee', displayName: 'Poe Poe', title: 'Full-Stack Web Developer',
  location: 'Yangon, Myanmar', email: 'nangpoepoeyee10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nangpoepoeyee',
  github: 'https://github.com/nangpoepoeyee10',
  availability: null as string | null,
  // Set to '/resume.pdf' only after adding your actual CV to public/resume.pdf.
  resume: null as string | null,
  // Set your production URL here to enable canonical URLs and the sitemap.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
  education: { degree: 'Bachelor of Computer Science (B.C.Sc)', university: 'University of Computer Studies, Taunggyi' },
};
