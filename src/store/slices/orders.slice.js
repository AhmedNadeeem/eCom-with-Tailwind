import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: []
}

export const ordersSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {
        // Functions
    }
})

export const {} = ordersSlice.actions
export default ordersSlice.reducer

/*
Orders Structure:
    [
        {
            uId: "userId",
            pId: ["pOneId", "pTwoId", "pThreeId", "pFourId"],
            date: "2-sep-2025 :)",
            cost: 9,999,
            status: "Pending, Paid, Shipped, Delivered, Cancelled",
            shippingAddress: {
                "street": "123 Main St",
                "city": "Sialkot",
                "country": "Pakistan",
                "zip": "51310"
            },
            "paymentMethod": "Cash on delivery or Stripe later"
            "createdAt": "2025-09-02T10:10:00Z",
            "updatedAt": "2025-09-06T10:10:00Z"
        }, 
    ]
*/