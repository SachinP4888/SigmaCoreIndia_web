import { useEffect, useState } from "react";
import { getIotOverview } from "../../../services/iotService";
import { Download, FileText, RefreshCw, Cpu } from "lucide-react";

const fmt = (d) => (d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—");

function badgeStyle(type, sev) {
    if (sev === "ERROR" || sev === "CRITICAL") return { background: "#fee2e2", color: "#b91c1c" };
    if (String(type).includes("CONNECTED") && !String(type).includes("DIS")) return { background: "#dcfce7", color: "#15803d" };
    if (String(type).includes("DISCONNECTED")) return { background: "#fef3c7", color: "#b45309" };
    return { background: "#e0f2fe", color: "#0369a1" };
}

function Logs() {
    const [devices, setDevices] = useState([]);
    const [events, setEvents] = useState([]);
    const [selectedUid, setSelectedUid] = useState("");
    const [category, setCategory] = useState("");
    const [severity, setSeverity] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = async (uidVal = selectedUid, refresh = false) => {
        setLoading(true);
        setError("");
        try {
            const res = await getIotOverview({
                uid: uidVal,
                category,
                severity,
                from: fromDate ? new Date(fromDate).toISOString() : "",
                to: toDate ? new Date(toDate + "T23:59:59").toISOString() : "",
                limit: 100,
                refresh: refresh ? "1" : "",
            });
            if (Array.isArray(res.devices)) setDevices(res.devices);
            setEvents(res.events || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(selectedUid, false); }, [selectedUid, category, severity]);

    const saveFile = (text, mime, ext) => {
        const prefix = selectedUid ? "sigmacore-" + selectedUid + "-logs-" : "sigmacore-all-logs-";
        const blob = new Blob([text], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = prefix + new Date().toISOString().slice(0, 10) + "." + ext;
        a.click();
        URL.revokeObjectURL(url);
    };

    const downloadTxt = () => {
        const lines = ["SIGMACORE INDIA — DEVICE LOGS (" + (selectedUid || "ALL DEVICES") + ")", "===================================================================="];
        events.forEach((e, i) => {
            const u = e.device?.uid || e.metadata?.uid || "N/A";
            lines.push("#" + (i + 1) + " | " + fmt(e.created) + " | " + u + " | [" + e.severity + "] " + e.eventType + " — " + e.message);
        });
        saveFile(lines.join("\n"), "text/plain;charset=utf-8;", "txt");
    };

    const downloadCsv = () => {
        const rows = [["Time", "UID", "Model", "Category", "Severity", "EventType", "Source", "Message"]];
        events.forEach((e) => rows.push([fmt(e.created), e.device?.uid || e.metadata?.uid || "", e.device?.model || "", e.category || "", e.severity || "", e.eventType || "", e.metadata?.source || "", String(e.message || "").replace(/"/g, '""')]));
        saveFile(rows.map((r) => r.map((v) => '"' + v + '"').join(",")).join("\n"), "text/csv;charset=utf-8;", "csv");
    };

    return (
        <div style={{ display: "grid", gap: "16px" }}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button type="button" onClick={() => setSelectedUid("")} className={selectedUid === "" ? "btn btn-primary" : "btn btn-outline"}>All Devices ({devices.length})</button>
                {devices.map((d) => (
                    <button key={d.uid} type="button" onClick={() => setSelectedUid(d.uid)} className={selectedUid === d.uid ? "btn btn-primary" : "btn btn-outline"}>
                        <Cpu size={14} /> <strong style={{ fontFamily: "monospace" }}>{d.uid}</strong> ({d.model})
                    </button>
                ))}
            </div>

            <div style={{ background: "#fff", padding: "18px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                    <h3 style={{ margin: 0 }}>{selectedUid ? "Logs for " + selectedUid : "All Device Logs"} ({events.length})</h3>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All Categories</option><option value="DEVICE">DEVICE</option><option value="MQTT">MQTT</option><option value="FIRMWARE">FIRMWARE</option><option value="SERVER">SERVER</option></select>
                        <select value={severity} onChange={(e) => setSeverity(e.target.value)}><option value="">All Severities</option><option value="INFO">INFO</option><option value="WARNING">WARNING</option><option value="ERROR">ERROR</option></select>
                        <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                        <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                        <button type="button" onClick={() => load(selectedUid, true)} className="btn btn-outline"><RefreshCw size={14} /></button>
                        <button type="button" onClick={downloadTxt} disabled={!events.length} className="btn btn-primary"><FileText size={14} /> TXT</button>
                        <button type="button" onClick={downloadCsv} disabled={!events.length} className="btn btn-outline"><Download size={14} /> CSV</button>
                    </div>
                </div>

                {error && <p style={{ color: "#dc2626" }}>{error}</p>}
                {loading ? <p>Loading device logs...</p> : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                            <thead><tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b" }}><th>Time</th>{!selectedUid && <th>Device</th>}<th>Event</th><th>Source</th><th>Details</th></tr></thead>
                            <tbody>
                                {events.map((e) => {
                                    const u = e.device?.uid || e.metadata?.uid || "—";
                                    return (
                                        <tr key={e.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                            <td style={{ whiteSpace: "nowrap", color: "#475569" }}>{fmt(e.created)}</td>
                                            {!selectedUid && <td><button type="button" onClick={() => setSelectedUid(u)} style={{ fontFamily: "monospace", fontWeight: 700, color: "#2563eb" }}>{u}</button></td>}
                                            <td><span style={{ ...badgeStyle(e.eventType, e.severity), padding: "3px 9px", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 700 }}>{e.eventType}</span></td>
                                            <td style={{ color: "#64748b" }}>{e.metadata?.source || e.category}</td>
                                            <td>{e.message}</td>
                                        </tr>
                                    );
                                })}
                                {!events.length && <tr><td colSpan={5} style={{ textAlign: "center", padding: "16px", color: "#64748b" }}>No logs found.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Logs;
