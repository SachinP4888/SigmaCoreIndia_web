import { useEffect, useState } from "react";
import { getIotOverview } from "../../../services/iotService";
import { Download, FileText, RefreshCw } from "lucide-react";

const fmt = (d) => (d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "medium" }) : "—");

function Logs() {
    const [events, setEvents] = useState([]);
    const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
    const [uid, setUid] = useState("");
    const [category, setCategory] = useState("");
    const [severity, setSeverity] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = async (targetPage = page, refresh = false) => {
        setLoading(true);
        setError("");
        try {
            const res = await getIotOverview({
                uid: uid.trim(),
                category,
                severity,
                from: fromDate ? new Date(fromDate).toISOString() : "",
                to: toDate ? new Date(toDate + "T23:59:59").toISOString() : "",
                page: targetPage,
                limit: 100,
                refresh: refresh ? "1" : "",
            });
            setEvents(res.events || []);
            setPagination(res.pagination || { total: (res.events || []).length, page: targetPage, totalPages: 1 });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { setPage(1); load(1, false); }, [category, severity]);

    const saveFile = (text, mime, ext) => {
        const blob = new Blob([text], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sigmacore-logs-" + new Date().toISOString().slice(0, 10) + "." + ext;
        a.click();
        URL.revokeObjectURL(url);
    };

    const downloadTxt = () => {
        const lines = [
            "SIGMACORE INDIA — IOT DEVICE & SYSTEM LOGS (" + new Date().toLocaleString("en-IN") + ")",
            "Exported: " + events.length + " | Total Available: " + (pagination.total || events.length),
            "====================================================================",
        ];
        events.forEach((e, i) => {
            lines.push(
                "#" + (i + 1) + " | " + (e.created || "") + " | [" + (e.severity || "INFO") + "] [" + (e.category || "DEVICE") + "] " + (e.eventType || ""),
                "Device   : " + (e.device?.uid || e.metadata?.uid || "N/A") + " (" + (e.device?.model || "N/A") + ") | DeviceID: " + (e.deviceId || "N/A"),
                "Source   : " + (e.metadata?.source || "N/A") + " | EventID: " + (e.id || "N/A"),
                "Message  : " + (e.message || ""),
                "Metadata : " + JSON.stringify(e.metadata || {}),
                "--------------------------------------------------------------------"
            );
        });
        saveFile(lines.join("\n"), "text/plain;charset=utf-8;", "txt");
    };

    const downloadCsv = () => {
        const rows = [["Timestamp_UTC", "EventID", "DeviceID", "UID", "Model", "Category", "Severity", "EventType", "Source", "Message", "Metadata"]];
        events.forEach((e) => {
            rows.push([
                e.created || "", e.id || "", e.deviceId || "", e.device?.uid || e.metadata?.uid || "",
                e.device?.model || "", e.category || "", e.severity || "", e.eventType || "",
                e.metadata?.source || "", String(e.message || "").replace(/"/g, '""'),
                JSON.stringify(e.metadata || {}).replace(/"/g, '""'),
            ]);
        });
        saveFile(rows.map((r) => r.map((v) => '"' + v + '"').join(",")).join("\n"), "text/csv;charset=utf-8;", "csv");
    };

    return (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <div>
                    <h3 style={{ margin: 0 }}>Device &amp; System Logs ({pagination.total ?? events.length} total)</h3>
                    <small style={{ color: "#64748b" }}>Showing up to 100 detailed records per page with metadata</small>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <button type="button" onClick={() => load(page, true)} className="btn btn-outline"><RefreshCw size={14} /> Refresh</button>
                    <button type="button" onClick={downloadTxt} disabled={!events.length} className="btn btn-primary"><FileText size={14} /> Download TXT</button>
                    <button type="button" onClick={downloadCsv} disabled={!events.length} className="btn btn-outline"><Download size={14} /> Download CSV</button>
                </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
                <input value={uid} onChange={(e) => setUid(e.target.value)} placeholder="Device UID..." />
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">All Categories</option>
                    <option value="DEVICE">DEVICE</option>
                    <option value="MQTT">MQTT</option>
                    <option value="FIRMWARE">FIRMWARE</option>
                    <option value="SERVER">SERVER</option>
                </select>
                <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
                    <option value="">All Severities</option>
                    <option value="INFO">INFO</option>
                    <option value="WARNING">WARNING</option>
                    <option value="ERROR">ERROR</option>
                    <option value="CRITICAL">CRITICAL</option>
                </select>
                <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                <button type="button" onClick={() => { setPage(1); load(1, true); }} className="btn btn-outline">Filter</button>
            </div>

            {error && <p style={{ color: "#dc2626" }}>{error}</p>}
            {loading ? <p>Loading logs...</p> : (
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b" }}>
                                <th>Time</th>
                                <th>Device</th>
                                <th>Category</th>
                                <th>Severity</th>
                                <th>Event &amp; Source</th>
                                <th>Message &amp; Metadata</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map((e) => (
                                <tr key={e.id} style={{ borderBottom: "1px solid #f1f5f9", verticalAlign: "top" }}>
                                    <td style={{ whiteSpace: "nowrap" }}>{fmt(e.created)}</td>
                                    <td><strong>{e.device?.uid || e.metadata?.uid || "—"}</strong><br /><small>{e.device?.model || ""}</small></td>
                                    <td>{e.category}</td>
                                    <td style={{ fontWeight: 700, color: e.severity === "ERROR" || e.severity === "CRITICAL" ? "#dc2626" : "#0284c7" }}>{e.severity}</td>
                                    <td><strong>{e.eventType}</strong><br /><small>{e.metadata?.source || ""}</small></td>
                                    <td>
                                        <div>{e.message}</div>
                                        {e.metadata && <code style={{ fontSize: "0.75rem", color: "#475569" }}>{JSON.stringify(e.metadata)}</code>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {pagination.totalPages > 1 && (
                <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", alignItems: "center", marginTop: "14px" }}>
                    <button type="button" disabled={page <= 1} onClick={() => { const p = page - 1; setPage(p); load(p, false); }} className="btn btn-outline">Previous</button>
                    <span>Page {page} of {pagination.totalPages}</span>
                    <button type="button" disabled={page >= pagination.totalPages} onClick={() => { const p = page + 1; setPage(p); load(p, false); }} className="btn btn-outline">Next</button>
                </div>
            )}
        </div>
    );
}

export default Logs;
