const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const assetUrl = (path) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
};

// All talk with the backend goes through here.
async function request(url, method = "GET", body) {
    const isForm = body instanceof FormData;
    const res = await fetch(`${API_BASE}/api${url}`, {
        method,
        credentials: "include",
        headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
        body: body && !isForm ? JSON.stringify(body) : body,
    });
    const isJson = (res.headers.get("content-type") || "").includes("application/json");
    const data = isJson ? await res.json().catch(() => ({})) : {};
    if (!res.ok || !isJson) {
        if (res.status === 401 && !url.startsWith("/auth") && window.location.pathname.startsWith("/admin")) {
            window.location.assign("/admin/login");
        }
        throw Object.assign(new Error(data.error || "The server is not reachable."), { status: res.status || 503 });
    }
    return data;
}

export const api = {
    get: (url) => request(url),
    post: (url, body) => request(url, "POST", body || {}),
    put: (url, body) => request(url, "PUT", body),
    patch: (url, body) => request(url, "PATCH", body),
    delete: (url) => request(url, "DELETE"),
};

export const uploadFile = async (file) => {
    const form = new FormData();
    form.append("file", file);
    return (await api.post("/upload", form)).url;
};
