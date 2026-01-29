"use client";

import { useEffect, useState } from "react";

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};

export default function Home() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("API isteği başarısız");
                }
                return res.json();
            })
            .then((data) => setProducts(data))
            .catch((err) => console.error("Fetch hatası:", err));
    }, []);

    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Ürünler</h1>

            <ul className="space-y-2">
                {products.map((p) => (
                    <li key={p.id} className="border p-3 rounded">
                        <div className="font-semibold">{p.name}</div>
                        <div>{p.category}</div>
                        <div>{p.price} ₺</div>
                    </li>
                ))}
            </ul>
        </main>
    );
}
