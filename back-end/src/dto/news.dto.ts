import { NewsType } from '../enums/news-type.enum';

export interface CreateNewsDto {
  title: string;
  content: string;
  type: NewsType;
  establishmentId: number;
  isPaid?: boolean;
}

export interface NewsDto extends CreateNewsDto {
  id: number;
  created_at: string;
}