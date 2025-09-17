import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: []
}

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // Functions
    }
})

export const {} = cartSlice.actions
export default cartSlice.reducer

/*
Cart Structure:
    [
        {
            uId: "userId",
            pId: "productOneId",
        }, 
        {
            uId: "userId",
            pId: "productTwoId",
        }, 
        {
            uId: "userId",
            pId: "productThreeId",
        },
         {
            uId: "userId",
            pId: "productFourId",
        },
    ]
*/