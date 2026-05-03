import { api } from '../../api/axios';
import { endpoints } from '../../api/endpoints';

export const establishmentService = {
  async getAll() {
    const res = await api.get(endpoints.establishments.getAll);
    return res.data;
  },

  async getById(id: number) {
    const res = await api.get(endpoints.establishments.getById(id));
    return res.data;
  },
};