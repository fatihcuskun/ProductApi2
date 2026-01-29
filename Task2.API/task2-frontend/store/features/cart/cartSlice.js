import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};

type CartItem = Product & { quantity: number };

type CartState = {
    items: CartItem[];
};

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            const existing = state.items.find((x) => x.id === action.payload.id);
            if (existing) existing.quantity += 1;
            else state.items.push({ ...action.payload, quantity: 1 });
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((x) => x.id !== action.payload);
        },
        clearCart: (state) => {
            state.items = [];
        },
    },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
