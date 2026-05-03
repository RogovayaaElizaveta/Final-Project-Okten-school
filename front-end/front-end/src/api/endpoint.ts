export const endpoints = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
  },

  establishments: {
    getAll: '/establishments',
    getById: (id: number) => `/establishments/${id}`,
    create: '/establishments',
  },

  reviews: {
    create: (id: number) => `/reviews/${id}`,
    getByEst: (id: number) => `/reviews/establishment/${id}`,
  },

  favorites: {
    add: '/favorites',
    remove: '/favorites',
    my: '/favorites/me',
  },

  pyachok: {
    getAll: '/pyachok',
    create: '/pyachok',
  },

  news: {
    getAll: '/news',
  }
};