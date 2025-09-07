import { configureStore } from "@reduxjs/toolkit";
import productReducer from '../features/shopcart/productSlice'
import cartReducer from  '../features/shopcart/cartSlice'

 export const store = configureStore({
    reducer : {
        products : productReducer,
        cart:cartReducer
    }
})