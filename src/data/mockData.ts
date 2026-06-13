export interface Scheme {
  id: string;
  name: string;
  ministry: string;
  category: string;
  matchPercentage: number;
  benefits: string[];
  eligibility: string[];
  requiredDocuments: string[];
  deadline: string;
  beneficiaries: number;
  description: string;
  status: 'eligible' | 'likely' | 'explore';
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'pending' | 'running' | 'completed';
  color: string;
  outputs: string[];
}

export interface Document {
  id: string;
  name: string;
  status: 'available' | 'missing' | 'pending';
  icon: string;
}

export interface RoadmapStep {
  day: number;
  title: string;
  description: string;
  status: 'pending' | 'active' | 'completed';
  tasks: string[];
}

export interface LifeEvent {
  id: string;
  event: string;
  probability: string;
  recommendations: string[];
}

export const schemes: Scheme[] = [
  {
    id: '1',
    name: 'PM Internship Scheme',
    ministry: 'Ministry of Education',
    category: 'Education & Skill Development',
    matchPercentage: 95,
    benefits: [
      'Monthly stipend of ₹5,000',
      'Certificate from Government of India',
      'Industry exposure with top companies',
      'Mentorship from industry experts'
    ],
    eligibility: [
      'Age: 18-24 years',
      'Currently enrolled in undergraduate program',
      'Family income below ₹8 lakh',
      'Indian citizen'
    ],
    requiredDocuments: ['Aadhaar Card', 'Student ID', 'Bank Account', 'Income Certificate'],
    deadline: '2024-12-31',
    beneficiaries: 240000,
    description: 'A comprehensive internship program connecting youth with industry opportunities across India.',
    status: 'eligible'
  },
  {
    id: '2',
    name: 'Skill India Mission',
    ministry: 'Ministry of Skill Development',
    category: 'Skill Development',
    matchPercentage: 88,
    benefits: [
      'Free skill training courses',
      'Industry-recognized certification',
      'Placement assistance',
      'Skill development in emerging technologies'
    ],
    eligibility: [
      'Age: 18-35 years',
      'Indian citizen',
      'Basic educational qualification',
      'Willingness to undergo training'
    ],
    requiredDocuments: ['Aadhaar Card', 'Educational Certificates', 'Bank Account'],
    deadline: 'Ongoing',
    beneficiaries: 4500000,
    description: 'National skill development initiative to train over 40 crore people in India by 2022.',
    status: 'eligible'
  },
  {
    id: '3',
    name: 'Startup India',
    ministry: 'Ministry of Commerce & Industry',
    category: 'Entrepreneurship',
    matchPercentage: 72,
    benefits: [
      'Tax exemption for 3 years',
      'Self-certification for compliance',
      'Fast-track patent examination',
      'Access to funding up to ₹10 crore'
    ],
    eligibility: [
      'Company age less than 10 years',
      'Annual turnover less than ₹100 crore',
      'Innovation-driven entity',
      'Registered in India'
    ],
    requiredDocuments: ['Company Registration', 'PAN Card', 'GSTIN', 'Bank Account', 'Pitch Deck'],
    deadline: 'Ongoing',
    beneficiaries: 85000,
    description: 'Flagship initiative to build a strong startup ecosystem in India.',
    status: 'likely'
  },
  {
    id: '4',
    name: 'PM Awas Yojana (Urban)',
    ministry: 'Ministry of Housing & Urban Affairs',
    category: 'Housing',
    matchPercentage: 65,
    benefits: [
      'Interest subsidy up to ₹2.67 lakh',
      'Housing loan at reduced rates',
      'Direct Benefit Transfer of subsidy',
      'Coverage of urban poor'
    ],
    eligibility: [
      'Annual income up to ₹18 lakh',
      'No pucca house in family',
      'Urban area resident',
      'Indian citizen'
    ],
    requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'Domicile Certificate', 'Bank Account', 'Property Documents'],
    deadline: '2024-12-31',
    beneficiaries: 1200000,
    description: 'Housing for All by 2022 - Mission to provide affordable housing to urban poor.',
    status: 'explore'
  },
  {
    id: '5',
    name: 'National Scholarship Portal',
    ministry: 'Ministry of Education',
    category: 'Education',
    matchPercentage: 92,
    benefits: [
      'Scholarship up to ₹50,000 per year',
      'Direct transfer to student account',
      'Renewal every semester',
      'Covers tuition and maintenance'
    ],
    eligibility: [
      'Family income below ₹4.5 lakh',
      'Enrolled in recognized institution',
      'Minimum 50% marks in previous exam',
      'Indian citizen'
    ],
    requiredDocuments: ['Aadhaar Card', 'Student ID', 'Income Certificate', 'Educational Certificates', 'Bank Account'],
    deadline: '2024-10-15',
    beneficiaries: 2100000,
    description: 'One-stop solution for all government scholarships for students across India.',
    status: 'eligible'
  }
];

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Citizen Profiling Agent',
    description: 'Extracts demographic and socioeconomic profile from user inputs',
    icon: 'User',
    status: 'pending',
    color: '#0F4C81',
    outputs: ['Age: 22', 'Income: ₹2 Lakh', 'State: Rajasthan', 'Occupation: Student', 'Education: Graduate']
  },
  {
    id: '2',
    name: 'Eligibility Agent',
    description: 'Matches user profile against scheme requirements',
    icon: 'Target',
    status: 'pending',
    color: '#2563EB',
    outputs: ['PM Internship: 95% match', 'Skill India: 88% match', 'Startup India: 72% match']
  },
  {
    id: '3',
    name: 'Explainability Agent',
    description: 'Explains why user qualifies for specific schemes',
    icon: 'Lightbulb',
    status: 'pending',
    color: '#06B6D4',
    outputs: ['Age criteria met', 'Income within limits', 'Education requirement satisfied']
  },
  {
    id: '4',
    name: 'Document Agent',
    description: 'Identifies available and missing documents',
    icon: 'FileText',
    status: 'pending',
    color: '#22C55E',
    outputs: ['Aadhaar: Available', 'Student ID: Available', 'Income Certificate: Missing']
  },
  {
    id: '5',
    name: 'Roadmap Agent',
    description: 'Creates personalized application timeline',
    icon: 'Map',
    status: 'pending',
    color: '#F59E0B',
    outputs: ['5-day action plan', 'Priority schemes identified', 'Application sequence recommended']
  },
  {
    id: '6',
    name: 'Life Event Agent',
    description: 'Predicts future opportunities based on life events',
    icon: 'TrendingUp',
    status: 'pending',
    color: '#8B5CF6',
    outputs: ['Graduation in 2025', 'Startup opportunities', 'Higher education schemes']
  }
];

