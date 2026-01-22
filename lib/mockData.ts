// Mock data for frontend development
// Will be replaced with smart contract calls

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: number;
  currency: string;
  skills: string[];
  employer: string;
  employerName?: string;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  funded: boolean;
  escrowAmount: number;
  milestones: Milestone[];
  createdAt: string;
  applicants: number;
}

export interface Milestone {
  id: string;
  name: string;
  percentage: number;
  amount: number;
  status: 'pending' | 'in-progress' | 'submitted' | 'approved';
  dueDate?: string;
}

export interface Profile {
  address: string;
  name?: string;
  bio?: string;
  skills: string[];
  attestations: Attestation[];
  completedProjects: number;
  totalEarnings: number;
  rating: number;
  joinedAt: string;
}

export interface Attestation {
  id: string;
  skill: string;
  issuer: string;
  issuerName?: string;
  timestamp: string;
  verified: boolean;
}

export interface Project {
  id: string;
  jobId: string;
  title: string;
  employer: string;
  freelancer: string;
  budget: number;
  currency: string;
  status: 'in-progress' | 'completed';
  milestones: Milestone[];
  startedAt: string;
}

// Mock jobs
export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Build DeFi Dashboard with Real-time Charts',
    description: 'Looking for an experienced React developer to build a comprehensive DeFi dashboard. Must include real-time price charts, portfolio tracking, and wallet integration. Experience with Web3 libraries required.',
    budget: 5000,
    currency: 'IDRX',
    skills: ['React', 'TypeScript', 'Web3.js', 'Chart.js'],
    employer: '0x1234...5678',
    employerName: 'alice.base.eth',
    status: 'open',
    funded: true,
    escrowAmount: 5000,
    milestones: [
      { id: 'm1', name: 'Design & Wireframes', percentage: 20, amount: 1000, status: 'pending' },
      { id: 'm2', name: 'Core Dashboard', percentage: 40, amount: 2000, status: 'pending' },
      { id: 'm3', name: 'Charts Integration', percentage: 25, amount: 1250, status: 'pending' },
      { id: 'm4', name: 'Testing & Deploy', percentage: 15, amount: 750, status: 'pending' },
    ],
    createdAt: '2026-01-20',
    applicants: 3,
  },
  {
    id: '2',
    title: 'Smart Contract Security Audit',
    description: 'Need experienced Solidity auditor to review our NFT marketplace contracts. Looking for comprehensive security analysis and gas optimization suggestions.',
    budget: 8000,
    currency: 'IDRX',
    skills: ['Solidity', 'Security', 'Gas Optimization'],
    employer: '0xabcd...efgh',
    employerName: 'bob.base.eth',
    status: 'open',
    funded: true,
    escrowAmount: 8000,
    milestones: [
      { id: 'm1', name: 'Initial Review', percentage: 40, amount: 3200, status: 'pending' },
      { id: 'm2', name: 'Detailed Report', percentage: 40, amount: 3200, status: 'pending' },
      { id: 'm3', name: 'Re-audit after fixes', percentage: 20, amount: 1600, status: 'pending' },
    ],
    createdAt: '2026-01-21',
    applicants: 5,
  },
  {
    id: '3',
    title: 'Mobile App UI/UX Design',
    description: 'Design a modern, clean UI for our crypto wallet mobile app. Need Figma designs for iOS and Android with dark mode support.',
    budget: 3000,
    currency: 'IDRX',
    skills: ['Figma', 'UI/UX', 'Mobile Design'],
    employer: '0x9876...5432',
    employerName: 'charlie.base.eth',
    status: 'open',
    funded: true,
    escrowAmount: 3000,
    milestones: [
      { id: 'm1', name: 'Wireframes', percentage: 30, amount: 900, status: 'pending' },
      { id: 'm2', name: 'High-fidelity Designs', percentage: 50, amount: 1500, status: 'pending' },
      { id: 'm3', name: 'Prototype & Handoff', percentage: 20, amount: 600, status: 'pending' },
    ],
    createdAt: '2026-01-19',
    applicants: 7,
  },
  {
    id: '4',
    title: 'Technical Writer for DeFi Documentation',
    description: 'Write comprehensive documentation for our DeFi protocol. Must explain complex concepts in simple terms for both developers and end users.',
    budget: 2000,
    currency: 'IDRX',
    skills: ['Technical Writing', 'DeFi', 'Documentation'],
    employer: '0x5555...6666',
    employerName: 'dana.base.eth',
    status: 'open',
    funded: false,
    escrowAmount: 0,
    milestones: [
      { id: 'm1', name: 'User Guide', percentage: 50, amount: 1000, status: 'pending' },
      { id: 'm2', name: 'Developer Docs', percentage: 50, amount: 1000, status: 'pending' },
    ],
    createdAt: '2026-01-22',
    applicants: 2,
  },
];

// Mock profile
export const mockProfile: Profile = {
  address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
  name: 'You',
  bio: 'Full-stack Web3 developer specializing in DeFi and NFT applications. Building the future of decentralized work.',
  skills: ['React', 'TypeScript', 'Solidity', 'Next.js', 'Tailwind CSS'],
  attestations: [
    {
      id: 'a1',
      skill: 'React Development',
      issuer: '0x1234...5678',
      issuerName: 'alice.base.eth',
      timestamp: '2026-01-15',
      verified: true,
    },
    {
      id: 'a2',
      skill: 'Solidity Smart Contracts',
      issuer: '0xabcd...efgh',
      issuerName: 'bob.base.eth',
      timestamp: '2026-01-10',
      verified: true,
    },
    {
      id: 'a3',
      skill: 'UI/UX Design',
      issuer: '0x9876...5432',
      issuerName: 'charlie.base.eth',
      timestamp: '2026-01-05',
      verified: true,
    },
  ],
  completedProjects: 12,
  totalEarnings: 45000,
  rating: 4.8,
  joinedAt: '2025-11-01',
};

// Mock active projects
export const mockProjects: Project[] = [
  {
    id: 'p1',
    jobId: '1',
    title: 'Build DeFi Dashboard with Real-time Charts',
    employer: '0x1234...5678',
    freelancer: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    budget: 5000,
    currency: 'IDRX',
    status: 'in-progress',
    milestones: [
      { id: 'm1', name: 'Design & Wireframes', percentage: 20, amount: 1000, status: 'approved' },
      { id: 'm2', name: 'Core Dashboard', percentage: 40, amount: 2000, status: 'in-progress' },
      { id: 'm3', name: 'Charts Integration', percentage: 25, amount: 1250, status: 'pending' },
      { id: 'm4', name: 'Testing & Deploy', percentage: 15, amount: 750, status: 'pending' },
    ],
    startedAt: '2026-01-18',
  },
];

// Utility functions
export function getJobById(id: string): Job | undefined {
  return mockJobs.find(job => job.id === id);
}

export function getProjectById(id: string): Project | undefined {
  return mockProjects.find(project => project.id === id);
}

export function getFundedJobs(): Job[] {
  return mockJobs.filter(job => job.funded);
}

export function getJobsBySkill(skill: string): Job[] {
  return mockJobs.filter(job =>
    job.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()))
  );
}
