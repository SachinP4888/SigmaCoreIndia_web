import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../../services/authService";
import { ShieldCheck } from "lucide-react";

import "../../../styles/admin/login.css";

function Login() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        setBusy(true);
        setError("");
        try {
            await login(form.get("email"), form.get("password"));
            navigate("/admin/dashboard", { replace: true });
        } catch (err) {
            setError(err.message);
            setBusy(false);
        }
    };

    return (
        <section className="admin-login-page">
            <div className="admin-login-overlay">
                <div className="admin-login-card">
                    <div className="admin-login-logo">
                        <img src="/logo/logo.png" alt="SigmaCore India" />
                    </div>

                    <div className="admin-login-header">
                        <div className="admin-login-icon">
                            <ShieldCheck size={34} />
                        </div>
                        <h1>Admin Panel</h1>
                        <p>Sign in to manage SigmaCore India.</p>
                    </div>

                    <form className="admin-login-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                autoComplete="username"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <div style={{ textAlign: "right", marginBottom: "14px" }}>
                            <Link
                                to="/admin/forgot-password"
                                style={{ fontSize: "0.875rem", color: "#2563eb", textDecoration: "none" }}
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {error && (
                            <p className="form-note error" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary login-btn"
                            disabled={busy}
                        >
                            {busy ? "Signing in..." : "Login"}
                        </button>
                    </form>

                    <div className="admin-login-footer">
                        <p>© {new Date().getFullYear()} SigmaCore India</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Login;
