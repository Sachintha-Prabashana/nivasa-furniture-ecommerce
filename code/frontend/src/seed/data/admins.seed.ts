import { UserRole } from '../../types/user.types';

export interface AdminSeedEntry {
  email: string;
  password: string;
  name: string;
  phone: string;
  role: typeof UserRole.ADMIN;
  isActive: boolean;
}

export const adminsSeedData: AdminSeedEntry[] = [
  {
    email: 'admin@nivasa.lk',
    password: 'Admin@1234',
    name: 'Nivasa Admin',
    phone: '+94 77 000 0000',
    role: UserRole.ADMIN,
    isActive: true,
  },
];
