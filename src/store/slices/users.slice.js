import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: []
}

export const userlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        // Functions
    }
})

export const {} = userlice.actions
export default userlice.reducer

/*
User Structure:
    {
        "_id": "u123",
        "username": "ahmed123",
        "email": "ahmed@example.com",
        "password": "hashed_pw",
        "role": "user", // or "admin"
        "profile": {
            "phone": "+92-300-1234567",
            "address": {
                "street": "123 Main St",
                "city": "Sialkot",
                "country": "Pakistan",
                "zip": "51310"
            }
        },
        "wishlist": ["p101", "p102"],
        "createdAt": "2025-09-06T10:00:00Z",
        "updatedAt": "2025-09-06T10:00:00Z"
    }
*/