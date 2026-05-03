import { Role } from '../enums/user-role.enum';

export const PERMISSIONS = {
  establishment: {
    create: [Role.USER, Role.OWNER, Role.ADMIN, Role.SUPER_ADMIN],
    update: [Role.OWNER, Role.ADMIN, Role.SUPER_ADMIN],
    delete: [Role.OWNER, Role.ADMIN, Role.SUPER_ADMIN],
    moderate: [Role.ADMIN, Role.SUPER_ADMIN]
  },

  review: {
    create: [Role.USER],
    delete: [Role.USER, Role.ADMIN, Role.SUPER_ADMIN]
  },

  favorite: {
    manage: [Role.USER]
  },

  news: {
    create: [Role.OWNER, Role.ADMIN, Role.SUPER_ADMIN],
    update: [Role.OWNER, Role.ADMIN, Role.SUPER_ADMIN],
    delete: [Role.OWNER, Role.ADMIN, Role.SUPER_ADMIN]
  },

  user: {
    manage: [Role.ADMIN, Role.SUPER_ADMIN]
  },

  complaint: {
    create: [Role.USER],
    manage: [Role.ADMIN, Role.SUPER_ADMIN]
  },

  pyachok: {
    create: [Role.USER],
    join: [Role.USER],
    manage: [Role.USER, Role.ADMIN, Role.SUPER_ADMIN]
  }
} as const;