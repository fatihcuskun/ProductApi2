"use client";

import { useState } from "react";

export default function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleRegister = async () => {
        if (password !== confirmPassword) {
            setError("Şifreler uyuşmuyor");
            return;
        }

        try {
            const res = await fetch("http://localhost:5171/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                const data = await res.json();
                setError(data.message || "Kayıt başarısız");
                return;
            }

            setError("");
            alert("Kayıt başarılı! Giriş yapabilirsiniz.");
        } catch (err) {
            setError("Sunucuya bağlanılamıyor");
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 mt-10 bg-white rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Kayıt Ol</h1>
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
            <input
                type="password"
                placeholder="Şifreyi tekrar girin"
                className="border p-2 w-full mb-3"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
                onClick={handleRegister}
                className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
                Kayıt Ol
            </button>
            {error && <p className="text-red-500 mt-3">{error}</p>}
        </div>
    );
}
