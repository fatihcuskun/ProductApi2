"use client";

import React, { useState } from "react";

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};

type UpdateProductProps = {
    product: Product;
    onUpdate: (updated: Product) => void; // kesin çözüm
};

export default function UpdateProduct({ product, onUpdate }: UpdateProductProps) {
    const [name, setName] = useState(product.name);
    const [price, setPrice] = useState<number>(product.price);
    const [category, setCategory] = useState(product.category);

    const handleSubmit = () => {
        onUpdate({ ...product, name, price, category });
    };

    return (
        <div className="mt-4 border-t pt-3 flex flex-col gap-2">
            <input
                className="border rounded px-2 py-1"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ürün Adı"
            />
            <input
                className="border rounded px-2 py-1"
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="Fiyat"
            />
            <input
                className="border rounded px-2 py-1"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Kategori"
            />
            <button
                className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 transition"
                onClick={handleSubmit}
            >
                Güncelle
            </button>
        </div>
    );
}
