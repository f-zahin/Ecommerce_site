import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getProduct = createAsyncThunk(
  "/product/getProduct",
  async ({ keyword, category }, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();

      if (keyword) params.append("keyword", keyword);
      if (category) params.append("category", category);

      const { data } = await axios.get(`/api/product/products?${params}`);
      return data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "An error occurred"
      );
    }
  }
);

export const getSingleProductDetial = createAsyncThunk(
  "/product/getSingleProduct",
  async (id, { rejectWithValue }) => {
    try {
      const link = `/api/product/product/${id}`;
      const { data } = await axios.get(link);
      return data;
    } catch (error) {
     return rejectWithValue(
  error.response?.data?.message || error.message || "Something went wrong"
);
    }
  },
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    productCounts: 0,
    loading: false,
    error: null,
    product: {},
  },
  reducers: {
    removeErrors: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        state.loading = false;
        console.log("Fullfilled action paylod", action.payload);
        state.products = action.payload.products;
      })
      .addCase(getProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.products = [];
      })

      .addCase(getSingleProductDetial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSingleProductDetial.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload.product;
      })
      .addCase(getSingleProductDetial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { removeErrors } = productSlice.actions;
export default productSlice.reducer;
