import { useEffect, useState } from "react";
import { getIotOverview } from "../../../services/iotService";
import { Download, RefreshCw } from "lucide-react";

const fmt = (d) => (d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—");

function Logs() {
    const [events, setEvents] = useState([]);
    const [uid, setUid] = useState("");
    const [category, setCategory] = useState("");
    const [severity, setSeverity] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await getIotOverview({ uid: uid.trim(), category, severity, limit: 100 });
            setEvents(res.events || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, [category, severity]);

    const downloadCsv = () => {
        const rows = [["Timestamp", "UID", "Model", "Category", "Severity", "EventType", "Message"]];
        events.forEach((e) => {
            rows.push([
                e.created || "",
                e.device?.uid || e.metadata?.uid || "",
                e.device?.model || "",
                e.category || "",
                e.severity || "",
                e.eventType || "",
                String(e.message || "").replace(/"/g, '""'),
            ]);
        });
        const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sigmacore-iot-logs-" + new Date().toISOString().slice(0, 10) + ".csv";
        a.click();
        URL.revokeObjectURL(url);
    };

    const card = { background: "#fff", padding: "22px", borderRadius: "12px", border: "1px solid #e2e8f0" };

    return (
        <div style={card}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "space-between", marginBottom: "16px" }}>
                <h3 style={{ margin: 0 }}>Device & System Logs</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    <input value={uid} onChange={(e) => setUid(e.target.value)} placeholder="Filter by UID..." style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
                    <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1" }}>
                        <option value="">All Categories</option>
                        <option value="DEVICE">DEVICE</option>
                        <option value="MQTT">MQTT</option>
                        <option value="FIRMWARE">FIRMWARE</option>
                        <option value="SERVER">SERVER</option>
                    </select>
                    <select value={severity} onChange={(e) => setSeverity(e.target.value)} style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1" }}>
                        <option value="">All Severities</option>
                        <option value="INFO">INFO</option>
                        <option value="WARNING">WARNING</option>
                        <option value="ERROR">ERROR</option>
                        <option value="CRITICAL">CRITICAL</option>
                    </select>
                    <button type="button" onClick={load} className="btn btn-outline" style={{ padding: "8px 12px" }}><RefreshCw size={15} /> Apply</button>
                    <button type="button" onClick={downloadCsv} disabled={!events.length} className="btn btn-primary" style={{ padding: "8px 14px" }}><Download size={15} /> Download CSV</button>
                </div>
            </div>

            {error && <p style={{ color: "#dc2626" }}>{error}</p>}
            {loading ? <p>Loading logs...</p> : (
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid #e2e8f0", fontSize: "0.85rem", color: "#64748b" }}>
                                <th style={{ padding: "10px" }}>Time</th>
                                <th style={{ padding: "10px" }}>Device</th>
                                <th style={{ padding: "10px" }}>Category</th>
                                <th style={{ padding: "10px" }}>Severity</th>
                                <th style={{ padding: "10px" }}>Event</th>
                                <th style={{ padding: "10px" }}>Message</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map((e) => (
                                <tr key={e.id} style={{ borderBottom: "1px solid #f1f5f9", fontSize: "0.9rem" }}>
                                    <td style={{ padding: "10px" }}>{fmt(e.created)}</td>
                                    <td style={{ padding: "10px", fontWeight: 700 }}>{e.device?.uid || e.metadata?.uid || "—"}</td>
                                    <td style={{ padding: "10px" }}>{e.category}</td>
                                    <td style={{ padding: "10px", fontWeight: 600, color: e.severity === "ERROR" || e.severity === "CRITICAL" ? "#dc2626" : "#0284c7" }}>{e.severity}</td>
                                    <td style={{ padding: "10px" }}>{e.eventType}</td>
                                    <td style={{ padding: "10px" }}>{e.message}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Logs;
