import { Navigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Loading from "../components/common/Loading";
import { getSession } from "../services/authService";
import { AdminProvider } from "../context/AdminContext";

function ProtectedRoute({ children }) {
    const { data, loading } = useFetch(getSession);

    if (loading) {
        return <Loading />;
    }

    return data ? (
        <AdminProvider value={data}>{children}</AdminProvider>
    ) : (
        <Navigate to="/admin/login" replace />
    );
}

export default ProtectedRoute;
