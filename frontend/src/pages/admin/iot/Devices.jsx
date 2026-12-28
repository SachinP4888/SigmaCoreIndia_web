import { useEffect, useState } from "react";
import { getIotOverview, getIotDeviceDetails } from "../../../services/iotService";
import { RefreshCw, X } from "lucide-react";

const fmt = (d) => (d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—");

function Devices() {
    const [data, setData] = useState({ stats: {}, devices: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [selected, setSelected] = useState(null);

    const load = async () => {
        setLoading(true);
        setError("");
        try {
            setData(await getIotOverview({ limit: 50 }));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const openDevice = async (uid) => {
        try {
            setSelected(await getIotDeviceDetails(uid));
        } catch (err) {
            setError(err.message);
        }
    };

    const list = (data.devices || []).filter((d) => {
        const q = search.toLowerCase();
        const okQ = !q || String(d.uid).toLowerCase().includes(q) || String(d.model).toLowerCase().includes(q);
        const okS = status === "all" || String(d.status).toLowerCase() === status;
        return okQ && okS;
    });

    const s = data.stats || {};
    const card = { background: "#fff", padding: "20px", borderRadius: "12px", border: "1px solid #e2e8f0" };

    return (
        <div style={{ display: "grid", gap: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
                <div style={card}><span>Total Devices</span><h2>{s.totalDevices ?? 0}</h2></div>
                <div style={card}><span>Online</span><h2 style={{ color: "#16a34a" }}>{s.onlineDevices ?? 0}</h2></div>
                <div style={card}><span>Offline</span><h2 style={{ color: "#dc2626" }}>{s.offlineDevices ?? 0}</h2></div>
                <div style={card}><span>Total Events</span><h2>{s.totalEvents ?? 0}</h2></div>
            </div>

            <div style={card}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "space-between", marginBottom: "16px" }}>
                    <h3 style={{ margin: 0 }}>Registered Devices</h3>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search UID or Model..." style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
                        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1" }}>
                            <option value="all">All Status</option>
                            <option value="online">Online</option>
                            <option value="offline">Offline</option>
                        </select>
                        <button type="button" onClick={load} className="btn btn-outline" style={{ padding: "8px 12px" }}><RefreshCw size={15} /> Refresh</button>
                    </div>
                </div>

                {error && <p style={{ color: "#dc2626" }}>{error}</p>}
                {loading ? <p>Loading devices...</p> : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                            <thead>
                                <tr style={{ borderBottom: "1px solid #e2e8f0", fontSize: "0.85rem", color: "#64748b" }}>
                                    <th style={{ padding: "10px" }}>UID</th>
                                    <th style={{ padding: "10px" }}>Model</th>
                                    <th style={{ padding: "10px" }}>HW / FW</th>
                                    <th style={{ padding: "10px" }}>Registered</th>
                                    <th style={{ padding: "10px" }}>Last Seen</th>
                                    <th style={{ padding: "10px" }}>Status</th>
                                    <th style={{ padding: "10px" }}>Logs</th>
                                </tr>
                            </thead>
                            <tbody>
                                {list.map((d) => {
                                    const on = String(d.status).toLowerCase() === "online";
                                    return (
                                        <tr key={d.uid} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                            <td style={{ padding: "10px", fontWeight: 700 }}>{d.uid}</td>
                                            <td style={{ padding: "10px" }}>{d.model}</td>
                                            <td style={{ padding: "10px" }}>{d.hw} / v{d.fw}</td>
                                            <td style={{ padding: "10px" }}>{fmt(d.created)}</td>
                                            <td style={{ padding: "10px" }}>{fmt(d.last_com)}</td>
                                            <td style={{ padding: "10px", color: on ? "#16a34a" : "#dc2626", fontWeight: 600 }}>{on ? "Online" : "Offline"}</td>
                                            <td style={{ padding: "10px" }}><button type="button" onClick={() => openDevice(d.uid)} style={{ color: "#2563eb", fontWeight: 600 }}>History</button></td>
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
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                        <strong>Device {selected.device?.uid} ({selected.device?.model})</strong>
                        <button type="button" onClick={() => setSelected(null)}><X size={18} /></button>
                    </div>
                    {(selected.events || []).map((ev) => (
                        <div key={ev.id} style={{ padding: "8px 0", borderBottom: "1px solid #f1f5f9", fontSize: "0.9rem" }}>
                            <strong>[{ev.eventType}]</strong> {ev.message} — <small>{fmt(ev.created)}</small>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Devices;
