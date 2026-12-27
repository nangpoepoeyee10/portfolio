export type EducationItem = {
  degree: string;
  institution: string;
  modules?: string[];
};

export const profile = {
  name: 'Nang Poe Poe Yee',
  displayName: 'Poe Poe',
  title: 'Full-Stack Developer',
  location: 'Yangon, Myanmar',
  email: 'nangpoepoeyee10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nangpoepoeyee',
  github: 'https://github.com/nangpoepoeyee10',
  availability: null as string | null,
  // Set to '/resume.pdf' only after adding your actual CV to public/resume.pdf.
  resume: null as string | null,
  // Set your production URL here to enable canonical URLs and the sitemap.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
  education: [
    {
      degree: 'Mini MBA in Operation and Project Management',
      institution: 'MIBA College',
      modules: [
        'Business Management',
        'Operation & Project Management',
        'Human Resource Management & Development',
        'Entrepreneurship Management',
        'Cost Accounting & Business Statistics',
        'Logistics & Supply Chain Management',
      ],
    },
    {
      degree: 'Bachelor of Computer Science (B.C.Sc)',
      institution: 'University of Computer Studies, Taunggyi',
    },
  ] as EducationItem[],
};
