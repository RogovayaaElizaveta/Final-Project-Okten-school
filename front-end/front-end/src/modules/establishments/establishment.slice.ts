import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { establishmentService } from './establishment.service';

export const getEstablishments = createAsyncThunk(
  'establishments/getAll',
  async () => {
    return await establishmentService.getAll();
  }
);

const slice = createSlice({
  name: 'establishments',
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(getEstablishments.pending, (state) => {
        state.loading = true;
      })
      .addCase(getEstablishments.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      }),
});

export default slice.reducer;