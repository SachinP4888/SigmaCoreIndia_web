import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/admin/layout/AdminSidebar";
import AdminHeader from "../components/admin/layout/AdminHeader";

import "../styles/admin/admin.css";

function AdminLayout() {

    return (

        <div className="admin-layout">

            {/* ===========================
                Sidebar
            =========================== */}

            <AdminSidebar />

            {/* ===========================
                Main Area
            =========================== */}

            <div className="admin-main">

                {/* Header */}

                <AdminHeader />

                {/* Content */}

                <main className="admin-content">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default AdminLayout;