export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
  avatarUrl?: string;
  lastLogin?: string;
}
