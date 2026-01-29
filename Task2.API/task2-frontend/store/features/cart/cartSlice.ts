import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Task gereği ürün tipi
interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
}

// Sepetteki her bir öğenin tipi (ürün + adet)
interface CartItem extends Product {
    quantity: number;
}

// Başlangıç durumu
interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // Sepete ekleme
        addToCart: (state, action: PayloadAction<Product>) => {
            const existingItem = state.items.find(
                item => item.id === action.payload.id
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
        },

        // Sepetten tamamen çıkar
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                item => item.id !== action.payload
            );
        },

        // Adet artır
        increaseQty: (state, action: PayloadAction<string>) => {
            const item = state.items.find(
                item => item.id === action.payload
            );
            if (item) item.quantity += 1;
        },

        // Adet azalt (1 olursa sil)
        decreaseQty: (state, action: PayloadAction<string>) => {
            const item = state.items.find(
                item => item.id === action.payload
            );

            if (!item) return;

            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                state.items = state.items.filter(
                    x => x.id !== action.payload
                );
            }
        },

        // Sepeti temizle
        clearCart: (state) => {
            state.items = [];
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
