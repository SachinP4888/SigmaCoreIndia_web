import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../../services/authService";
import { useAdmin } from "../../../context/AdminContext";
import {
    LayoutDashboard,
    Package,
    Download,
    Cpu,
    MessageSquare,
    LogOut,
    Settings,
    Users,
    Radio,
    FileText,
    UserCheck,
    ChevronDown
} from "lucide-react";

function AdminSidebar() {
    const admin = useAdmin();
    const isSuperAdmin = admin?.role === "super_admin";
    const location = useLocation();
    const navigate = useNavigate();

    const groups = [
        {
            id: "overview",
            label: "Overview",
            items: [
                { title: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={17} /> }
            ]
        },
        {
            id: "website",
            label: "Website Content",
            items: [
                { title: "Products", path: "/admin/products", icon: <Package size={17} /> },
                { title: "Downloads", path: "/admin/downloads", icon: <Download size={17} /> },
                { title: "Technology", path: "/admin/technology", icon: <Cpu size={17} /> },
                { title: "Enquiries", path: "/admin/enquiries", icon: <MessageSquare size={17} /> }
            ]
        },
        {
            id: "iot",
            label: "IoT & Technical",
            items: [
                { title: "IoT Devices", path: "/admin/devices", icon: <Radio size={17} /> },
                { title: "Device Logs", path: "/admin/logs", icon: <FileText size={17} /> },
                { title: "App Users", path: "/admin/users", icon: <UserCheck size={17} /> }
            ]
        },
        {
            id: "administration",
            label: "Administration",
            items: [
                ...(isSuperAdmin ? [{ title: "Manage Admins", path: "/admin/admins", icon: <Users size={17} /> }] : []),
                { title: "Settings", path: "/admin/settings", icon: <Settings size={17} /> }
            ]
        }
    ];

    const [openGroups, setOpenGroups] = useState({
        overview: true,
        website: true,
        iot: true,
        administration: true
    });

    useEffect(() => {
        const activeGroup = groups.find((g) =>
            g.items.some((item) => location.pathname.startsWith(item.path))
        );
        if (activeGroup && !openGroups[activeGroup.id]) {
            setOpenGroups((prev) => ({ ...prev, [activeGroup.id]: true }));
        }
    }, [location.pathname]);

    const toggleGroup = (id) => {
        setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
    };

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
                {groups.map((group) => {
                    const isOpen = !!openGroups[group.id];
                    return (
                        <div key={group.id} className="sidebar-group">
                            <button
                                type="button"
                                className="sidebar-group-toggle"
                                onClick={() => toggleGroup(group.id)}
                                aria-expanded={isOpen}
                            >
                                <span>{group.label}</span>
                                <ChevronDown
                                    size={14}
                                    style={{
                                        transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)",
                                        transition: "transform 0.2s ease"
                                    }}
                                />
                            </button>

                            {isOpen && (
                                <div className="sidebar-sublist">
                                    {group.items.map((item) => (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            className={({ isActive }) =>
                                                isActive ? "sidebar-link active" : "sidebar-link"
                                            }
                                        >
                                            <span className="sidebar-icon">{item.icon}</span>
                                            <span className="sidebar-text">{item.title}</span>
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <button type="button" className="sidebar-logout" onClick={handleLogout}>
                    <LogOut size={17} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}

export default AdminSidebar;
