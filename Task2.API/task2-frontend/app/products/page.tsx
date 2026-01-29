"use client";

import * as React from "react";
import Link from "next/link";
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

    // güvenli id
    const id = React.useMemo(() => {
        const raw = (params as any)?.id;
        return Array.isArray(raw) ? raw[0] : raw;
    }, [params]);

    const [product, setProduct] = React.useState<Product | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string>("");

    React.useEffect(() => {
        if (!id) {
            setLoading(false);
            setProduct(null);
            setError("Geçersiz ürün id");
            return;
        }

        setLoading(true);
        setError("");

        fetch(`${apiUrl}/${id}`, { cache: "no-store" })
            .then((res) => {
                if (!res.ok) throw new Error("Ürün bulunamadı");
                return res.json();
            })
            .then((data: Product) => setProduct(data))
            .catch((err) => {
                console.error(err);
                setProduct(null);

                // tarayıcı Failed to fetch -> genelde CORS/port/https
                const msg =
                    err?.message === "Failed to fetch"
                        ? "API'ye erişilemedi (CORS/port/https kontrol et)."
                        : err?.message || "Bir hata oluştu";
                setError(msg);
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="p-10">Yükleniyor...</div>;

    if (!product) {
        return (
            <div className="container mx-auto p-6">
                <div className="bg-white border rounded-xl p-5">
                    <h1 className="text-xl font-bold text-red-600">Ürün bulunamadı</h1>
                    {error && <p className="mt-2 text-sm text-gray-600">{error}</p>}

                    <div className="mt-4 flex gap-3">
                        <Link href="/products" className="underline text-indigo-600">
                            Ürün listesine dön
                        </Link>
                        <a href="/cart" className="underline text-indigo-600">
                            Sepete Git
                        </a>
                    </div>

                    <p className="mt-3 text-xs text-gray-400 break-all">
                        Denenen istek: {apiUrl}/{id}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6">
            <div className="mb-6 flex items-center justify-between">
                <Link href="/products" className="underline text-indigo-600">
                    ← Ürün listesine dön
                </Link>
                <a href="/cart" className="underline text-indigo-600">
                    Sepete Git
                </a>
            </div>

            <div className="border rounded-xl p-6 shadow-sm bg-white">
                <div className="h-40 bg-blue-50 rounded-lg mb-6 flex items-center justify-center text-blue-300 font-bold uppercase text-sm">
                    {product.category}
                </div>

                <div className="flex justify-between items-start gap-4">
                    <div>
                        <p className="text-gray-400 text-sm italic">{product.category}</p>
                        <h1 className="text-3xl font-extrabold text-gray-800 mt-1">
                            {product.name}
                        </h1>
                    </div>

                    <div className="text-2xl font-black text-blue-600 whitespace-nowrap">
                        {product.price} TL
                    </div>
                </div>

                <p className="text-gray-500 mt-5 leading-relaxed">
                    Bu ürün en yüksek kalite standartlarında üretilmiştir.
                </p>

                <div className="mt-6">
                    <AddToCartButton product={product} />
                </div>
            </div>
        </div>
    );
}
