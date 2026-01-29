"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AddToCartButton from "../../../components/AddToCartButton";

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};

const apiUrl = "http://localhost:5171/api/products";

export default function ProductDetailPage() {
    const params = useParams();
    const id = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`${apiUrl}/${id}`);
                if (!res.ok) throw new Error("Ürün bulunamadı");
                const data: Product = await res.json();
                setProduct(data);
            } catch (err: unknown) {
                console.error(err);
                const message =
                    typeof err === "object" && err !== null && "message" in err
                        ? (err as { message: string }).message
                        : "Hata oluştu";
                setError(message);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="p-10">Yükleniyor...</div>;
    if (error) return <div className="p-10 text-red-500 font-bold">{error}</div>;
    if (!product) return <div className="p-10 text-red-500 font-bold">Ürün bulunamadı</div>;

    return (
        <main className="p-10 max-w-2xl mx-auto">
            <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-gray-100">
                <div className="h-64 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <h2 className="text-white text-6xl font-bold opacity-20 uppercase">{product.category}</h2>
                </div>

                <div className="p-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">{product.category}</span>
                            <h1 className="text-4xl font-extrabold text-gray-900 mt-1">{product.name}</h1>
                        </div>
                        <div className="text-3xl font-black text-green-600">{product.price} ₺</div>
                    </div>

                    <p className="text-gray-500 mt-6 leading-relaxed">
                        Bu ürün en yüksek kalite standartlarında üretilmiştir.
                    </p>

                    <AddToCartButton product={product} />

                    <a href="/cart" className="block mt-4 text-center underline text-indigo-600">Sepete Git</a>
                </div>
            </div>
        </main>
    );
}
