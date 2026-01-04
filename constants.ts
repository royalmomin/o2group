
import { Company, Job, MDProfile, Applicant, Page, Inquiry } from './types';

export const COMPANIES: Company[] = [
  {
    id: 'c1',
    name: 'Jeet Biri Mfg. Co. Pvt. Ltd.',
    slug: 'jeet-biri',
    shortDescription: 'A legacy of quality and tradition in manufacturing since inception.',
    fullDescription: 'Jeet Biri Manufacturing Co. Pvt. Ltd. stands as a pillar of the O2 Group, delivering high-quality traditional products with a massive distribution network across the region. We are committed to sustainable practices and community welfare.',
    imageUrl: 'https://picsum.photos/seed/jeet/800/600',
    tags: ['Manufacturing', 'FMCG'],
    contact: {
      address: '12 Factory Lane, Aurangabad, West Bengal, 742201',
      phone: '+91 3485 223344',
      email: 'info@jeetbiri.example.com'
    }
  },
  {
    id: 'c2',
    name: 'O2 Industries Pvt. Ltd.',
    slug: 'o2-tea',
    shortDescription: 'Premium tea sourcing and processing from the finest gardens.',
    fullDescription: 'O2 Industries brings the finest aroma and taste to your cup. Our tea estates utilize modern processing techniques while preserving the natural essence of the leaves. Certified organic and fair-trade compliant.',
    imageUrl: 'https://picsum.photos/seed/tea/800/600',
    tags: ['Agriculture', 'Beverage'],
    contact: {
      address: 'Tea Estate Rd, Darjeeling, West Bengal, 734101',
      phone: '+91 354 225566',
      email: 'sales@o2tea.example.com'
    }
  },
  {
    id: 'c3',
    name: 'The O2 Hospitals',
    slug: 'o2-hospitals',
    shortDescription: 'State-of-the-art multi-specialty healthcare services.',
    fullDescription: 'Providing world-class healthcare with advanced medical technology and compassionate care. Our facilities include 24/7 emergency services, specialized surgical units, and wellness centers.',
    imageUrl: 'https://picsum.photos/seed/hospital/800/600',
    externalLink: 'https://google.com',
    contact: {
      address: 'Sevoke Road, Siliguri, West Bengal, 734001',
      phone: '+91 353 254321',
      email: 'emergency@o2hospitals.example.com'
    }
  },
  {
    id: 'c4',
    name: 'O2 Public School',
    slug: 'o2-school',
    shortDescription: 'Shaping future leaders through holistic education.',
    fullDescription: 'O2 Public School offers a curriculum designed to foster critical thinking, creativity, and moral values. Equipped with smart classrooms, sports complexes, and science labs.',
    imageUrl: 'https://picsum.photos/seed/school/800/600',
    externalLink: 'https://google.com',
    tags: ['Education', 'K-12'],
    contact: {
      address: 'Knowledge Campus, Malda, West Bengal, 732101',
      phone: '+91 3512 267890',
      email: 'admissions@o2school.example.com'
    }
  },
  {
    id: 'c5',
    name: 'O2 Chemicals',
    slug: 'o2-chemical',
    shortDescription: 'Innovative chemical solutions for industrial applications.',
    fullDescription: 'O2 Chemical specializes in industrial solvents, polymers, and eco-friendly chemical solutions serving the textile and manufacturing sectors.',
    imageUrl: 'https://picsum.photos/seed/chem/800/600',
    externalLink: 'https://google.com',
    tags: ['Industrial', 'Chemicals'],
    contact: {
      address: 'Industrial Park, Haldia, West Bengal, 721602',
      phone: '+91 3224 252525',
      email: 'contact@o2chemical.example.com'
    }
  }
];

export const MD_DATA: MDProfile = {
  name: "Late Shri Anant Sharma",
  title: "Founder & Managing Director",
  imageUrl: "https://picsum.photos/id/1005/600/800", // Portrait format
  memorialMessage: "A visionary leader whose legacy of compassion, integrity, and innovation continues to guide the O2 Group family every day.",
  quote: "Success is not just about growing wealth, but about growing people and communities together.",
  isVisible: true
};

