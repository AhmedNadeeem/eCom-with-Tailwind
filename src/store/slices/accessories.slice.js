import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: []
}

export const accessoriesSlice = createSlice({
    name: "accessories",
    initialState,
    reducers: {
        // Functions
    }
})

export const {} = accessoriesSlice.actions
export default accessoriesSlice.reducer