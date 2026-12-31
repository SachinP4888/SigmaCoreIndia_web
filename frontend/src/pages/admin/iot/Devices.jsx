import { useEffect, useState } from "react";
import { getIotOverview, getIotDeviceDetails } from "../../../services/iotService";
import { RefreshCw, FileText, Download, X } from "lucide-react";

const fmt = (d) => (d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—");

function Devices() {
    const [data, setData] = useState({ stats: {}, devices: [], events: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [selected, setSelected] = useState(null);
    const [tab, setTab] = useState("events");

    const load = async (refresh = false) => {
        setLoading(true);
        setError("");
        try {
            setData(await getIotOverview({ limit: 100, refresh: refresh ? "1" : "" }));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(false); }, []);

    const openDevice = async (uid) => {
        try {
            setTab("events");
            setSelected(await getIotDeviceDetails(uid));
        } catch (err) {
            setError(err.message);
        }
    };

    const exportLogs = (logs, label, ext) => {
        const fname = "sigmacore-" + label + "-logs-" + new Date().toISOString().slice(0, 10) + "." + ext;
        let text = "";
        if (ext === "txt") {
            text = ["SIGMACORE INDIA — " + label.toUpperCase() + " LOGS (" + logs.length + " records)", "===================================================================="]
                .concat(logs.map((e, i) => `#${i + 1} | ${fmt(e.created)} | ${e.device?.uid || e.metadata?.uid || label} | [${e.severity}] ${e.eventType} — ${e.message}`))
                .join("\n");
        } else {
            const rows = [["Time", "UID", "Category", "Severity", "EventType", "Source", "Message"]];
            logs.forEach((e) => rows.push([fmt(e.created), e.device?.uid || e.metadata?.uid || label, e.category || "", e.severity || "", e.eventType || "", e.metadata?.source || "", String(e.message || "").replace(/"/g, '""')]));
            text = rows.map((r) => r.map((v) => '"' + v + '"').join(",")).join("\n");
        }
        const blob = new Blob([text], { type: ext === "txt" ? "text/plain;charset=utf-8;" : "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fname;
        a.click();
        URL.revokeObjectURL(url);
    };

    const list = (data.devices || []).filter((d) => {
        const q = search.toLowerCase();
        const ownerHit = (d.owners || []).some((o) => String(o.name + o.email).toLowerCase().includes(q));
        const okQ = !q || ownerHit || String(d.uid + d.model).toLowerCase().includes(q);
        const okS = status === "all" || String(d.status).toLowerCase() === status;
        return okQ && okS;
    });

    const s = data.stats || {};
    const card = { background: "#fff", padding: "18px", borderRadius: "12px", border: "1px solid #e2e8f0" };

    return (
        <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "14px" }}>
                <div style={card}><span>Total Devices</span><h2>{s.totalDevices ?? 0}</h2></div>
                <div style={card}><span>Online</span><h2 style={{ color: "#16a34a" }}>{s.onlineDevices ?? 0}</h2></div>
                <div style={card}><span>Offline</span><h2 style={{ color: "#dc2626" }}>{s.offlineDevices ?? 0}</h2></div>
                <div style={card}><span>Total Logs</span><h2>{s.totalEvents ?? 0}</h2></div>
            </div>

            <div style={card}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "space-between", marginBottom: "14px" }}>
                    <h3 style={{ margin: 0 }}>Hardware Fleet &amp; Logs</h3>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search UID, model or owner..." />
                        <select value={status} onChange={(e) => setStatus(e.target.value)}><option value="all">All Status</option><option value="online">Online</option><option value="offline">Offline</option></select>
                        <button type="button" onClick={() => load(true)} className="btn btn-outline"><RefreshCw size={14} /> Refresh</button>
                        <button type="button" onClick={() => exportLogs(data.events || [], "all-devices", "txt")} className="btn btn-primary"><FileText size={14} /> Export All TXT</button>
                        <button type="button" onClick={() => exportLogs(data.events || [], "all-devices", "csv")} className="btn btn-outline"><Download size={14} /> CSV</button>
                    </div>
                </div>

                {error && <p style={{ color: "#dc2626" }}>{error}</p>}
                {loading ? <p>Loading devices...</p> : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                            <thead><tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b" }}><th>UID</th><th>Model / FW</th><th>Owner</th><th>Registered</th><th>Last Seen</th><th>Status</th><th>Logs &amp; Info</th></tr></thead>
                            <tbody>
                                {list.map((d) => {
                                    const on = String(d.status).toLowerCase() === "online";
                                    const primary = (d.owners || [])[0];
                                    return (
                                        <tr key={d.uid} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                            <td style={{ fontWeight: 700, fontFamily: "monospace" }}>{d.uid}</td>
                                            <td>{d.model} <small>({d.hw} / v{d.fw})</small></td>
                                            <td>{primary ? <>{primary.name}<br /><small>{primary.email}</small></> : <span style={{ color: "#94a3b8" }}>Unassigned</span>}</td>
                                            <td>{fmt(d.created)}</td>
                                            <td>{fmt(d.last_com)}</td>
                                            <td style={{ color: on ? "#16a34a" : "#dc2626", fontWeight: 600 }}>{on ? "Online" : "Offline"}</td>
                                            <td><button type="button" onClick={() => openDevice(d.uid)} style={{ color: "#2563eb", fontWeight: 600 }}>Open Logs</button></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {selected && (
                <div style={{ ...card, border: "2px solid #2563eb" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "10px" }}>
                        <strong>{selected.device?.uid} — {selected.device?.model}</strong>
                        <div style={{ display: "flex", gap: "8px" }}>
                            <button type="button" onClick={() => exportLogs(selected.events || [], selected.device?.uid || "device", "txt")} className="btn btn-primary"><FileText size={14} /> Download TXT</button>
                            <button type="button" onClick={() => exportLogs(selected.events || [], selected.device?.uid || "device", "csv")} className="btn btn-outline"><Download size={14} /> CSV</button>
                            <button type="button" onClick={() => setSelected(null)}><X size={18} /></button>
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
                        {["events", "owners", "topics", "connections", "errors"].map((t) => (
                            <button key={t} type="button" onClick={() => setTab(t)} className={tab === t ? "btn btn-primary" : "btn btn-outline"}>{t.toUpperCase()} ({(selected[t] || []).length})</button>
                        ))}
                    </div>
                    <div style={{ display: "grid", gap: "6px", maxHeight: "340px", overflowY: "auto" }}>
                        {(selected[tab] || []).map((item, i) => (
                            <div key={item.id || i} style={{ padding: "8px 10px", background: "#f8fafc", borderRadius: "6px", fontSize: "0.84rem" }}>
                                {tab === "owners" ? `${item.user?.name || item.name || "User"} (${item.user?.email || item.email || "—"}) — ${item.relationship_type || item.role || "OWNER"}` :
                                 tab === "topics" ? (item.topic || JSON.stringify(item)) :
                                 `${fmt(item.created || item.createdAt)} | [${item.eventType || item.status || tab.toUpperCase()}] ${item.message || ""}`}
                            </div>
                        ))}
                        {!(selected[tab] || []).length && <p style={{ color: "#64748b", margin: 0 }}>No {tab} records found.</p>}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Devices;
