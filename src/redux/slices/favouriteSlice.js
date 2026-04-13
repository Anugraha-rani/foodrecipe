import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
    name:'favourite',
    initialState:[],
    reducers:{
       
        addToFavourites:(state,action)=>{
            state.push(action.payload)
        },
        
        removeFavourites:(state,action)=>{
          return state.filter(item=>item.id!=action.payload)
        }
    }
})
export const {addToFavourites,removeFavourites} = favouriteSlice.actions
export default favouriteSlice.reducer