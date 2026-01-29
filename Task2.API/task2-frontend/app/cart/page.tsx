"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import {
    increaseQty,
    decreaseQty,
    clearCart,
} from "../../store/features/cart/cartSlice";

export default function CartPage() {
    const dispatch = useDispatch();
    const items = useSelector((state: RootState) => state.cart.items);

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold mb-6">Sepet</h1>

            {items.length === 0 ? (
                <p>Sepet boş</p>
            ) : (
                <>
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="border p-4 mb-3 flex justify-between items-center"
                        >
                            <div>
                                {item.name} — {item.price} ₺
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    className="px-3 py-1 border rounded text-lg font-bold"
                                    onClick={() => dispatch(decreaseQty(item.id))}
                                >
                                    -
                                </button>

                                <span className="text-lg font-semibold">x{item.quantity}</span>

                                <button
                                    className="px-3 py-1 border rounded text-lg font-bold"
                                    onClick={() => dispatch(increaseQty(item.id))}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="mt-6 flex justify-between items-center">
                        <button
                            className="px-4 py-2 border rounded"
                            onClick={() => dispatch(clearCart())}
                        >
                            Sepeti Temizle
                        </button>

                        <div className="text-xl font-bold">Toplam: {total} ₺</div>
                    </div>
                </>
            )}
        </div>
    );
}
