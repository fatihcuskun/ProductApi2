"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "../store/features/cart/cartSlice";

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};

export default function AddToCartButton({ product }: { product: Product }) {
    const dispatch = useDispatch();

    const handleAdd = () => {
        console.log("Ürün sepete eklendi:", product); // tıklamayı konsolda göster
        dispatch(addToCart(product));
        alert(`${product.name} sepete eklendi!`); // kullanıcıya görsel bildirim
    };

    return (
        <button
            onClick={handleAdd}
            className="w-full mt-10 bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
        >
            Sepete Ekle (RTK)
        </button>
    );
}
