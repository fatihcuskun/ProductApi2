"use client";

import React, { useEffect, useState } from "react";
import UpdateProduct from "./UpdateProduct"; // Aynı klasörden import

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};

const apiUrl = "http://localhost:5171/api/products";

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState<number | "">("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token"); // JWT buradan alınacak

    // Ürünleri fetch et
    const fetchProducts = async () => {
        try {
            const res = await fetch(apiUrl, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data: Product[] = await res.json();
            setProducts(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Yeni ürün ekle
    const handleCreate = async () => {
        if (!name || !price || !category) return alert("Tüm alanları doldurun!");
        try {
            const res = await fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ name, price, category }),
            });
            if (!res.ok) throw new Error("Ürün eklenemedi");
            setName("");
            setPrice("");
            setCategory("");
            fetchProducts();
        } catch (err) {
            console.error(err);
        }
    };

    // Ürün sil
    const handleDelete = async (id: string) => {
        if (!confirm("Silmek istediğine emin misin?")) return;
        try {
            const res = await fetch(`${apiUrl}/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error("Ürün silinemedi");
            fetchProducts();
        } catch (err) {
            console.error(err);
        }
    };

    // Ürün güncelle
    const handleUpdate = async (updated: Product) => {
        try {
            const res = await fetch(`${apiUrl}/${updated.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(updated),
            });
            if (!res.ok) throw new Error("Güncelleme başarısız");
            fetchProducts();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Admin - Ürünler</h1>

            {/* Form */}
            <div className="mb-6 border rounded-xl p-6 bg-white shadow-sm flex flex-col md:flex-row gap-4">
                <input
                    className="border rounded px-3 py-2 flex-1"
                    placeholder="Ürün Adı"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    className="border rounded px-3 py-2 flex-1"
                    placeholder="Fiyat"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                />
                <input
                    className="border rounded px-3 py-2 flex-1"
                    placeholder="Kategori"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />
                <button
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                    onClick={handleCreate}
                >
                    Ürün Ekle
                </button>
            </div>

            {/* Ürün Listesi */}
            {loading ? (
                <p>Yükleniyor...</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((p) => (
                        <div
                            key={p.id}
                            className="border rounded-xl p-5 shadow-sm hover:shadow-lg transition bg-white"
                        >
                            <h2 className="font-bold">{p.name}</h2>
                            <p>Fiyat: {p.price} ₺</p>
                            <p>Kategori: {p.category}</p>

                            {/* Güncelleme komponenti */}
                            <UpdateProduct product={p} onUpdate={handleUpdate} />

                            <button
                                className="mt-2 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition"
                                onClick={() => handleDelete(p.id)}
                            >
                                Sil
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
