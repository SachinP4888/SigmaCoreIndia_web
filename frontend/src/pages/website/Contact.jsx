import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Clock3, Mail, MapPin, Phone, Send } from "lucide-react";

import { Seo, PageHero, Section, Faq } from "../../components/website/ui/Blocks";
import { telLink, useCompany } from "../../context/CompanyContext";
import { sendEnquiry } from "../../services/enquiryService";
import { faqs } from "../../data/content";

const topics = ["Product quotation", "Installation", "Support", "Dealership", "Other"];

function Contact() {
    const company = useCompany();
    const [params] = useSearchParams();
    const product = params.get("product");
    const [status, setStatus] = useState({ sending: false, message: "", ok: false });

    const submit = async (event) => {
        event.preventDefault();
        const form = event.target;
        setStatus({ sending: true, message: "", ok: false });
        try {
            await sendEnquiry(Object.fromEntries(new FormData(form)));
            form.reset();
            setStatus({ sending: false, message: "Thank you! We will contact you soon.", ok: true });
        } catch (error) {
            setStatus({ sending: false, message: error.message, ok: false });
        }
    };

    const details = [
        [Phone, "Phone", company.phone, telLink(company.phone)],
        [Mail, "Email", company.email, `mailto:${company.email}`],
        [MapPin, "Location", company.address, `https://maps.google.com/?q=${encodeURIComponent(company.address)}`],
        [Clock3, "Working hours", company.workingHours],
    ];

    return (
        <>
            <Seo title="Contact us" description="Ask Sigma Core India for a quotation, support or dealership information." />
            <PageHero eyebrow="Contact" title="Let's talk about your space" text="Quotations, installation questions, support or dealership: send us a message." />
            <Section>
                <div className="contact-grid">
                    <div className="contact-list">
                        {details.map(([Glyph, label, value, href]) => (
                            <div key={label} className="card">
                                <span className="icon-box"><Glyph /></span>
                                <div>
                                    <h3>{label}</h3>
                                    {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{value}</a> : <p>{value}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                    <form className="card contact-form" onSubmit={submit}>
                        <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
                        <label>Email<input name="email" type="email" required maxLength={150} autoComplete="email" /></label>
                        <label>Phone<input name="phone" type="tel" maxLength={30} autoComplete="tel" /></label>
                        <label>Subject
                            <input name="subject" list="topics" maxLength={150} defaultValue={product ? `Quote: ${product}` : ""} />
                            <datalist id="topics">{topics.map((t) => <option key={t} value={t} />)}</datalist>
                        </label>
                        <label className="full">Message<textarea name="message" rows="5" required maxLength={3000} /></label>
                        <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                        <button type="submit" className="button primary full" disabled={status.sending}>
                            {status.sending ? "Sending..." : "Send message"} <Send size={17} />
                        </button>
                        {status.message && <p className={`form-note full ${status.ok ? "success" : "error"}`} role="status">{status.message}</p>}
                    </form>
                </div>
            </Section>
            <Section tone="tint" title="Before you write">
                <Faq items={faqs.slice(0, 4)} />
            </Section>
        </>
    );
}

export default Contact;
