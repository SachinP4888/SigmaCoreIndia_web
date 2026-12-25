import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../../services/authService";
import { useAdmin } from "../../../context/AdminContext";
import { LayoutDashboard, Package, Download, Cpu, MessageSquare, LogOut, Settings, Users } from "lucide-react";

function AdminSidebar() {
    const admin = useAdmin();
    const isSuperAdmin = admin?.role === "super_admin";

    const menuItems = [
        { title: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
        { title: "Products", path: "/admin/products", icon: <Package size={20} /> },
        { title: "Downloads", path: "/admin/downloads", icon: <Download size={20} /> },
        { title: "Technology", path: "/admin/technology", icon: <Cpu size={20} /> },
        { title: "Enquiries", path: "/admin/enquiries", icon: <MessageSquare size={20} /> },
        ...(isSuperAdmin ? [{ title: "Admins", path: "/admin/admins", icon: <Users size={20} /> }] : []),
        { title: "Settings", path: "/admin/settings", icon: <Settings size={20} /> }
    ];

    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout().catch(() => {});
        navigate("/admin/login", { replace: true });
    };

    return (
        <aside className="admin-sidebar">
            <div className="sidebar-logo">
                <NavLink to="/admin/dashboard" className="sidebar-logo-link">
                    <img src="/logo/logo.png" alt="SigmaCore India" />
                </NavLink>
            </div>

            <nav className="sidebar-navigation">
                <p className="sidebar-heading">MAIN</p>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}
                    >
                        <span className="sidebar-icon">{item.icon}</span>
                        <span className="sidebar-text">{item.title}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button type="button" className="sidebar-logout" onClick={handleLogout}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}

export default AdminSidebar;
