export type PyachokGender = 'MALE' | 'FEMALE' | 'ANY';

export type PyachokStatus =
   'OPEN'
   'MATCHED'
   'CLOSED'
   'CANCELLED';

export type PaymentType =
  | 'ME'
  | 'SPLIT'
  | 'OTHER';

export interface Pyachok {
  id: number;

  creatorId: number;
  establishmentId: number;

  date: string;
  time: string;

  description?: string;

  gender: PyachokGender;

  peopleCount: number;

  budget?: number;

  paymentType: PaymentType;

  status: PyachokStatus;

  createdAt: string;
}