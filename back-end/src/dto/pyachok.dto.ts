import { Gender } from '../enums/gender.enum';
import { PaymentType } from '../enums/payment-type.enum';
import { BookingStatus } from '../enums/booking-status.enum';

export interface CreateBookingDto {
  establishmentId: number;

  date: string;
  time: string;

  description?: string;

  gender?: Gender;
  peopleCount?: number;

  payer?: PaymentType;
  budget?: number;
}

export interface BookingDto extends CreateBookingDto {
  id: number;
  user_id: number;
  status: BookingStatus;
  created_at: string;
}