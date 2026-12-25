// All talk with the backend goes through here.
async function request(url, method = "GET", body) {
    const isForm = body instanceof FormData;
    const res = await fetch(`/api${url}`, {
        method,
        headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
        body: body && !isForm ? JSON.stringify(body) : body,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        if (res.status === 401 && !url.startsWith("/auth") && window.location.pathname.startsWith("/admin")) {
            window.location.assign("/admin/login");
        }
        throw Object.assign(new Error(data.error || "The server is not reachable."), { status: res.status });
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
