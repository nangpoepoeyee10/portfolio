export type Project = {
  slug: string;
  title: string;
  category: string;
  group: string;
  description: string;
  features: string[];
  artwork:
    | 'wallet'
    | 'people'
    | 'orbit'
    | 'chart'
    | 'learn'
    | 'cases'
    | 'retail'
    | 'network'
    | 'delivery';
  featured?: boolean;
  technologies: string[];
  role?: string;
  problem?: string;
  architecture?: string;
  challenges?: string;
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    slug: 'mpt-pay-system',
    title: 'MPT Pay System',
    category: 'Fintech / Digital Payments',
    group: 'Finance',
    description:
      'A digital payment platform bringing everyday wallet, transfer, and merchant payment workflows together.',
    features: [
      'Mobile wallet management',
      'Wallet top-ups',
      'Bill payment workflows',
      'Money transfers',
      'Merchant transactions',
      'Transaction histories',
    ],
    artwork: 'wallet',
    featured: true,
    technologies: [],
  },
  {
    slug: 'yesc-hr',
    title: 'YESC HR',
    category: 'Human Resources / Enterprise',
    group: 'Enterprise',
    description:
      'A web-based platform for employee records, attendance, leave, and the everyday operations of human resources.',
    features: [
      'Employee information management',
      'Attendance management',
      'Leave requests',
      'Department and position management',
      'Document management',
      'User permissions',
      'HR reporting',
    ],
    artwork: 'people',
    featured: true,
    technologies: [],
  },
  {
    slug: 'hr-system',
    title: 'HR System',
    category: 'HR Technology / Web & Mobile',
    group: 'Enterprise',
    description:
      'A web and mobile HR system connecting workforce management with AI-assisted insights.',
    features: [
      'Employee profiles',
      'Attendance tracking',
      'Leave management',
      'Payroll',
      'Department management',
      'Role-based permissions',
      'Reporting and notifications',
      'Mobile access',
      'AI-assisted insights',
    ],
    artwork: 'orbit',
    featured: true,
    technologies: [],
  },
  {
    slug: 'accounting-management-system',
    title: 'Accounting Management System',
    category: 'Finance / Business Software',
    group: 'Finance',
    description:
      'A financial management platform connecting accounting workflows, invoicing, payments, and reporting.',
    features: [
      'Account management',
      'Journal entries',
      'General ledgers',
      'Invoice management',
      'Payment tracking',
      'Receivables and payables',
      'Cash flow and financial reports',
    ],
    artwork: 'chart',
    featured: true,
    technologies: [],
  },
  {
    slug: 'mpt-csr-elearning',
    title: 'MPT CSR E-Learning Platform',
    category: 'Education / LMS',
    group: 'Education',
    description:
      'An online learning experience built around video lessons, educational resources, and interactive assessments.',
    features: [
      'Online learning content',
      'Video lessons',
      'PDF materials',
      'Quizzes and assessments',
      'Student feedback',
      'Learning activities',
    ],
    artwork: 'learn',
    featured: true,
    technologies: [],
  },
  {
    slug: 'dmis-ticketing-targeting',
    title: 'DMIS Ticketing & Targeting',
    category: 'Social Services / Case Management',
    group: 'Social services',
    description:
      'A case management system supporting registration, verification, targeting, and financial support workflows for children with disabilities.',
    features: [
      'Participant registration',
      'Identity and eligibility verification workflows',
      'Participant record management',
      'Targeting and ticketing',
      'Reporting',
      'Financial support workflow management',
    ],
    artwork: 'cases',
    featured: true,
    technologies: [],
  },
  {
    slug: 'loan-management-system',
    title: 'Loan Management System',
    category: 'Fintech / Lending Operations',
    group: 'Finance',
    description:
      'A comprehensive lending platform streamlining loan applications, approvals, disbursement tracking, repayment schedules, and financial reporting.',
    features: [
      'Borrower profile management',
      'Loan application and approval workflows',
      'Interest and repayment scheduling',
      'Disbursement and installment tracking',
      'Overdue monitoring and alerts',
      'Loan portfolio reporting',
    ],
    artwork: 'chart',
    technologies: [],
  },
  {
    slug: 'loyalty-system',
    title: 'Loyalty System',
    category: 'Commerce / Customer Engagement',
    group: 'Commerce',
    description:
      'A customer rewards and retention platform supporting member tiers, point accumulation, reward redemptions, and promotional campaigns.',
    features: [
      'Member registration and profiles',
      'Points earning and redemption workflows',
      'Tiered membership management',
      'Rewards catalog and vouchers',
      'Transaction and point history',
      'Campaign and engagement analytics',
    ],
    artwork: 'retail',
    technologies: [],
  },
  {
    slug: 'point-of-sale',
    title: 'Point of Sale System',
    category: 'Retail / Sales',
    group: 'Commerce',
    description:
      'A web-based point-of-sale system supporting product management, checkout, payments, and printable invoices.',
    features: [
      'Product management',
      'Barcode scanning',
      'Shopping cart',
      'Discounts and taxes',
      'Checkout process',
      'Payment handling',
      'Invoice printing',
    ],
    artwork: 'retail',
    technologies: [],
  },
  {
    slug: 'im-net',
    title: 'IM-Net',
    category: 'Telecommunications / Internet Services',
    group: 'Enterprise',
    description:
      'A Wi-Fi service management platform for customer accounts, internet packages, usage tracking, and online top-ups.',
    features: [
      'User account management',
      'Internet package management',
      'Pricing',
      'Data usage tracking',
      'Online top-ups',
      'Customer support',
    ],
    artwork: 'network',
    technologies: [],
  },
  {
    slug: 'a-learning-abank',
    title: 'A-Learning (ABank)',
    category: 'Corporate Learning / LMS',
    group: 'Education',
    description:
      'An online learning platform supporting course creation, enrolment, assessments, and completion certificates.',
    features: [
      'Course management',
      'Student enrolment',
      'Progress tracking',
      'Assessments',
      'Completion certificates',
    ],
    artwork: 'learn',
    technologies: [],
  },
  {
    slug: 'talyougo',
    title: 'TalyouGo',
    category: 'Logistics / Delivery Management',
    group: 'Logistics',
    description:
      'A delivery management platform connecting goods receipts, delivery orders, vehicle tracking, invoicing, and payments.',
    features: [
      'Goods receipt management',
      'Delivery order management',
      'Vehicle entry and exit tracking',
      'Invoice processing',
      'Payments',
      'Monthly and yearly reports',
    ],
    artwork: 'delivery',
    technologies: [],
  },
  {
    slug: 'mpt-learning-management',
    title: 'Learning Management System (MPT)',
    category: 'Corporate Learning / Education',
    group: 'Education',
    description:
      'An employee learning platform for staff training, onboarding, course assessment, and certification.',
    features: [
      'Employee training',
      'Staff onboarding',
      'Course assessment',
      'Progress tracking',
      'Grading',
      'Certification',
    ],
    artwork: 'learn',
    technologies: [],
  },
];
