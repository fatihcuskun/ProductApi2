export async function apiFetch(url: string, options: RequestInit = {}) {
    const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

    const headers: HeadersInit = {
        ...(options.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        "Content-Type": "application/json",
    };

    return fetch(url, { ...options, headers });
}
