
import { createSlice } from "@reduxjs/toolkit";

const recipeSlice = createSlice({
  name: "recipes",
  initialState:[] ,
  reducers: {
    addRecipe: (state, action) => {
      state.push(action.payload);
    },
    deleteRecipe: (state, action) => {
      return state.filter(recipe => recipe.id !== action.payload);
    },

  },
});

export const { addRecipe,deleteRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;