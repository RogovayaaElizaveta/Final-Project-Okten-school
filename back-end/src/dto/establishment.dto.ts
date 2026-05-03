import { EstablishmentStatus } from '../enums/establishment-status.enum';

export interface CreateEstablishmentDto {
  name: string;
  description?: string;
  address: string;

  latitude: number;
  longitude: number;

  openTime?: string;
  closeTime?: string;

  averageCheck?: number;

  tags?: string[];

  phone?: string;
  wifi?: boolean;
  parking?: boolean;
  liveMusic?: boolean;
}

export interface EstablishmentDto extends CreateEstablishmentDto {
  id: number;
  owner_id: number;
  status: EstablishmentStatus;
  created_at: string;
}