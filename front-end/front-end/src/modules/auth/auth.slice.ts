import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from './auth.service';

export const login = createAsyncThunk(
  'auth/login',
  async (data: { email: string; password: string }) => {
    return await authService.login(data);
  }
);

const slice = createSlice({
  name: 'auth',
  initialState: {
    isAuth: false,
    loading: false,
  },
  reducers: {
    logout(state) {
      state.isAuth = false;
      localStorage.clear();
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state) => {
        state.loading = false;
        state.isAuth = true;
      }),
});

export const { logout } = slice.actions;
export default slice.reducer;