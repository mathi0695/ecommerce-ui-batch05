import { createSlice } from "@reduxjs/toolkit";

const HomeSlice = createSlice({
    name:"home",
    initialState:{
        products:[{
            title:"hello world",
            price:"540383",
            image:"https://m.media-amazon.com/images/I/71FE1pTOd7L._SX679_.jpg"
        }],
    },

    reducers:{
        addProduct:(state,action)=>{
                return {...state,products:[...state.products,action.payload]}
        }
    }
})
export const {addProduct} = HomeSlice.actions
export default HomeSlice.reducer