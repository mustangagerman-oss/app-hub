// Mock data types for Admin Dashboard
export interface App {
  id: string;
  name: string;
  developer: string;
  category: string;
  status: 'pending' | 'approved' | 'rejected';
  downloads: number;
  version: string;
  submittedDate: string;
  size: string;
}

export interface Developer {
  id: string;
  name: string;
  email: string;
  verified: boolean;
  suspended: boolean;
  apps: number;
  totalDownloads: number;
  joinedDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'moderator' | 'user';
  downloads: number;
  joinedDate: string;
  status: 'active' | 'suspended';
}

export interface Category {
  id: string;
  name: string;
  appsCount: number;
  icon: string;
}

export const mockApps: App[] = [
  {
    id: '1',
    name: 'Photo Editor Pro',
    developer: 'Creative Labs',
    category: 'Photography',
    status: 'pending',
    downloads: 12450,
    version: '2.1.0',
    submittedDate: '2025-12-10',
    size: '45.2 MB',
  },
  {
    id: '2',
    name: 'Fitness Tracker',
    developer: 'Health Co',
    category: 'Health & Fitness',
    status: 'approved',
    downloads: 34210,
    version: '1.5.2',
    submittedDate: '2025-12-08',
    size: '28.7 MB',
  },
  {
    id: '3',
    name: 'Recipe Master',
    developer: 'Food Apps Inc',
    category: 'Food & Drink',
    status: 'rejected',
    downloads: 8920,
    version: '1.0.1',
    submittedDate: '2025-12-12',
    size: '62.4 MB',
  },
  {
    id: '4',
    name: 'Budget Planner',
    developer: 'Finance Pro',
    category: 'Finance',
    status: 'approved',
    downloads: 45670,
    version: '3.2.1',
    submittedDate: '2025-12-05',
    size: '18.3 MB',
  },
  {
    id: '5',
    name: 'Music Studio',
    developer: 'Sound Wave',
    category: 'Music',
    status: 'pending',
    downloads: 23100,
    version: '2.0.0',
    submittedDate: '2025-12-14',
    size: '156.8 MB',
  },
];

export const mockDevelopers: Developer[] = [
  {
    id: '1',
    name: 'Creative Labs',
    email: 'contact@creativelabs.com',
    verified: true,
    suspended: false,
    apps: 5,
    totalDownloads: 125000,
    joinedDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Health Co',
    email: 'info@healthco.com',
    verified: true,
    suspended: false,
    apps: 3,
    totalDownloads: 89000,
    joinedDate: '2024-03-22',
  },
  {
    id: '3',
    name: 'Food Apps Inc',
    email: 'hello@foodapps.com',
    verified: false,
    suspended: false,
    apps: 2,
    totalDownloads: 15000,
    joinedDate: '2025-11-10',
  },
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'admin',
    downloads: 45,
    joinedDate: '2024-01-10',
    status: 'active',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'moderator',
    downloads: 32,
    joinedDate: '2024-02-15',
    status: 'active',
  },
  {
    id: '3',
    name: 'Bob Wilson',
    email: 'bob.wilson@example.com',
    role: 'user',
    downloads: 12,
    joinedDate: '2025-10-20',
    status: 'active',
  },
];

export const mockCategories: Category[] = [
  { id: '1', name: 'Photography', appsCount: 24, icon: 'Camera' },
  { id: '2', name: 'Health & Fitness', appsCount: 18, icon: 'Heart' },
  { id: '3', name: 'Food & Drink', appsCount: 15, icon: 'UtensilsCrossed' },
  { id: '4', name: 'Finance', appsCount: 32, icon: 'Wallet' },
  { id: '5', name: 'Music', appsCount: 21, icon: 'Music' },
  { id: '6', name: 'Productivity', appsCount: 45, icon: 'Briefcase' },
];
