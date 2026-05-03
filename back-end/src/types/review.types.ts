export interface Review {
  id: number;

  userId: number;
  establishmentId: number;

  rating: number;
  comment?: string;
  bill?: number;

  isApproved: boolean;
  moderatedBy?: number;

  createdAt: string;
}