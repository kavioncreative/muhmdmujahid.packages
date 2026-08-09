export interface PricingPackage {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  currency: string;
  isBestSeller?: boolean;
  badge?: string;
  features: string[];
  bestFor: string;
  ctaText: string;
  turnAround: string;
  turnaroundTime: string;
  projectCompletionTime: string;
}

export interface GrandSlamCategory {
  id: string;
  number: string;
  title: string;
  items: string[];
  note?: string;
}

export interface GrandSlamData {
  eyebrow: string;
  title: string;
  price: number;
  currency: string;
  supportingStatement: string;
  ctaText: string;
  microcopy: string;
  categories: GrandSlamCategory[];
}

export interface ComparisonRow {
  feature: string;
  category?: string;
  starter: string | boolean;
  bestSeller: string | boolean;
  completeBrand: string | boolean;
  grandSlam: string | boolean;
}

export const PRIMARY_PACKAGES: PricingPackage[] = [
  {
    id: 'starter',
    name: 'STARTER',
    subtitle: 'Essential Logo',
    description: 'For businesses that need a clean, custom logo to get started.',
    price: 10,
    currency: '$',
    turnAround: '3 Days Turnaround',
    turnaroundTime: '3 DAYS',
    projectCompletionTime: '10 DAYS',
    bestFor: 'New businesses, personal projects, or clients who only need a basic logo to get started.',
    ctaText: 'Get Started',
    features: [
      '1 Custom Logo Concept',
      '4 Revision Rounds',
      'High-Quality Logo Design',
      'Transparent PNG File',
    ],
  },
  {
    id: 'professional',
    name: 'PROFESSIONAL',
    subtitle: 'Logo + Social Launch Kit',
    description: 'For businesses that want more creative options and essential launch assets.',
    price: 30,
    currency: '$',
    turnAround: '2 Days Turnaround',
    turnaroundTime: '2 DAYS',
    projectCompletionTime: '12 DAYS',
    bestFor: 'Businesses that want more creative exploration and a ready-to-use logo for their social presence.',
    ctaText: 'Get Started',
    features: [
      '3 Distinct Custom Logo Concepts',
      '8 Revision Rounds',
      'Professional Logo Refinement',
      'JPEG + Transparent PNG',
      'AI + PDF Source Files',
      'Facebook Profile Picture',
      'Facebook Cover Image',
    ],
  },
  {
    id: 'brand-identity',
    name: 'BRAND IDENTITY',
    subtitle: 'Complete Visual Identity Foundation',
    description: 'For businesses ready to build a consistent, professional visual presence.',
    price: 70,
    currency: '$',
    turnAround: '2 Days Turnaround',
    turnaroundTime: '2 DAYS',
    projectCompletionTime: '15 DAYS',
    bestFor: 'Businesses ready to move beyond a logo and establish a more complete, professional brand presence.',
    ctaText: 'Get Started',
    features: [
      '4 Distinct Custom Logo Concepts',
      'Unlimited Refinement on Selected Direction',
      'JPEG + Transparent PNG',
      'AI + PDF + EPS + SVG',
      'Facebook Profile Picture',
      'Facebook Cover Image',
      'Professional Business Card Design',
      'Professional Letterhead Design',
    ],
  },
];

