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
    onUpdate: (updated: Product) => void;
};

export default function UpdateProduct({ product, onUpdate }: UpdateProductProps) {
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(product.name);
    const [price, setPrice] = useState(product.price);
    const [category, setCategory] = useState(product.category);

    const handleSave = () => {
        onUpdate({
            id: product.id,
            name,
            price,
            category,
        });
        setEditing(false);
    };

    if (!editing)
        return (
            <button
                className="mt-2 bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600 transition"
                onClick={() => setEditing(true)}
            >
                Düzenle
            </button>
        );

    return (
        <div className="flex flex-col gap-2 mt-2 border p-2 rounded">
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
            <div className="flex gap-2">
                <button
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                    onClick={handleSave}
                >
                    Kaydet
                </button>
                <button
                    className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 transition"
                    onClick={() => setEditing(false)}
                >
                    İptal
                </button>
            </div>
        </div>
    );
}
