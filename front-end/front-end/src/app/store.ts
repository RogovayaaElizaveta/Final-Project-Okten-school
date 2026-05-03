import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../modules/auth/auth.slice';
import establishmentReducer from '../modules/establishments/establishment.slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    establishments: establishmentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;