export const GRAND_SLAM_OFFER: GrandSlamData = {
  eyebrow: 'GRAND SLAM OFFER',
  title: 'Complete Brand Launch System',
  price: 899,
  currency: '$',
  supportingStatement: 'For businesses that want their brand identity, social presence, content templates, stationery, and website designed as one cohesive system.',
  ctaText: 'Get Started with Grand Slam ($899)',
  microcopy: 'Complete brand system. One streamlined creative process.',
  categories: [
    {
      id: 'cat-01',
      number: '01',
      title: 'STRATEGIC LOGO DEVELOPMENT',
      items: [
        '10 Distinct Creative Logo Directions',
        'Concepts developed from different visual approaches — not repetitive variations',
        'Unlimited refinement on the selected direction',
        'Primary Logo',
        'Secondary Logo',
        'Brand Mark / Icon',
        'Light & Dark Versions',
      ],
    },
    {
      id: 'cat-02',
      number: '02',
      title: 'COMPLETE BRAND IDENTITY',
      items: [
        'Professional Color Palette',
        'Typography Selection',
        'Font Recommendations',
        'Visual Direction',
        'Logo Variations',
        'Complete Editable & Print-Ready File Package',
        'AI, EPS, SVG, PDF, PNG, JPEG & required formats',
      ],
    },
    {
      id: 'cat-03',
      number: '03',
      title: 'SOCIAL MEDIA LAUNCH KIT',
      items: [
        'Profile Picture Designs for All Major Social Platforms',
        'Cover / Banner Designs for All Major Social Platforms',
        '6 Editable Social Media Post Templates',
        '6 Editable Social Media Story Templates',
      ],
      note: 'Designed to help maintain a consistent visual presence without starting every post from scratch.',
    },
    {
      id: 'cat-04',
      number: '04',
      title: 'YOUTUBE CONTENT SYSTEM',
      items: [
        '6 Editable YouTube Thumbnail Templates',
        'Consistent brand styling',
        'Easy to customize for future videos',
        'Designed to help content stand out visually',
      ],
    },
    {
      id: 'cat-05',
      number: '05',
      title: 'COMPLETE STATIONERY SUITE',
      items: [
        'Business Card',
        'Letterhead',
        'Envelope',
        'Invoice',
        'Mug Design',
        'T-Shirt Design',
      ],
    },
    {
      id: 'cat-06',
      number: '06',
      title: '5-PAGE WEBSITE DESIGN',
      items: [
        'Home Page',
        'About Page',
        'Services Page',
        'Blog Page',
        'Contact / Get In Touch Page',
      ],
      note: 'A professionally designed website interface built around your brand identity and ready for development.',
    },
    {
      id: 'cat-07',
      number: '07',
      title: 'PRIORITY CREATIVE PROCESS',
      items: [
        'PROJECT COMPLETION: 20 DAYS',
        'First creative directions within 24 hours',
        'Priority project handling',
        'Direct communication throughout the project',
        'Additional creative directions if the initial concepts aren\'t aligned with the brand',
      ],
    },
    {
      id: 'cat-08',
      number: '08',
      title: 'LAUNCH-READY DELIVERY',
      items: [
        'Complete editable files',
        'Print-ready files',
        'Digital-ready files',
        'Organized final asset package',
      ],
    },
  ],
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Logo Concepts',
    category: 'Logo & Design Exploration',
    starter: '1',
    bestSeller: '3',
    completeBrand: '4',
    grandSlam: '10',
  },
  {
    feature: 'Revision Rounds',
    category: 'Logo & Design Exploration',
    starter: '4',
    bestSeller: '8',
    completeBrand: 'Unlimited Refinement',
    grandSlam: 'Unlimited Refinement',
  },
  {
    feature: 'Transparent PNG',
    category: 'Core File Deliverables',
    starter: true,
    bestSeller: true,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'JPEG',
    category: 'Core File Deliverables',
    starter: false,
    bestSeller: true,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'AI Source File',
    category: 'Core File Deliverables',
    starter: false,
    bestSeller: true,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'PDF',
    category: 'Core File Deliverables',
    starter: false,
    bestSeller: true,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'EPS',
    category: 'Core File Deliverables',
    starter: false,
    bestSeller: false,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'SVG',
    category: 'Core File Deliverables',
    starter: false,
    bestSeller: false,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'Social Media Profile Picture',
    category: 'Social Media Presence',
    starter: false,
    bestSeller: 'Facebook',
    completeBrand: 'Facebook',
    grandSlam: 'All Major Platforms',
  },
  {
    feature: 'Social Media Cover / Banner',
    category: 'Social Media Presence',
    starter: false,
    bestSeller: 'Facebook',
    completeBrand: 'Facebook',
    grandSlam: 'All Major Platforms',
  },
  {
    feature: 'Social Media Templates',
    category: 'Social Media Presence',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: '6 Posts + 6 Stories',
  },
  {
    feature: 'YouTube Thumbnail Templates',
    category: 'Social Media Presence',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: '6 Templates',
  },
  {
    feature: 'Business Card',
    category: 'Stationery & Physical Branding',
    starter: false,
    bestSeller: false,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'Letterhead',
    category: 'Stationery & Physical Branding',
    starter: false,
    bestSeller: false,
    completeBrand: true,
    grandSlam: true,
  },
  {
    feature: 'Envelope',
    category: 'Stationery & Physical Branding',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: true,
  },
  {
    feature: 'Invoice',
    category: 'Stationery & Physical Branding',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: true,
  },
  {
    feature: 'Mug Design',
    category: 'Stationery & Physical Branding',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: true,
  },
  {
    feature: 'T-Shirt Design',
    category: 'Stationery & Physical Branding',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: true,
  },
  {
    feature: 'Website Design',
    category: 'Digital Systems & Turnaround',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: '5 Pages',
  },
  {
    feature: 'Priority Delivery',
    category: 'Digital Systems & Turnaround',
    starter: false,
    bestSeller: false,
    completeBrand: false,
    grandSlam: true,
  },
  {
    feature: 'Turnaround Time',
    category: 'Digital Systems & Turnaround',
    starter: '3 Days',
    bestSeller: '2 Days',
    completeBrand: '2 Days',
    grandSlam: '24 Hours',
  },
  {
    feature: 'Project Completion Timeline',
    category: 'Digital Systems & Turnaround',
    starter: '10 Days',
    bestSeller: '12 Days',
    completeBrand: '15 Days',
    grandSlam: '20 Days',
  },
];

