import { useEffect, useState } from "react";
import { getIotOverview } from "../../../services/iotService";
import { Users as UsersIcon, Cpu, Smartphone, Server } from "lucide-react";

function Users() {
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getIotOverview({ limit: 10 })
            .then((res) => setStats(res.stats || {}))
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    const card = { background: "#fff", padding: "22px", borderRadius: "12px", border: "1px solid #e2e8f0" };

    return (
        <div style={{ display: "grid", gap: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
                <div style={card}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b" }}>
                        <span>Registered App Users</span>
                        <UsersIcon size={18} color="#2563eb" />
                    </div>
                    <h2 style={{ margin: "10px 0 4px" }}>{stats.registeredUsers ?? "Pending API v2"}</h2>
                    <small style={{ color: "#64748b" }}>Awaiting NestJS `/users` endpoint</small>
                </div>

                <div style={card}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b" }}>
                        <span>Active Hardware Devices</span>
                        <Cpu size={18} color="#16a34a" />
                    </div>
                    <h2 style={{ margin: "10px 0 4px" }}>{loading ? "..." : stats.totalDevices ?? 0}</h2>
                    <small style={{ color: "#16a34a" }}>Live from Oracle IoT Cloud</small>
                </div>

                <div style={card}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b" }}>
                        <span>App Downloads</span>
                        <Smartphone size={18} color="#0284c7" />
                    </div>
                    <h2 style={{ margin: "10px 0 4px" }}>{stats.appDownloads ?? "Pending API v2"}</h2>
                    <small style={{ color: "#64748b" }}>Play Store / App Store telemetry</small>
                </div>

                <div style={card}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b" }}>
                        <span>Oracle Server Load</span>
                        <Server size={18} color="#f59e0b" />
                    </div>
                    <h2 style={{ margin: "10px 0 4px" }}>Connected</h2>
                    <small style={{ color: "#64748b" }}>System health API planned in v2</small>
                </div>
            </div>

            <div style={card}>
                <h3 style={{ margin: "0 0 8px" }}>Platform Integration Status</h3>
                <p style={{ margin: 0, color: "#475569", lineHeight: 1.6 }}>
                    <strong>Live Now:</strong> Real-time device inventory, online/offline status, registration dates, and filterable CSV event logs from <code>https://sigmacoreindia.com</code>.<br />
                    <strong>Coming in IoT API v2:</strong> Customer user list, mobile app download counts, and Oracle VM CPU/RAM health metrics.
                </p>
            </div>
        </div>
    );
}

export default Users;
