import { configureStore } from "@reduxjs/toolkit";
import product_slice from"./slice/productSlice"
const store = configureStore({  
    reducer:{
        products : product_slice
    }
})
export default store