export const JOBS: Job[] = [
  {
    id: 'j1',
    title: 'Senior Production Manager',
    department: 'Manufacturing',
    company: 'Jeet Biri Mfg. Co. Pvt. Ltd.',
    location: 'Kolkata, WB',
    type: 'Full-time',
    postedDate: '2023-10-15',
    description: 'We are looking for an experienced Production Manager to oversee our manufacturing operations. The ideal candidate will have a strong background in FMCG production, process optimization, and team leadership.',
    responsibilities: [
      'Oversee daily manufacturing operations to ensure production targets are met.',
      'Implement quality control measures and safety protocols.',
      'Manage inventory and supply chain logistics.',
      'Lead and mentor a team of 50+ supervisors and workers.'
    ],
    requirements: [
      'Bachelor’s degree in Industrial Management or related field.',
      '10+ years of experience in manufacturing, preferably FMCG.',
      'Strong leadership and communication skills.',
      'Proficiency in ERP software.'
    ]
  },
  {
    id: 'j2',
    title: 'Tea Taster & Blender',
    department: 'Quality Control',
    company: 'O2 Industries Pvt. Ltd.',
    location: 'Darjeeling, WB',
    type: 'Contract',
    postedDate: '2023-10-20',
    description: 'Expert tea taster required for our premium Darjeeling blend selection. You will be responsible for tasting produced tea, creating blends, and ensuring consistency in flavor profiles.',
    responsibilities: [
      'Taste and evaluate tea samples from various gardens.',
      'Create new blends to meet market trends.',
      'Maintain quality standards across all batches.',
      'Collaborate with the procurement team for leaf selection.'
    ],
    requirements: [
      'Certified Tea Taster with 5+ years of experience.',
      'Deep knowledge of tea varieties and processing methods.',
      'Sensory acuity and attention to detail.',
      'Ability to travel to estates during harvest seasons.'
    ]
  },
  {
    id: 'j3',
    title: 'Head Nurse',
    department: 'Nursing',
    company: 'The O2 Hospitals',
    location: 'Siliguri, WB',
    type: 'Full-time',
    postedDate: '2023-10-22',
    description: 'Leading the nursing staff in our new critical care unit. We need a compassionate and experienced leader to ensure the highest standards of patient care.',
    responsibilities: [
      'Manage nursing staff schedules and assignments.',
      'Ensure compliance with healthcare regulations.',
      'Provide direct patient care in complex cases.',
      'Train and mentor junior nurses.'
    ],
    requirements: [
      'B.Sc Nursing or equivalent qualification.',
      'Valid nursing license and registration.',
      '8+ years of clinical experience, including ICU management.',
      'Strong interpersonal and crisis management skills.'
    ]
  },
  {
    id: 'j4',
    title: 'Chemical Engineer',
    department: 'R&D',
    company: 'O2 Chemicals',
    location: 'Haldia, WB',
    type: 'Full-time',
    postedDate: '2023-10-25',
    description: 'Research and development of eco-friendly industrial solvents. Join our innovative R&D team to create sustainable chemical solutions.',
    responsibilities: [
      'Conduct experiments to develop new chemical formulations.',
      'Analyze data and document research findings.',
      'Scale up lab processes to pilot plant production.',
      'Ensure safety compliance in the laboratory.'
    ],
    requirements: [
      'Master’s or PhD in Chemical Engineering.',
      'Experience with solvent extraction and polymer chemistry.',
      'Familiarity with environmental safety standards.',
      'Strong analytical and problem-solving abilities.'
    ]
  }
];

export const APPLICANTS: Applicant[] = [
  {
    id: 'a1',
    name: 'Rahul Roy',
    email: 'rahul.roy@example.com',
    appliedFor: 'Senior Production Manager',
    company: 'Jeet Biri Mfg. Co. Pvt. Ltd.',
    appliedDate: '2023-10-16',
    status: 'New',
    resumeUrl: '#'
  },
  {
    id: 'a2',
    name: 'Priya Das',
    email: 'priya.das@example.com',
    appliedFor: 'Head Nurse',
    company: 'The O2 Hospitals',
    appliedDate: '2023-10-23',
    status: 'Reviewing',
    resumeUrl: '#'
  },
  {
    id: 'a3',
    name: 'Amit Kumar',
    email: 'amit.k@example.com',
    appliedFor: 'Chemical Engineer',
    company: 'O2 Chemicals',
    appliedDate: '2023-10-26',
    status: 'Shortlisted',
    resumeUrl: '#'
  }
];

export const MOCK_INQUIRIES: Inquiry[] = [
  {
    id: 'msg1',
    firstName: 'Suresh',
    lastName: 'Gupta',
    email: 'suresh.g@example.com',
    message: 'I am interested in bulk purchasing of tea products. Please send me your wholesale catalog.',
    date: '2023-10-28',
    status: 'New'
  },
  {
    id: 'msg2',
    firstName: 'Anita',
    lastName: 'Desai',
    email: 'anita.d@example.com',
    message: 'Do you have any upcoming openings for administrative roles in the Kolkata office?',
    date: '2023-10-27',
    status: 'Read'
  }
];

export const PAGES: Page[] = [
  {
    id: 'p1',
    title: 'Home',
    slug: '/',
    status: 'Published',
    lastModified: '2023-10-01'
  },
  {
    id: 'p2',
    title: 'About Us',
    slug: '/about',
    status: 'Published',
    lastModified: '2023-10-05'
  },
  {
    id: 'p3',
    title: 'Careers',
    slug: '/careers',
    status: 'Published',
    lastModified: '2023-09-20'
  },
  {
    id: 'p4',
    title: 'Investor Relations',
    slug: '/investors',
    status: 'Draft',
    lastModified: '2023-10-27'
  }
];