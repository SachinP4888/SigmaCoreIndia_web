import { useLocation } from "react-router-dom";
import { ChevronRight, User } from "lucide-react";
import { useAdmin } from "../../../context/AdminContext";

function AdminHeader() {
    const location = useLocation();
    const admin = useAdmin();
    const isSuperAdmin = admin?.role === "super_admin";

    const pageName = location.pathname.split("/").filter(Boolean).pop()?.replace("-", " ");
    const title = pageName ? pageName.charAt(0).toUpperCase() + pageName.slice(1) : "Dashboard";

    return (
        <header className="admin-header">
            <div className="admin-header-top">
                <div className="header-left">
                    <h1>{title}</h1>
                    <div className="header-breadcrumb">
                        <span>Admin</span>
                        <ChevronRight size={14} />
                        <span className="active">{title}</span>
                    </div>
                </div>

                <div className="header-right">
                    <button className="header-profile-btn" type="button">
                        <div className="header-profile-avatar">
                            <User size={18} />
                        </div>
                        <div className="header-profile-info">
                            <h4>{admin?.name || admin?.email || "Administrator"}</h4>
                            <span>{isSuperAdmin ? "Super Admin" : "Admin (View Only)"}</span>
                        </div>
                    </button>
                </div>
            </div>
        </header>
    );
}

export default AdminHeader;
