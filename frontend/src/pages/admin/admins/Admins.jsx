import { useEffect, useState } from "react";
import { getAdmins, createAdmin, deleteAdmin } from "../../../services/authService";
import { useAdmin } from "../../../context/AdminContext";
import { Eye, EyeOff, UserPlus, Trash2, Shield, ShieldAlert } from "lucide-react";

function Admins() {
    const [showPwd_0, setShowPwd_0] = useState(false);
    const currentUser = useAdmin();
    const isSuperAdmin = currentUser?.role === "super_admin";

    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("admin");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [busy, setBusy] = useState(false);

    const loadAdmins = async () => {
        try {
            const list = await getAdmins();
            setAdmins(Array.isArray(list) ? list : []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isSuperAdmin) loadAdmins();
        else setLoading(false);
    }, [isSuperAdmin]);

    const handleCreate = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        setSuccess("");
        try {
            await createAdmin({ name, email, password, role });
            setName("");
            setEmail("");
            setPassword("");
            setRole("admin");
            setSuccess("New admin account created.");
            await loadAdmins();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    };

    const handleDelete = async (id, adminEmail) => {
        if (!window.confirm("Remove admin access for " + adminEmail + "?")) return;
        setError("");
        try {
            await deleteAdmin(id);
            await loadAdmins();
        } catch (err) {
            setError(err.message);
        }
    };

    if (!isSuperAdmin) {
        return (
            <div style={{ padding: "24px", background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#dc2626", marginBottom: "8px" }}>
                    <ShieldAlert size={22} />
                    <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Restricted Access</h2>
                </div>
                <p style={{ margin: 0, color: "#475569" }}>
                    Only Super Admins can create or manage admin accounts.
                </p>
            </div>
        );
    }

    return (
        <div style={{ display: "grid", gap: "24px" }}>
            <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <h2 style={{ margin: "0 0 6px", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "8px" }}>
                    <UserPlus size={20} /> Create New Admin
                </h2>
                <p style={{ margin: "0 0 18px", color: "#64748b", fontSize: "0.9rem" }}>
                    Super Admin has full edit/delete control. Admin can view dashboard items and enquiries, but cannot edit or delete products, downloads, technology, or settings.
                </p>

                <form onSubmit={handleCreate} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px", alignItems: "end" }}>
                    <div className="form-group" style={{ margin: 0 }}>
                        <label>Full Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sales Manager" required />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                        <label>Email Address</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="staff@sigmacore.in" required />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                        <label>Password (min 8 chars)</label>
                        <div style={{ position: "relative", display: "flex", alignItems: "center", width: "100%" }}><input value={password} onChange={(e) = type={showPwd_0 ? "text" : "password"} style={{ width: "100%", paddingRight: "42px" }} /><button type="button" onClick={() => setShowPwd_0((v) => !v)} aria-label={showPwd_0 ? "Hide password" : "Show password"} style={{ position: "absolute", right: "10px", background: "none", border: "none", padding: "4px", display: "inline-flex", alignItems: "center", color: "inherit", opacity: 0.75, cursor: "pointer" }}>{showPwd_0 ? <EyeOff size={18} /> : <Eye size={18} />}</button></div> setPassword(e.target.value)} placeholder="Create password" minLength={8} required />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                        <label>Role</label>
                        <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "#fff" }}>
                            <option value="admin">Admin (View Only)</option>
                            <option value="super_admin">Super Admin (Full Access)</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={busy} style={{ height: "42px" }}>
                        {busy ? "Creating..." : "Add Admin"}
                    </button>
                </form>

                {error && <p style={{ color: "#dc2626", marginTop: "12px", fontSize: "0.9rem" }}>{error}</p>}
                {success && <p style={{ color: "#16a34a", marginTop: "12px", fontSize: "0.9rem" }}>{success}</p>}
            </div>

            <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem" }}>Active Admin Accounts</h3>
                {loading ? (
                    <p>Loading accounts...</p>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                            <thead>
                                <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "0.85rem" }}>
                                    <th style={{ padding: "10px" }}>Name</th>
                                    <th style={{ padding: "10px" }}>Email</th>
                                    <th style={{ padding: "10px" }}>Role</th>
                                    <th style={{ padding: "10px" }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {admins.map((a) => (
                                    <tr key={a.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                        <td style={{ padding: "12px 10px", fontWeight: 500 }}>{a.name}</td>
                                        <td style={{ padding: "12px 10px" }}>{a.email}</td>
                                        <td style={{ padding: "12px 10px" }}>
                                            <span style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: "6px",
                                                padding: "4px 10px",
                                                borderRadius: "999px",
                                                fontSize: "0.8rem",
                                                fontWeight: 600,
                                                background: a.role === "super_admin" ? "#dbeafe" : "#f1f5f9",
                                                color: a.role === "super_admin" ? "#1d4ed8" : "#475569"
                                            }}>
                                                <Shield size={13} />
                                                {a.role === "super_admin" ? "Super Admin" : "Admin (View Only)"}
                                            </span>
                                        </td>
                                        <td style={{ padding: "12px 10px" }}>
                                            {a.email !== currentUser.email ? (
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(a.id, a.email)}
                                                    style={{ background: "#fee2e2", color: "#dc2626", border: "none", padding: "6px 10px", borderRadius: "6px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px" }}
                                                >
                                                    <Trash2 size={14} /> Remove
                                                </button>
                                            ) : (
                                                <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Current User</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Admins;
