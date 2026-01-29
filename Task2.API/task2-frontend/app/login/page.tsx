"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async () => {
        try {
            const res = await fetch("http://localhost:5171/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                const data = await res.json();
                setError(data.message || "Giriş başarısız");
                return;
            }

            const data = await res.json();
            localStorage.setItem("token", data.token); // JWT token'ı kaydet
            setError("");
            router.push("/products"); // login sonrası ürün sayfasına yönlendir
        } catch (err) {
            setError("Sunucuya bağlanılamıyor");
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 mt-10 bg-white rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Giriş Yap</h1>
            <input
                type="email"
                placeholder="Email"
                className="border p-2 w-full mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Şifre"
                className="border p-2 w-full mb-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button
                onClick={handleLogin}
                className="bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
                Giriş Yap
            </button>
            {error && <p className="text-red-500 mt-3">{error}</p>}
        </div>
    );
}
