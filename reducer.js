import React, { useReducer } from "react";


export const initialState = { cart: [] };

// Reducer function
 export function reducer(state, action) {
    switch (action.type) {
        case "ADD":
            return { cart: [...state.cart, action.product] }

        case "REMOVE":
            return { cart: state.cart.filter((item) => item.id !== action.id) };

        case "CLEAR":
            return { cart: [] };

        default:
            return state;
    }
}