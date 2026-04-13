import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";




export const getAllItems = createAsyncThunk("dishes/getAllItems",async()=>{
    const result =await axios.get("https://dummyjson.com/recipes")
    console.log(result.data)
    return result.data
})

const itemSlice=createSlice({
    name:"dishes",
    initialState:{
        loading:true,
        allItems:[],
        dummyAllItems:[],
        error:""
    },
    reducers:{
        searchItems:(state,action)=>{
            state.allItems =state.dummyAllItems.filter(item=>item.cuisine.toLowerCase().includes(action.payload.toLowerCase()))
        }

    },
    extraReducers:(builder)=>{
        builder.addCase(getAllItems.fulfilled,(state,action)=>{
             state.dummyAllItems = action.payload.recipes
            state.allItems = action.payload.recipes
            state.loading = false
            state.error=""
        })
        builder.addCase(getAllItems.pending,(state,action)=>{
            state.allItems = [] 
             state.dummyAllItems = [] 
            state.loading = true
            state.error=""
        })
        builder.addCase(getAllItems.rejected,(state,action)=>{
            state.allItems = []
             state.dummyAllItems = [] 
            state.loading = false
            state.error="API call failed"
        })
    }
})

export default itemSlice.reducer
export const {searchItems} = itemSlice.actions