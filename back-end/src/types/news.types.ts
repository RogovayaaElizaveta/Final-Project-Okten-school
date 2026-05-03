export type NewsType =
   'GENERAL'
   'PROMO'
   'EVENT';

export interface News {
  id: number;

  establishmentId: number;

  title: string;
  content: string;

  type: NewsType;

  isPaid: boolean;
  paidUntil?: string | null;

  createdAt: string;
}