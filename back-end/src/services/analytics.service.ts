import { analyticsRepo } from '../repositories/analytics.repository';

export class AnalyticsService {

  async addView(establishmentId: number, userId: number | null = null) {
    return analyticsRepo.addView(establishmentId, userId);
  }

  async getStats(establishmentId: number) {
    return analyticsRepo.getEstablishmentStats(establishmentId);
  }

  async getViewsByDate(establishmentId: number) {
    return analyticsRepo.getViewsByDate(establishmentId);
  }

  async getGlobalStats() {
    return analyticsRepo.getGlobalStats();
  }
}