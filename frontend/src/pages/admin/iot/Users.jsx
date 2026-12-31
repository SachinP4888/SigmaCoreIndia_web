import { useEffect, useMemo, useState } from "react";
import { getIotOverview, getIotUserDetails } from "../../../services/iotService";
import { Users as UsersIcon, Cpu, Radio, Server, RefreshCw, Download } from "lucide-react";
import { filterAndSortIot, exportDirectoryCsv } from "./iotHelpers";
import { DeviceMatrixTable, CustomerDirectoryTable, CustomerInspectCard } from "./UsersTables";

function Users() {
    const [data, setData] = useState({ stats: {}, appUsers: [], devices: [], system: {} });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [view, setView] = useState("customers");
    const [chip, setChip] = useState("all");
    const [search, setSearch] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [sort, setSort] = useState("newest");
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [copied, setCopied] = useState("");
    const [selected, setSelected] = useState(null);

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
    useEffect(() => { setPage(1); }, [view, chip, search, dateFrom, dateTo, sort, limit]);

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

    const items = useMemo(
        () => filterAndSortIot(data, { view, chip, search, dateFrom, dateTo, sort }),
        [data, view, chip, search, dateFrom, dateTo, sort]
    );

    const totalPages = Math.max(1, Math.ceil(items.length / limit));
    const safePage = Math.min(page, totalPages);
    const startIndex = (safePage - 1) * limit;
    const paged = items.slice(startIndex, startIndex + limit);

    const s = data.stats || {};
    const sys = data.system || {};
    const card = { background: "#fff", padding: "18px", borderRadius: "12px", border: "1px solid #e2e8f0" };

    return (
        <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
                <div style={card}><span>Registered Users <UsersIcon size={15} /></span><h2>{loading ? "..." : (s.registeredUsers ?? 0)}</h2></div>
                <div style={card}><span>Device Links <Cpu size={15} /></span><h2>{loading ? "..." : (s.totalOwnerships || 0)}</h2></div>
                <div style={card}><span>MQTT Broker <Radio size={15} /></span><h2>{sys.mqtt?.connected ? "Connected" : "Active"}</h2></div>
                <div style={card}><span>Oracle Server <Server size={15} /></span><h2>{sys.health?.status || "Healthy"}</h2></div>
            </div>

            <div style={card}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "space-between", alignItems: "center", paddingBottom: "12px", borderBottom: "1px solid #e2e8f0", marginBottom: "12px" }}>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {[["customers", "Customer View (Email → Devices)"], ["devices", "Device Matrix (Device → Users)"], ["timeline", "Registration Timeline"]].map(([k, label]) => (
                            <button key={k} type="button" onClick={() => setView(k)} className={view === k ? "btn btn-primary" : "btn btn-outline"}>{label}</button>
                        ))}
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                        <button type="button" onClick={() => load(true)} className="btn btn-outline"><RefreshCw size={14} /> Refresh</button>
                        <button type="button" onClick={() => exportDirectoryCsv(items, view)} disabled={!items.length} className="btn btn-outline"><Download size={14} /> CSV</button>
                    </div>
                </div>

                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "12px" }}>
                    {[["all", "All"], ["with_devices", "With Devices"], ["owners", "Owners Only"], ["shared", "Shared Only"], ["unlinked", "Unlinked (0)"]].map(([k, label]) => (
                        <button key={k} type="button" onClick={() => setChip(k)} style={{ padding: "4px 12px", borderRadius: "999px", fontSize: "0.78rem", fontWeight: 600, border: "1px solid #cbd5e1", background: chip === k ? "#0f172a" : "#f8fafc", color: chip === k ? "#fff" : "#334155" }}>{label}</button>
                    ))}
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search email, name, device UID, ID or date..." style={{ flex: "1 1 220px" }} />
                    <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} title="From Date" />
                    <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} title="To Date" />
                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                        <option value="newest">Sort: Newest Registered</option>
                        <option value="oldest">Sort: Oldest Registered</option>
                        <option value="most_devices">Sort: Most Devices / Users</option>
                        <option value="recent_login">Sort: Recent Login</option>
                        <option value="az">Sort: Name A → Z</option>
                    </select>
                    <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
                        {[5, 10, 25, 50].map((n) => <option key={n} value={n}>{n} / page</option>)}
                    </select>
                    {(search || dateFrom || dateTo || chip !== "all") && (
                        <button type="button" onClick={() => { setSearch(""); setDateFrom(""); setDateTo(""); setChip("all"); }} className="btn btn-outline">Reset</button>
                    )}
                </div>

                {error && <p style={{ color: "#dc2626" }}>{error}</p>}
                {loading ? <p>Loading directory...</p> : view === "devices"
                    ? <DeviceMatrixTable paged={paged} startIndex={startIndex} />
                    : <CustomerDirectoryTable paged={paged} startIndex={startIndex} view={view} copied={copied} onCopy={copyId} onVerify={verifyUser} />}

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "space-between", alignItems: "center", marginTop: "14px", paddingTop: "12px", borderTop: "1px solid #f1f5f9" }}>
                    <small style={{ color: "#64748b" }}>Showing {items.length ? startIndex + 1 : 0}–{Math.min(startIndex + limit, items.length)} of {items.length} records</small>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <button type="button" disabled={safePage <= 1} onClick={() => setPage((p) => p - 1)} className="btn btn-outline">Previous</button>
                        <span>Page <strong>{safePage}</strong> of <strong>{totalPages}</strong></span>
                        <button type="button" disabled={safePage >= totalPages} onClick={() => setPage((p) => p + 1)} className="btn btn-outline">Next</button>
                    </div>
                </div>
            </div>

            <CustomerInspectCard selected={selected} onClose={() => setSelected(null)} />
        </div>
    );
}

export default Users;
