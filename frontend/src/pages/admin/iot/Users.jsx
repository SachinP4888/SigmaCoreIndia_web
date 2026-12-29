import { useEffect, useState } from "react";
import { getIotOverview, getIotUserDetails } from "../../../services/iotService";
import { Users as UsersIcon, Cpu, Radio, Server, RefreshCw, Copy, Check, X } from "lucide-react";

const fmt = (d) => (d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—");

function Users() {
    const [data, setData] = useState({ stats: {}, appUsers: [], system: {} });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [copied, setCopied] = useState("");
    const [selected, setSelected] = useState(null);

    const load = async (refresh = false) => {
        setLoading(true);
        setError("");
        try {
            setData(await getIotOverview({ limit: 50, refresh: refresh ? "1" : "" }));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(false); }, []);

    const copyId = (id) => {
        navigator.clipboard?.writeText(id);
        setCopied(id);
        setTimeout(() => setCopied(""), 1500);
    };

    const verifyUser = async (u) => {
        try {
            const res = await getIotUserDetails(u.id);
            setSelected({ fallback: u, ...res });
        } catch (err) {
            setError(err.message);
        }
    };

    const stats = data.stats || {};
    const sys = data.system || {};
    const mqttOk = sys.mqtt?.connected === true || String(sys.mqtt?.status || "").toLowerCase() === "connected";
    const cpuVal = sys.metrics?.cpuUsage ?? sys.metrics?.cpu ?? sys.metrics?.load ?? "Active";

    const users = (data.appUsers || []).filter((u) => {
        const q = search.toLowerCase();
        const devMatch = (u.linkedDevices || []).some((d) => String(d.uid).toLowerCase().includes(q));
        return !q || devMatch ||
            String(u.id || "").toLowerCase().includes(q) ||
            String(u.name || "").toLowerCase().includes(q) ||
            String(u.email || "").toLowerCase().includes(q);
    });

    const card = { background: "#fff", padding: "18px", borderRadius: "12px", border: "1px solid #e2e8f0" };

    return (
        <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "14px" }}>
                <div style={card}><span>Registered Users <UsersIcon size={15} /></span><h2>{loading ? "..." : (stats.registeredUsers ?? 0)}</h2></div>
                <div style={card}><span>Device Links <Cpu size={15} /></span><h2>{loading ? "..." : (stats.totalOwnerships || stats.totalDevices || 0)}</h2></div>
                <div style={card}><span>MQTT Broker <Radio size={15} /></span><h2>{sys.mqtt ? (mqttOk ? "Connected" : (sys.mqtt.status || "Online")) : "Active"}</h2></div>
                <div style={card}><span>Oracle Server <Server size={15} /></span><h2>{typeof cpuVal === "number" ? cpuVal + "%" : String(cpuVal)}</h2></div>
            </div>

            <div style={card}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "space-between", marginBottom: "14px" }}>
                    <h3 style={{ margin: 0 }}>Customer &amp; Device Verification Directory</h3>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email, ID or UID..." />
                        <button type="button" onClick={() => load(true)} className="btn btn-outline"><RefreshCw size={14} /> Refresh</button>
                    </div>
                </div>

                {error && <p style={{ color: "#dc2626" }}>{error}</p>}
                {loading ? <p>Loading customer directory...</p> : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                            <thead>
                                <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b" }}>
                                    <th>Customer &amp; Email</th>
                                    <th>User ID</th>
                                    <th>Registered Date</th>
                                    <th>Last Login</th>
                                    <th>Linked Devices</th>
                                    <th>Verify</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                        <td><strong>{u.name}</strong><br /><small>{u.email || "—"}</small></td>
                                        <td>
                                            <button type="button" onClick={() => copyId(u.id)} title={u.id}>
                                                {String(u.id).slice(0, 8)}... {copied === u.id ? <Check size={13} /> : <Copy size={13} />}
                                            </button>
                                        </td>
                                        <td>{fmt(u.createdAt)}</td>
                                        <td>{fmt(u.lastLoginAt)}</td>
                                        <td>
                                            {(u.linkedDevices || []).map((d) => (
                                                <span key={d.uid} style={{ display: "inline-block", margin: "2px 4px 2px 0", padding: "2px 8px", borderRadius: "999px", background: "#eff6ff", color: "#1d4ed8", fontSize: "0.75rem", fontWeight: 600 }}>
                                                    {d.uid} ({d.role})
                                                </span>
                                            ))}
                                            {!(u.linkedDevices || []).length && <span style={{ color: "#94a3b8" }}>0 devices</span>}
                                        </td>
                                        <td><button type="button" onClick={() => verifyUser(u)} style={{ color: "#2563eb", fontWeight: 600 }}>Inspect</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {selected && (
                <div style={{ ...card, border: "2px solid #2563eb" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                        <strong>Customer: {selected.user?.name || selected.fallback?.name} ({selected.user?.email || selected.fallback?.email})</strong>
                        <button type="button" onClick={() => setSelected(null)}><X size={18} /></button>
                    </div>
                    <p style={{ margin: "0 0 10px", color: "#475569", fontSize: "0.85rem" }}>
                        ID: <code>{selected.user?.id || selected.fallback?.id}</code> | Registered: <strong>{fmt(selected.user?.created_at || selected.fallback?.createdAt)}</strong> | Last Login: <strong>{fmt(selected.user?.last_login_at || selected.fallback?.lastLoginAt)}</strong>
                    </p>
                    {(selected.devices || []).map((d, i) => (
                        <div key={d.uid || i} style={{ padding: "8px 10px", background: "#f8fafc", borderRadius: "6px", marginBottom: "6px", fontSize: "0.85rem" }}>
                            <strong>{d.uid || d.device?.uid}</strong> — {d.model || d.device?.model} | Role: <strong>{d.relationship_type || d.role || "OWNER"}</strong> | Added: {fmt(d.added_at || d.addedAt)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Users;