export const FIVERR_URL = 'https://www.fiverr.com/muhmdmujahid';
export const FIVERR_PORTFOLIO_URL = 'https://www.fiverr.com/users/muhmdmujahid/portfolio?roleIds=';

export const DESIGN_FAQS = [
  {
    question: 'Is it important to read all FAQs before ordering?',
    answer: 'Yes. These FAQs explain my working process, revision policy, refund policy, and project scope. Placing an order means you have read and understood these guidelines, helping us achieve the best possible logo design experience.',
  },
  {
    question: 'Do you use templates or AI-generated logos?',
    answer: "No. Every logo is created specifically for your business. I don't resell previous work or rely on generic templates. My goal is to deliver a unique design that reflects your brand.",
  },
  {
    question: 'What if I purchase the wrong package?',
    answer: "Please choose your package carefully. If your project requirements exceed the scope of the selected package, I'll notify you before proceeding. Additional work will require an order modification or a custom offer. Work outside the purchased package will not be included without prior approval.",
  },
  {
    question: 'What do you need to get started with my logo design?',
    answer: 'To create a logo that truly represents your business, I’ll need your business name, a brief description, your target audience, preferred style, color preferences (if any), and any reference images you would like to share. A clear brief helps me create a stronger logo design from the start.',
  },
  {
    question: 'What counts as a revision?',
    answer: 'A revision means improving the selected logo concept by adjusting colors, typography, spacing, layout, or other design elements. Requesting a completely different concept or a new creative direction is considered a new custom logo request and is not included as a revision.',
  },
  {
    question: 'Do you design mascot logos or detailed illustrations?',
    answer: 'Yes, but mascot logos and highly detailed illustrations are outside the scope of listed packages. Please contact me before placing your order so we can discuss your requirements and recommend the right solution.',
  },
  {
    question: 'Will I own full copyright to my logo and brand materials?',
    answer: 'Yes! Upon final project completion and approval, full commercial ownership and master source files (AI, EPS, SVG, PDF, PNG) are transferred entirely to you.',
  },
  {
    question: 'Can I work with you directly on Fiverr?',
    answer: "Absolutely. I actually prefer working through Fiverr. It keeps everything secure and straightforward, so you don't have to worry about payments, project details, or communication. Everything stays documented through Fiverr, giving you peace of mind from start to finish.",
  },
];
