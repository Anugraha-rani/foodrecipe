import { configureStore } from "@reduxjs/toolkit";
import itemSlice from './slices/itemSlice'
import favouriteSlice from './slices/favouriteSlice'
import recipeSlice from './slices/recipeSlice'

const foodStore=configureStore({
    reducer:{
        itemReducer:itemSlice,
        favouriteReducer:favouriteSlice,
        recipeReducer:recipeSlice
    }
})
export default foodStore