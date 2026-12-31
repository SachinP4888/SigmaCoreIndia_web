import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { useCompany, useSetCompany } from "../../../context/CompanyContext";
import { api } from "../../../services/api";
import "../../../styles/admin/enquiries.css";

const fields = {
    phone: "Phone number", whatsapp: "WhatsApp number with country code (shows a chat button)", email: "Email",
    address: "Address", workingHours: "Working hours", facebook: "Facebook link", instagram: "Instagram link",
    linkedin: "LinkedIn link", youtube: "YouTube link",
};

function PasswordField({ label, name, minLength, autoComplete, visible, onToggle }) {
    return (
        <label>
            {label}
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <input
                    name={name}
                    type={visible ? "text" : "password"}
                    required
                    minLength={minLength}
                    autoComplete={autoComplete}
                    style={{ width: "100%", paddingRight: "42px" }}
                />
                <button
                    type="button"
                    onClick={onToggle}
                    aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
                    style={{
                        position: "absolute",
                        right: "10px",
                        background: "none",
                        border: "none",
                        padding: "4px",
                        display: "inline-flex",
                        alignItems: "center",
                        color: "inherit",
                        opacity: 0.7,
                        cursor: "pointer",
                    }}
                >
                    {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>
        </label>
    );
}

function SettingsForm({ title, button, onSubmit, children }) {
    const [note, setNote] = useState({ text: "", ok: true });

    const submit = async (event) => {
        event.preventDefault();
        const form = event.target;
        try {
            await onSubmit(Object.fromEntries(new FormData(form)), form);
            setNote({ text: "Saved.", ok: true });
        } catch (error) {
            setNote({ text: error.message, ok: false });
        }
    };

    return (
        <form className="enquiry-card settings-form" onSubmit={submit}>
            <h2>{title}</h2>
            {children}
            <button type="submit" className="btn btn-primary">{button}</button>
            {note.text && <p className={`form-note ${note.ok ? "success" : "error"}`} role="status">{note.text}</p>}
        </form>
    );
}

function Settings() {
    const company = useCompany();
    const setCompany = useSetCompany();
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNext, setShowNext] = useState(false);

    return (
        <section className="admin-enquiries">
            <SettingsForm
                title="Contact details shown on the website"
                button="Save details"
                onSubmit={async (data) => {
                    const saved = await api.put("/settings", data);
                    setCompany((c) => ({ ...c, ...saved }));
                }}
            >
                {Object.entries(fields).map(([name, label]) => (
                    <label key={`${name}-${company[name]}`}>
                        {label}
                        <input name={name} defaultValue={company[name]} maxLength={300} />
                    </label>
                ))}
            </SettingsForm>

            <SettingsForm
                title="Change password"
                button="Change password"
                onSubmit={async (data, form) => {
                    await api.post("/auth/password", data);
                    form.reset();
                    setShowCurrent(false);
                    setShowNext(false);
                }}
            >
                <PasswordField
                    label="Current password"
                    name="current"
                    autoComplete="current-password"
                    visible={showCurrent}
                    onToggle={() => setShowCurrent((v) => !v)}
                />
                <PasswordField
                    label="New password (10+ characters)"
                    name="password"
                    minLength={10}
                    autoComplete="new-password"
                    visible={showNext}
                    onToggle={() => setShowNext((v) => !v)}
                />
            </SettingsForm>
        </section>
    );
}

export default Settings;
