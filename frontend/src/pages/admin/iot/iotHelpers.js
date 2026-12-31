export const fmtDate = (d) =>
    d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—";

export const dayLabel = (d) => {
    if (!d) return "Unknown Date";
    const dt = new Date(d);
    const now = new Date();
    if (dt.toDateString() === now.toDateString()) return "Today";
    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    if (dt.toDateString() === yest.toDateString()) return "Yesterday";
    return dt.toLocaleDateString("en-IN", { dateStyle: "medium" });
};

export function filterAndSortIot(data, { view, chip, search, dateFrom, dateTo, sort }) {
    const q = search.trim().toLowerCase();
    const fromTs = dateFrom ? new Date(dateFrom + "T00:00:00").getTime() : null;
    const toTs = dateTo ? new Date(dateTo + "T23:59:59").getTime() : null;

    if (view === "devices") {
        return (data.devices || [])
            .filter((d) => {
                const owners = d.owners || [];
                const ts = d.created ? new Date(d.created).getTime() : 0;
                if (fromTs && ts < fromTs) return false;
                if (toTs && ts > toTs) return false;
                if ((chip === "with_devices" || chip === "owners") && !owners.some((o) => o.role === "OWNER")) return false;
                if (chip === "shared" && !owners.some((o) => o.role === "SHARED")) return false;
                if (chip === "unlinked" && owners.length > 0) return false;
                if (!q) return true;
                const ownerStr = owners.map((o) => o.name + " " + o.email).join(" ");
                return (d.uid + " " + d.model + " " + fmtDate(d.created) + " " + ownerStr).toLowerCase().includes(q);
            })
            .sort((a, b) =>
                sort === "most_devices"
                    ? (b.owners?.length || 0) - (a.owners?.length || 0)
                    : sort === "oldest"
                    ? new Date(a.created) - new Date(b.created)
                    : new Date(b.created) - new Date(a.created)
            );
    }

    return (data.appUsers || [])
        .filter((u) => {
            const devs = u.linkedDevices || [];
            const ts = u.createdAt ? new Date(u.createdAt).getTime() : 0;
            if (fromTs && ts < fromTs) return false;
            if (toTs && ts > toTs) return false;
            if (chip === "with_devices" && devs.length === 0) return false;
            if (chip === "owners" && !devs.some((d) => d.role === "OWNER")) return false;
            if (chip === "shared" && !devs.some((d) => d.role === "SHARED")) return false;
            if (chip === "unlinked" && devs.length > 0) return false;
            if (!q) return true;
            const devStr = devs.map((d) => d.uid + " " + d.model + " " + d.role).join(" ");
            return (u.id + " " + u.name + " " + u.email + " " + fmtDate(u.createdAt) + " " + devStr).toLowerCase().includes(q);
        })
        .sort((a, b) => {
            if (sort === "oldest") return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
            if (sort === "most_devices") return (b.deviceCount || 0) - (a.deviceCount || 0);
            if (sort === "recent_login") return new Date(b.lastLoginAt || 0) - new Date(a.lastLoginAt || 0);
            if (sort === "az") return String(a.name).localeCompare(String(b.name));
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        });
}

export function exportDirectoryCsv(items, view) {
    const rows =
        view === "devices"
            ? [["Index", "UID", "Model", "Status", "Registered", "TotalUsers", "OwnersAndShared"]]
            : [["Index", "UserID", "Name", "Email", "RegisteredDate", "LastLogin", "DeviceCount", "LinkedDevices"]];

    items.forEach((item, idx) => {
        if (view === "devices") {
            const users = (item.owners || []).map((o) => o.name + " <" + o.email + "> (" + o.role + ")").join("; ");
            rows.push([idx + 1, item.uid, item.model, item.status, fmtDate(item.created), (item.owners || []).length, users]);
        } else {
            const devs = (item.linkedDevices || []).map((d) => d.uid + " (" + d.role + ")").join("; ");
            rows.push([idx + 1, item.id, item.name, item.email, fmtDate(item.createdAt), fmtDate(item.lastLoginAt), item.deviceCount, devs]);
        }
    });

    const csv = rows.map((r) => r.map((v) => '"' + String(v ?? "").replace(/"/g, '""') + '"').join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    a.download = "sigmacore-" + view + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    a.click();
}
