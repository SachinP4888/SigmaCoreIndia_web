import { Copy, Check, X } from "lucide-react";
import { fmtDate, dayLabel } from "./iotHelpers";

export function DeviceMatrixTable({ paged, startIndex }) {
    return (
        <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                    <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b" }}>
                        <th>#</th>
                        <th>Device UID</th>
                        <th>Status</th>
                        <th>Users</th>
                        <th>Primary Owner</th>
                        <th>Shared Users</th>
                        <th>Registered</th>
                    </tr>
                </thead>
                <tbody>
                    {paged.map((d, i) => {
                        const owners = (d.owners || []).filter((o) => o.role === "OWNER");
                        const shared = (d.owners || []).filter((o) => o.role !== "OWNER");
                        const on = String(d.status).toLowerCase() === "online";
                        return (
                            <tr key={d.uid} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                <td>{startIndex + i + 1}</td>
                                <td><strong style={{ fontFamily: "monospace" }}>{d.uid}</strong><br /><small>{d.model}</small></td>
                                <td style={{ color: on ? "#16a34a" : "#dc2626", fontWeight: 600 }}>{on ? "Online" : "Offline"}</td>
                                <td><strong>{(d.owners || []).length}</strong></td>
                                <td>{owners.length ? owners.map((o) => <div key={o.id}><strong>{o.name}</strong> <small>({o.email})</small></div>) : <span style={{ color: "#94a3b8" }}>None</span>}</td>
                                <td>{shared.length ? shared.map((o) => <div key={o.id}>{o.name} <small>({o.email})</small></div>) : <span style={{ color: "#94a3b8" }}>None</span>}</td>
                                <td>{fmtDate(d.created)}</td>
                            </tr>
                        );
                    })}
                    {!paged.length && <tr><td colSpan={7} style={{ textAlign: "center", padding: "16px", color: "#64748b" }}>No matching devices found.</td></tr>}
                </tbody>
            </table>
        </div>
    );
}

export function CustomerDirectoryTable({ paged, startIndex, view, copied, onCopy, onVerify }) {
    return (
        <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                    <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b" }}>
                        <th>#</th>
                        {view === "timeline" && <th>Date Group</th>}
                        <th>Customer &amp; Email</th>
                        <th>User ID</th>
                        <th>Registered</th>
                        <th>Last Login</th>
                        <th>Devices</th>
                        <th>Verify</th>
                    </tr>
                </thead>
                <tbody>
                    {paged.map((u, i) => (
                        <tr key={u.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                            <td>{startIndex + i + 1}</td>
                            {view === "timeline" && <td><span style={{ padding: "2px 8px", borderRadius: "6px", background: "#f1f5f9", fontWeight: 600, fontSize: "0.78rem" }}>{dayLabel(u.createdAt)}</span></td>}
                            <td><strong>{u.name}</strong><br /><small>{u.email || "—"}</small></td>
                            <td>
                                <button type="button" onClick={() => onCopy(u.id)} title={u.id}>
                                    {String(u.id).slice(0, 8)}... {copied === u.id ? <Check size={13} color="#16a34a" /> : <Copy size={13} />}
                                </button>
                            </td>
                            <td>{fmtDate(u.createdAt)}</td>
                            <td>{fmtDate(u.lastLoginAt)}</td>
                            <td>
                                {(u.linkedDevices || []).map((d) => (
                                    <span key={d.uid} style={{ display: "inline-block", margin: "2px 4px 2px 0", padding: "2px 8px", borderRadius: "999px", background: d.role === "OWNER" ? "#dbeafe" : "#fef3c7", color: d.role === "OWNER" ? "#1d4ed8" : "#b45309", fontSize: "0.75rem", fontWeight: 600 }}>
                                        {d.uid} ({d.role})
                                    </span>
                                ))}
                                {!(u.linkedDevices || []).length && <span style={{ color: "#94a3b8" }}>0 devices</span>}
                            </td>
                            <td><button type="button" onClick={() => onVerify(u)} style={{ color: "#2563eb", fontWeight: 600 }}>Inspect</button></td>
                        </tr>
                    ))}
                    {!paged.length && <tr><td colSpan={8} style={{ textAlign: "center", padding: "16px", color: "#64748b" }}>No matching customers found.</td></tr>}
                </tbody>
            </table>
        </div>
    );
}

export function CustomerInspectCard({ selected, onClose }) {
    if (!selected) return null;
    const u = selected.user || selected.fallback || {};
    return (
        <div style={{ background: "#fff", padding: "18px", borderRadius: "12px", border: "2px solid #2563eb" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <strong>Customer: {u.name} ({u.email})</strong>
                <button type="button" onClick={onClose}><X size={18} /></button>
            </div>
            <p style={{ margin: "0 0 10px", color: "#475569", fontSize: "0.84rem" }}>
                Full ID: <code>{u.id}</code> | Registered: <strong>{fmtDate(u.created_at || u.createdAt)}</strong> | Last Login: <strong>{fmtDate(u.last_login_at || u.lastLoginAt)}</strong>
            </p>
            {(selected.devices || []).map((d, i) => (
                <div key={d.uid || i} style={{ padding: "6px 10px", background: "#f8fafc", borderRadius: "6px", marginBottom: "4px", fontSize: "0.84rem" }}>
                    <strong>{d.uid || d.device?.uid}</strong> — {d.model || d.device?.model} | Role: <strong>{d.relationship_type || d.role || "OWNER"}</strong> | Added: {fmtDate(d.added_at || d.addedAt)}
                </div>
            ))}
        </div>
    );
}
