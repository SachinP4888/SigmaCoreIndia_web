import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock3, MessageCircle } from "lucide-react";
import { telLink, useCompany } from "../../../context/CompanyContext";

const columns = {
    Products: [["All products", "/products"], ["Smart Bulb", "/products/smart-bulb"], ["Water Level Indicator", "/products/water-level-indicator"], ["Downloads", "/downloads"]],
    Company: [["About us", "/about"], ["Technology", "/technology"], ["Mobile app", "/mobile-app"], ["Contact", "/contact"]],
    Help: [["Support", "/support"], ["Privacy policy", "/privacy"], ["Terms of use", "/terms"]],
};

const SOCIAL_META = {
    facebook: {
        label: "Facebook",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
            </svg>
        ),
    },
    instagram: {
        label: "Instagram",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    linkedin: {
        label: "LinkedIn",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
            </svg>
        ),
    },
    youtube: {
        label: "YouTube",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
            </svg>
        ),
    },
};

function Footer() {
    const company = useCompany();
    const socials = ["facebook", "instagram", "linkedin", "youtube"].filter((name) => company[name]);

    return (
        <>
            <footer className="footer">
                <div className="wrap footer-grid">
                    <div>
                        <img src="/logo/logo-white5.png" alt="Sigma Core India" />
                        <p>{company.description}</p>
                        {socials.length > 0 && (
                            <div className="socials" aria-label="Social media links">
                                {socials.map((name) => (
                                    <a
                                        key={name}
                                        href={company[name]}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={SOCIAL_META[name].label}
                                        title={SOCIAL_META[name].label}
                                    >
                                        {SOCIAL_META[name].icon}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                    {Object.entries(columns).map(([title, links]) => (
                        <div key={title}>
                            <h3>{title}</h3>
                            {links.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
                        </div>
                    ))}
                    <div>
                        <h3>Reach us</h3>
                        <a href={telLink(company.phone)}><Phone size={16} /> {company.phone}</a>
                        <a href={`mailto:${company.email}`}><Mail size={16} /> {company.email}</a>
                        <span><MapPin size={16} /> {company.address}</span>
                        <span><Clock3 size={16} /> {company.workingHours}</span>
                    </div>
                </div>
                <div className="wrap footer-base">
                    © {new Date().getFullYear()} {company.name}. All rights reserved.
                </div>
            </footer>
            {company.whatsapp && (
                <a className="whatsapp" href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                    <MessageCircle />
                </a>
            )}
        </>
    );
}

export default Footer;
