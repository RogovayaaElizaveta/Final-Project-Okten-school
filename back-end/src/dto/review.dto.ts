export interface CreateReviewDto {
  rating: number;
  text?: string;
  bill?: number;
}

export interface ReviewDto extends CreateReviewDto {
  id: number;
  user_id: number;
  establishment_id: number;
  created_at: string;
}