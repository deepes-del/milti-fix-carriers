export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'contact'
  | 'admin'
  | 'privacy'
  | 'terms';

export const IMAGES = {
  heroTeam: '/src/assets/images/hero_workforce_team_1798345008880.jpg',
  blueCollar: '/src/assets/images/service_blue_collar_1798345011218.jpg',
  whiteCollar: '/src/assets/images/service_white_collar_1798345012435.jpg',
  manufacturing: '/src/assets/images/service_manufacturing_1798345013920.jpg',
  officeLobby: '/src/assets/images/about_office_lobby_1798345013697.jpg',
  retailTeam: '/src/assets/images/industry_retail_team_1798345014643.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Multifix Carrier Recruitment',
  shortName: 'Multifix Carrier',
  category: 'Staffing & Recruitment Solutions',
  tagline: 'Connecting Talent. Building Workforce. Empowering Businesses.',
  closingStatement:
    'Multifix Carrier Recruitment – Connecting People. Creating Opportunities. Strengthening Businesses.',
  jobsPortalUrl: 'https://www.jobsner.com/',
  addressLine1: '86, 1st Stage, 10th Cross,',
  addressLine2: 'Gurappanapalya, BTM Layout,',
  addressLine3: 'Bengaluru, Karnataka – 560029, India.',
  fullAddress:
    '86, 1st Stage, 10th Cross, Gurappanapalya, BTM Layout, Bengaluru, Karnataka – 560029, India.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=86,+1st+Stage,+10th+Cross,+Gurappanapalya,+BTM+Layout,+Bengaluru,+Karnataka+560029,+India',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=86,+1st+Stage,+10th+Cross,+Gurappanapalya,+BTM+Layout,+Bengaluru,+Karnataka+560029,+India',
  phoneDisplay: '+91 78929 39485',
  phoneHref: 'tel:+917892939485',
  whatsappNumber: '917892939485',
  emailDisplay: 'ecommerceonline.bs@gmail.com',
  emailHref: 'mailto:ecommerceonline.bs@gmail.com',
  websiteDisplay: 'www.jobsner.com',
  websiteHref: 'https://www.jobsner.com/',
  copyright: '© 2026 Multifix Carrier Recruitment. All Rights Reserved.',
} as const;

