import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Clock3, Mail, MapPin, Phone, Send } from "lucide-react";

import { Seo, PageHero, Section, Faq } from "../../components/website/ui/Blocks";
import { telLink, useCompany } from "../../context/CompanyContext";
import { sendEnquiry } from "../../services/enquiryService";
import { faqs } from "../../data/content";

const topics = [
    "Product Quotation",
    "Home Automation Consultation",
    "Installation & Technical Support",
    "Dealer / Builder Partnership",
    "Other",
];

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
            setStatus({
                sending: false,
                message: "Thank you! Our team has received your enquiry and will reach out shortly.",
                ok: true,
            });
        } catch (error) {
            setStatus({ sending: false, message: error.message, ok: false });
        }
    };

    const details = [
        [Phone, "Call or WhatsApp", company.phone, telLink(company.phone)],
        [Mail, "Email Us", company.email, "mailto:" + company.email],
        [MapPin, "Headquarters", company.address, "https://maps.google.com/?q=" + encodeURIComponent(company.address)],
        [Clock3, "Support Hours", company.workingHours],
    ];

    return (
        <>
            <Seo
                title="Contact SigmaCore India"
                description="Request a smart home automation quotation, installation support, or dealership details from SigmaCore India."
            />
            <PageHero
                eyebrow="Contact Us"
                title="Let's Plan Your Smart Space"
                text="Need a custom quotation, installation guidance, or dealer partnership details? Send us a message and our engineering team will respond promptly."
            />
            <Section>
                <div className="contact-grid">
                    <div className="contact-list">
                        {details.map(([Glyph, label, value, href]) => (
                            <div key={label} className="card">
                                <span className="icon-box">
                                    <Glyph />
                                </span>
                                <div>
                                    <h3>{label}</h3>
                                    {href ? (
                                        <a
                                            href={href}
                                            target={href.startsWith("http") ? "_blank" : undefined}
                                            rel="noreferrer"
                                        >
                                            {value}
                                        </a>
                                    ) : (
                                        <p>{value}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <form className="card contact-form" onSubmit={submit}>
                        <label>
                            Full Name
                            <input name="name" required maxLength={100} autoComplete="name" placeholder="Your full name" />
                        </label>
                        <label>
                            Email Address
                            <input name="email" type="email" required maxLength={150} autoComplete="email" placeholder="you@example.com" />
                        </label>
                        <label>
                            Phone / WhatsApp Number
                            <input name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+91 98765 43210" />
                        </label>
                        <label>
                            Enquiry Type
                            <input
                                name="subject"
                                list="topics"
                                maxLength={150}
                                defaultValue={product ? "Quote: " + product : ""}
                                placeholder="Select or type subject"
                            />
                            <datalist id="topics">
                                {topics.map((t) => (
                                    <option key={t} value={t} />
                                ))}
                            </datalist>
                        </label>
                        <label className="full">
                            Project Details or Message
                            <textarea
                                name="message"
                                rows="5"
                                required
                                maxLength={3000}
                                placeholder="Tell us about your rooms, switchboard modules, or water tank setup..."
                            />
                        </label>
                        <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                        <button type="submit" className="button primary full" disabled={status.sending}>
                            {status.sending ? "Sending Enquiry..." : "Send Enquiry"} <Send size={17} />
                        </button>
                        {status.message && (
                            <p className={"form-note full " + (status.ok ? "success" : "error")} role="status">
                                {status.message}
                            </p>
                        )}
                    </form>
                </div>
            </Section>
            <Section tone="tint" eyebrow="Quick Answers" title="Frequently Asked Questions">
                <Faq items={faqs.slice(0, 4)} />
            </Section>
        </>
    );
}

export default Contact;
