import { configureStore } from "@reduxjs/toolkit";
import productReducer from '../features/Product/ProductSlice.js'
import UserReducer from '../features/User/UserSlice.js';
import CartReducer from '../features/Cart/CartSlice.js';

export const store =configureStore({
    reducer:{
        product:productReducer,
        user:UserReducer,
        cart:CartReducer
    },
    devTools:false
})