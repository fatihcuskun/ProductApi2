"use client";

import { useEffect, useState } from "react";

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};

export default function AddProduct() {
    const [products, setProducts] = useState<Product[]>([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState<number>(0);
    const [category, setCategory] = useState("");

    const apiUrl = "http://localhost:5171/api/products";

    // Sayfa ilk açıldığında listeyi yükle
    useEffect(() => {
        fetch(apiUrl)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Yükleme hatası:", err));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            // 1. Ürünü Ekle
            const res = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name,
                    price: Number(price),
                    category: category
                }),
            });

            if (res.ok) {
                alert("Ürün başarıyla eklendi!");

                // 2. Formu Temizle
                setName("");
                setPrice(0);
                setCategory("");

                // 3. Listeyi Hemen Güncelle (Fonksiyon çağırmadan direkt fetch)
                const refreshRes = await fetch(apiUrl);
                const updatedData = await refreshRes.json();
                setProducts(updatedData);
            } else {
                alert("Ekleme başarısız! Kod: " + res.status);
            }
        } catch (err) {
            alert("Bağlantı hatası oluştu!");
        }
    };

    return (
        <main className="p-8 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-indigo-700 underline">Ürün Ekleme Sayfası</h1>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
                <div className="flex flex-col gap-4">
                    <input className="p-2 border rounded" placeholder="Ürün Adı" value={name} onChange={(e) => setName(e.target.value)} required />
                    <input className="p-2 border rounded" placeholder="Kategori" value={category} onChange={(e) => setCategory(e.target.value)} required />
                    <input className="p-2 border rounded" type="number" placeholder="Fiyat" value={price || ""} onChange={(e) => setPrice(Number(e.target.value))} required />
                    <button type="submit" className="bg-green-600 text-white p-3 rounded-md font-bold hover:bg-green-700 transition-all">
                        Kaydet ve Listeyi Güncelle
                    </button>
                </div>
            </form>

            <div className="space-y-2">
                <h2 className="text-lg font-bold text-gray-700 uppercase tracking-wider">Mevcut Ürünler</h2>
                {products.length > 0 ? products.map((p) => (
                    <div key={p.id} className="flex justify-between p-3 bg-gray-50 border rounded-lg hover:shadow-sm transition-shadow">
                        <span className="font-medium">{p.name} ({p.category})</span>
                        <span className="text-green-700 font-bold">{p.price} ₺</span>
                    </div>
                )) : <p className="text-gray-400 italic">Yükleniyor veya ürün yok...</p>}
            </div>
        </main>
    );
}