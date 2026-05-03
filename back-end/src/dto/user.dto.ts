import { Role } from '../enums/roles.enum';

export interface UserDto {
  id: number;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: Role;
  created_at: string;
}

export interface UpdateUserDto {
  name?: string;
  phone?: string;
  avatar?: string;
}