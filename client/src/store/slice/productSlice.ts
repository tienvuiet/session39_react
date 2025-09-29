import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Product } from "../../utils/types";
interface ProductState {
    products : Product[]
} 
const initialState : ProductState = {
    products:[]
}
export const getAllProduct = createAsyncThunk("getAllProduct", async () => {   
    try {
        const res = await axios.get("http://localhost:8080/products")
        return res.data
    } catch (error) {
        console.log("Error: ", error);
        
    }
});
const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => { 
    builder
    .addCase(getAllProduct.fulfilled, (state, action)=>{
        state.products = action.payload
    })
  },
});
export default productSlice.reducer