export const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Multifix Carrier Recruitment | Staffing & Recruitment Solutions',
    description:
      'Multifix Carrier Recruitment provides professional blue-collar and white-collar staffing, bulk hiring and recruitment solutions for businesses across India.',
  },
  about: {
    title: 'About Multifix Carrier Recruitment | Recruitment Agency',
    description:
      'Learn about Multifix Carrier Recruitment, our vision, mission and commitment to providing reliable staffing and recruitment solutions.',
  },
  services: {
    title: 'Staffing & Recruitment Services | Multifix Carrier Recruitment',
    description:
      'Explore blue-collar staffing, white-collar recruitment, bulk hiring, permanent recruitment and contract staffing services.',
  },
  industries: {
    title: 'Industries We Serve | Multifix Carrier Recruitment',
    description:
      'Recruitment and manpower solutions for e-commerce, logistics, manufacturing, retail, corporate and other industries.',
  },
  contact: {
    title: 'Contact Multifix Carrier Recruitment | Bengaluru',
    description:
      'Contact Multifix Carrier Recruitment in BTM Layout, Bengaluru, for blue-collar staffing, white-collar recruitment and bulk manpower requirements.',
  },
  admin: {
    title: 'Admin Enquiries | Multifix Carrier Recruitment',
    description: 'Manage employer and job-seeker enquiries submitted through Multifix Carrier Recruitment.',
  },
  privacy: {
    title: 'Privacy Policy | Multifix Carrier Recruitment',
    description: 'Read how Multifix Carrier Recruitment collects, uses, and safeguards enquiry information.',
  },
  terms: {
    title: 'Terms & Conditions | Multifix Carrier Recruitment',
    description: 'Review the website terms and conditions for Multifix Carrier Recruitment.',
  },
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image?: string;
  imageAlt?: string;
  listTitle?: string;
  listItems?: string[];
  note?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'blue-collar',
    number: '01',
    title: 'Blue-Collar Staffing',
    shortDescription:
      'Providing skilled, semi-skilled and unskilled manpower for warehouses, logistics, manufacturing, e-commerce and operational activities.',
    fullDescription:
      'We provide skilled, semi-skilled and unskilled manpower for operational, industrial, warehouse and logistics requirements.',
    image: IMAGES.blueCollar,
    imageAlt: 'Warehouse associates and supervisor scanning inventory in a bright fulfillment center',
    listTitle: 'Positions We Recruit',
    listItems: [
      'Warehouse Associates',
      'Pickers and Packers',
      'Delivery Executives',
      'Loading and Unloading Staff',
      'Helpers and General Workers',
      'Machine Operators',
      'Production Workers',
      'Quality Checkers',
      'Inventory Assistants',
      'Warehouse Supervisors',
      'Team Leaders',
      'Field Executives',
      'Security and Facility Support Staff',
    ],
  },
  {
    id: 'white-collar',
    number: '02',
    title: 'White-Collar Recruitment',
    shortDescription:
      'Recruiting qualified professionals for corporate, administrative, technical, sales and managerial positions.',
    fullDescription:
      'We help organizations recruit qualified and experienced professionals for corporate, administrative, technical and managerial positions.',
    image: IMAGES.whiteCollar,
    imageAlt: 'Corporate professionals collaborating around a conference table in a Bengaluru office',
    listTitle: 'Positions We Recruit',
    listItems: [
      'HR Executives',
      'Accountants',
      'Sales Executives',
      'Marketing Executives',
      'Business Development Executives',
      'Customer Support Executives',
      'Operations Managers',
      'Branch Managers',
      'Administrative Executives',
      'Engineers',
      'Finance Professionals',
      'Team Leaders',
      'IT Professionals',
      'Project Managers',
    ],
  },
  {
    id: 'bulk-recruitment',
    number: '03',
    title: 'Bulk Recruitment',
    shortDescription:
      'Supporting organizations with large-scale workforce requirements and high-volume hiring.',
    fullDescription:
      'When businesses need to hire large numbers of employees within a short period, our bulk recruitment services help simplify the hiring process.',
    image: IMAGES.manufacturing,
    imageAlt: 'Skilled manufacturing engineers and quality checker inspecting components on a clean factory floor',
    listTitle: 'Our Bulk Hiring Support Includes',
    listItems: [
      'E-commerce hiring drives',
      'Warehouse workforce expansion',
      'Seasonal hiring requirements',
      'Manufacturing manpower recruitment',
      'Retail workforce requirements',
      'Large-scale operational staffing',
    ],
  },
  {
    id: 'permanent-recruitment',
    number: '04',
    title: 'Permanent Recruitment',
    shortDescription:
      'Connecting businesses with qualified professionals for long-term employment opportunities.',
    fullDescription:
      'We identify and connect businesses with qualified and experienced candidates for long-term employment opportunities across various departments and industries.',
  },
  {
    id: 'contract-staffing',
    number: '05',
    title: 'Contract Staffing',
    shortDescription:
      'Providing flexible staffing solutions according to business and operational requirements.',
    fullDescription:
      'We support organizations with flexible workforce arrangements based on their operational requirements and agreed staffing terms, subject to applicable employment and statutory compliance.',
    note: 'All contract staffing engagements are structured in alignment with agreed commercial terms and applicable employment and statutory compliance requirements.',
  },
];

export const WHY_CHOOSE_POINTS = [
  'Blue-collar and white-collar hiring expertise.',
  'Recruitment support across multiple industries.',
  'Bulk manpower recruitment.',
  'Candidate sourcing and screening.',
  'Flexible staffing solutions.',
  'Client-focused recruitment approach.',
  'Commitment to quality and reliability.',
];

export const MISSION_POINTS = [
  'Deliver quality staffing and recruitment solutions.',
  'Connect deserving candidates with suitable job opportunities.',
  'Support businesses with reliable workforce solutions.',
  'Build long-term relationships with clients and candidates.',
  'Maintain professionalism, transparency and trust.',
];

export interface ValueItem {
  title: string;
  description: string;
}

