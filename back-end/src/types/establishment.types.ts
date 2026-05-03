export type EstablishmentStatus =
   'PENDING'
   'APPROVED'
   'REJECTED';

export type EstablishmentCategory =
   'CAFE'
   'BAR'
   'CLUB'
   'RESTAURANT'
  'EVENT_HALL';

export interface Establishment {
  id: number;
  ownerId: number;

  name: string;
  description?: string;
  address: string;

  latitude?: number;
  longitude?: number;

  category: EstablishmentCategory;

  openTime?: string;
  closeTime?: string;

  averageCheck: number;

  status: EstablishmentStatus;

  rating: number;
  viewsCount: number;

  wifi: boolean;
  parking: boolean;
  liveMusic: boolean;

  moderatedBy?: number;
  moderatedAt?: string;

  createdAt: string;
  updatedAt: string;
}