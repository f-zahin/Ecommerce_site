import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// add items to cart
export const addItemsToCart = createAsyncThunk(
  "cart/addItemsToCart",
  async ({ id, quantity }, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`/api/product/product/${id}`);
      console.log("items cart:  ", data);
      return {
        product: data.product._id,
        name: data.product.name,
        price: data.product.price,
        image: data.product.image[0].url,
        stock: data.product.stock,
        quantity,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "an Errors Occurred adding items to cart",
      );
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: JSON.parse(localStorage.getItem('cartItems')) ||[],
    loading: false,
    error: null,
    success: false,
    message: null,
  },
  reducers: {
    removeErrors: (state) => {
      state.error = null;
    },
    removeMessage: (state) => {
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    //Add items to cart
    builder
      .addCase(addItemsToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addItemsToCart.fulfilled, (state, action) => {
        const item = action.payload;
        const existingItem = state.cartItems.find(
          (i) => i.product === item.product,
        );
        if (existingItem) {
          existingItem.quantity = item.quantity;
          state.message = `Updated ${item.name} Item Quantity in Cart`;
        } else {
          state.cartItems.push(item);
          state.message = `${item.name} Item is added to Cart`;
        }
        state.loading = false;
        state.error = null;
        state.success = true;
        localStorage.setItem('cartItems',JSON.stringify(state.cartItems))
      })
      .addCase(addItemsToCart.rejected, (state) => {
        state.loading = false;
        state.error =
          action.payload?.message || "an Error occured adding cart item";
      });
  },
});

export const { removeErrors, removeMessage } = cartSlice.actions;
export default cartSlice.reducer;
