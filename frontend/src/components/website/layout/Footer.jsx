import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock3, MessageCircle } from "lucide-react";
import { telLink, useCompany } from "../../../context/CompanyContext";

const columns = {
    Products: [["All products", "/products"], ["Smart Bulb", "/products/smart-bulb"], ["Water Level Indicator", "/products/water-level-indicator"], ["Downloads", "/downloads"]],
    Company: [["About us", "/about"], ["Technology", "/technology"], ["Mobile app", "/mobile-app"], ["Contact", "/contact"]],
    Help: [["Support", "/support"], ["Privacy policy", "/privacy"], ["Terms of use", "/terms"]],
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
                        <p className="socials">
                            {socials.map((name) => (
                                <a key={name} href={company[name]} target="_blank" rel="noopener noreferrer">{name}</a>
                            ))}
                        </p>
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
