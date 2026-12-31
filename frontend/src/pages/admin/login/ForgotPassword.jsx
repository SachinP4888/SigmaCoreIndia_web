import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword, resetPassword } from "../../../services/authService";
import { KeyRound } from "lucide-react";

import "../../../styles/admin/login.css";

function ForgotPassword() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [token, setToken] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const handleRequestToken = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        setMessage("");
        try {
            const res = await forgotPassword(email);
            setMessage(res.message || "Reset code generated.");
            setStep(2);
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    };

    const handleResetSubmit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        setMessage("");
        try {
            const res = await resetPassword(token, password);
            setMessage(res.message || "Password updated!");
            setTimeout(() => navigate("/admin/login", { replace: true }), 1500);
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
                            <KeyRound size={34} />
                        </div>
                        <h1>Reset Password</h1>
                        <p>
                            {step === 1
                                ? "Enter your admin email to generate a reset token."
                                : "Enter your reset token and choose a new password."}
                        </p>
                    </div>

                    {step === 2 && !error && message && <p className="form-note">{message}</p>}

                    {step === 1 ? (
                        <form className="admin-login-form" onSubmit={handleRequestToken}>
                            <div className="form-group">
                                <label>Admin Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@sigmacore.in"
                                    required
                                />
                            </div>

                            {error && <p className="form-note error">{error}</p>}

                            <button type="submit" className="btn btn-primary login-btn" disabled={busy}>
                                {busy ? "Generating..." : "Send Reset Token"}
                            </button>
                        </form>
                    ) : (
                        <form className="admin-login-form" onSubmit={handleResetSubmit}>
                            <div className="form-group">
                                <label>Reset Token</label>
                                <input
                                    type="text"
                                    value={token}
                                    onChange={(e) => setToken(e.target.value)}
                                    placeholder="Paste reset token"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>New Password (min 8 chars)</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter new password"
                                    minLength={8}
                                    required
                                />
                            </div>

                            {message && <p className="form-note success" style={{ color: "#16a34a" }}>{message}</p>}
                            {error && <p className="form-note error">{error}</p>}

                            <button type="submit" className="btn btn-primary login-btn" disabled={busy}>
                                {busy ? "Updating..." : "Update Password"}
                            </button>
                        </form>
                    )}

                    <div className="admin-login-footer" style={{ marginTop: "16px" }}>
                        <Link to="/admin/login" style={{ color: "#2563eb", textDecoration: "none", fontSize: "0.9rem" }}>
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ForgotPassword;
