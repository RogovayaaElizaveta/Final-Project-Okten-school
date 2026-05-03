export type UserRole =
   'USER'
   'OWNER'
   'ADMIN'
  'SUPER_ADMIN'
   'CRITIC';

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;

  phone?: string;
  avatar?: string;

  role: UserRole;

  is18PlusConfirmed: boolean;
  isBanned: boolean;

  createdAt: string;
  updatedAt: string;
}