export const documents: Document[] = [
  { id: '1', name: 'Aadhaar Card', status: 'available', icon: 'CreditCard' },
  { id: '2', name: 'Bank Account (SBI)', status: 'available', icon: 'Building2' },
  { id: '3', name: 'Student ID', status: 'available', icon: 'GraduationCap' },
  { id: '4', name: 'Income Certificate', status: 'missing', icon: 'FileSpreadsheet' },
  { id: '5', name: 'Domicile Certificate', status: 'missing', icon: 'MapPin' },
  { id: '6', name: 'Caste Certificate', status: 'pending', icon: 'FileText' },
];

export const roadmap: RoadmapStep[] = [
  {
    day: 1,
    title: 'Document Collection',
    description: 'Gather all required documents for PM Internship Scheme',
    status: 'pending',
    tasks: ['Download income certificate form', 'Visit Tehsil office', 'Collect domicile certificate']
  },
  {
    day: 2,
    title: 'Register on Portal',
    description: 'Create accounts on relevant government portals',
    status: 'pending',
    tasks: ['Register on Internship portal', 'Complete NSDC profile', 'Link Aadhaar to bank']
  },
  {
    day: 3,
    title: 'Upload Documents',
    description: 'Submit all documents for verification',
    status: 'pending',
    tasks: ['Scan and format documents', 'Upload to portal', 'Verify submission']
  },
  {
    day: 4,
    title: 'Apply for Schemes',
    description: 'Submit applications for matched schemes',
    status: 'pending',
    tasks: ['Apply for PM Internship', 'Register for Skill India', 'Track applications']
  },
  {
    day: 5,
    title: 'Track Status',
    description: 'Monitor application status and respond to queries',
    status: 'pending',
    tasks: ['Check application status', 'Respond to queries', 'Prepare for interviews']
  }
];

export const lifeEvents: LifeEvent[] = [
  {
    id: '1',
    event: 'Graduation in 2025',
    probability: 'High',
    recommendations: ['PM Internship Program', 'Startup India Seed Fund', 'Education Loan Schemes']
  },
  {
    id: '2',
    event: 'Employment in IT Sector',
    probability: 'Medium',
    recommendations: ['Skill India Certification', 'Digital India Program', 'AWS Cloud Training']
  }
];

export const trustStats = {
  citizensAssisted: 24000,
  schemesCovered: 30,
  matchingAccuracy: 98.7,
  applicationTimeSaved: 70
};

export const problems = [
  {
    title: 'Citizens unaware of available schemes',
    description: 'Over 500+ central and state schemes exist, but citizens know less than 5% of benefits they qualify for.',
    icon: 'EyeOff'
  },
  {
    title: 'Complex eligibility requirements',
    description: 'Each scheme has different age, income, and criteria - impossible to track manually.',
    icon: 'Network'
  },
  {
    title: 'No document guidance',
    description: 'Applications get rejected due to missing or incorrect documents with no clear instructions.',
    icon: 'FileX'
  },
  {
    title: 'Confusing application process',
    description: 'Multiple portals, long forms, and no status tracking leads to frustrated citizens.',
    icon: 'Route'
  },
  {
    title: 'Missed opportunities',
    description: 'Schemes have deadlines, and eligible citizens miss out on benefits every year.',
    icon: 'Clock'
  },
  {
    title: 'Dependency on middlemen',
    description: 'Citizens pay agents and touts for simple tasks that should be accessible to all.',
    icon: 'UserMinus'
  }
];

export const impactData = {
  studentsSupported: 15600,
  farmersAssisted: 4200,
  womenEmpowered: 8500,
  entrepreneursGuided: 2100,
  monthlyGrowth: [15, 22, 35, 48, 62, 78, 95],
  stateDistribution: [
    { state: 'Rajasthan', count: 4200 },
    { state: 'Maharashtra', count: 3800 },
    { state: 'Uttar Pradesh', count: 5200 },
    { state: 'Karnataka', count: 3100 },
    { state: 'Gujarat', count: 2900 },
  ]
};
