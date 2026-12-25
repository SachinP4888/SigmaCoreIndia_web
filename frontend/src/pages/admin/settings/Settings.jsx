import { useState } from "react";

import { useCompany, useSetCompany } from "../../../context/CompanyContext";
import { api } from "../../../services/api";
import "../../../styles/admin/enquiries.css";

const fields = {
    phone: "Phone number", whatsapp: "WhatsApp number with country code (shows a chat button)", email: "Email",
    address: "Address", workingHours: "Working hours", facebook: "Facebook link", instagram: "Instagram link",
    linkedin: "LinkedIn link", youtube: "YouTube link",
};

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
                }}
            >
                <label>Current password<input name="current" type="password" required autoComplete="current-password" /></label>
                <label>New password (10+ characters)<input name="password" type="password" required minLength={10} autoComplete="new-password" /></label>
            </SettingsForm>
        </section>
    );
}

export default Settings;
