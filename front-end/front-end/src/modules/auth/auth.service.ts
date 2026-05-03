import { api } from '../../api/axios';
import { endpoints } from '../../api/endpoints';

export const authService = {
  async login(data: { email: string; password: string }) {
    const res = await api.post(endpoints.auth.login, data);

    localStorage.setItem('accessToken', res.data.accessToken);
    localStorage.setItem('refreshToken', res.data.refreshToken);

    return res.data;
  },

  async register(data: any) {
    return api.post(endpoints.auth.register, data);
  },

  logout() {
    localStorage.clear();
  }
};