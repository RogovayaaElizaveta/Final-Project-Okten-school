import { complaintsRepo } from '../repositories/complaints.repository';

export class ComplaintsService {
  async create(userId: number, data: any) {
    return complaintsRepo.create({
      userId,
      establishmentId: data.establishmentId,
      text: data.text
    });
  }

  async getAll() {
    return complaintsRepo.findAll();
  }
}