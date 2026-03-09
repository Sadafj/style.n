import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/lib/api";

// Async thunk to fetch products from the API (uses Vite proxy /api -> server in dev)
export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  const res = await api.get('/api/products');
  return res.data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;