export const CORE_VALUES: ValueItem[] = [
  {
    title: 'Integrity',
    description: 'We believe in transparent and ethical recruitment practices.',
  },
  {
    title: 'Commitment',
    description: 'We focus on fulfilling client requirements responsibly.',
  },
  {
    title: 'Quality',
    description: 'We prioritize candidate suitability and recruitment quality.',
  },
  {
    title: 'Reliability',
    description: 'We aim to become a dependable workforce partner.',
  },
  {
    title: 'Growth',
    description: 'We believe in growing together with our clients and candidates.',
  },
];

export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  roles: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'ecommerce',
    number: '01',
    title: 'E-Commerce & Quick Commerce',
    summary: 'Reliable frontline and supervisory teams built for fast fulfillment and rapid scaling.',
    image: IMAGES.blueCollar,
    imageAlt: 'E-commerce fulfillment warehouse team organizing orders',
    roles: [
      'Warehouse Associates',
      'Pickers and Packers',
      'Delivery Executives',
      'Inventory Staff',
      'Dispatch Executives',
      'Warehouse Supervisors',
      'Team Leaders',
    ],
  },
  {
    id: 'logistics',
    number: '02',
    title: 'Logistics & Supply Chain',
    summary: 'Dependable operational staffing keeping dispatch, storage, and distribution moving smoothly.',
    roles: [
      'Loading and Unloading Staff',
      'Logistics Coordinators',
      'Warehouse Executives',
      'Dispatch Staff',
      'Inventory Assistants',
      'Operations Supervisors',
    ],
  },
  {
    id: 'manufacturing',
    number: '03',
    title: 'Manufacturing & Industrial',
    summary: 'Skilled technical professionals, operators, and shop-floor teams supporting production quality.',
    image: IMAGES.manufacturing,
    imageAlt: 'Engineers and technicians on a modern manufacturing floor',
    roles: [
      'Production Workers',
      'Machine Operators',
      'Factory Helpers',
      'Quality Checkers',
      'Maintenance Technicians',
      'Engineers',
      'Production Supervisors',
    ],
  },
  {
    id: 'retail',
    number: '04',
    title: 'Retail & Consumer Businesses',
    summary: 'Customer-facing associates and store leadership for retail operations and consumer brands.',
    image: IMAGES.retailTeam,
    imageAlt: 'Retail store executives assisting customers in a modern showroom',
    roles: [
      'Store Executives',
      'Sales Associates',
      'Cashiers',
      'Store Supervisors',
      'Customer Support Staff',
      'Store Managers',
    ],
  },
  {
    id: 'corporate',
    number: '05',
    title: 'Corporate & Professional Services',
    summary: 'Experienced corporate talent across people operations, finance, sales, IT, and management.',
    image: IMAGES.whiteCollar,
    imageAlt: 'Corporate team collaborating inside a glass conference room',
    roles: [
      'HR Professionals',
      'Finance and Accounts Executives',
      'Sales and Marketing Professionals',
      'Administrative Executives',
      'Business Development Managers',
      'IT Professionals',
      'Operations Managers',
    ],
  },
];

export const RECRUITMENT_STEPS = [
  {
    step: '01',
    title: 'Understanding Requirements',
    description:
      "We understand the client's hiring requirements, job descriptions, qualifications and workforce needs.",
  },
  {
    step: '02',
    title: 'Candidate Sourcing',
    description:
      'We identify suitable candidates through our recruitment network and sourcing channels.',
  },
  {
    step: '03',
    title: 'Screening & Shortlisting',
    description:
      'We screen candidates based on their qualifications, experience and job suitability.',
  },
  {
    step: '04',
    title: 'Interview Coordination',
    description:
      'We coordinate interviews between candidates and employers and support the selection process.',
  },
  {
    step: '05',
    title: 'Joining & Deployment',
    description:
      'We coordinate candidate joining and workforce deployment according to the agreed requirements.',
  },
];

export const SERVICE_OPTIONS = [
  'Blue-Collar Staffing',
  'White-Collar Recruitment',
  'Bulk Recruitment',
  'Permanent Recruitment',
  'Contract Staffing',
  'General Staffing Enquiry',
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
