import { Link } from "react-router-dom";
import { Mail, Phone, ArrowRight } from "lucide-react";

import { Seo, PageHero, Section, Features, Faq, CtaBand } from "../../components/website/ui/Blocks";
import { telLink, useCompany } from "../../context/CompanyContext";
import { troubleshooting, faqs } from "../../data/content";

const help = [
    { icon: "switch", title: "Installation & Wiring Guidance", text: "Step-by-step wiring support for homeowners and electricians before and during fitment." },
    { icon: "phone", title: "App Pairing & Voice Setup", text: "Direct assistance with 2.4 GHz Wi-Fi onboarding, room schedules, and Alexa/Google Home linking." },
    { icon: "support", title: "Direct Manufacturer Warranty", text: "Fast diagnostics and hardware support directly from the engineers who build your devices." },
];

function Support() {
    const company = useCompany();
    return (
        <>
            <Seo
                title="Customer & Technical Support"
                description="Get installation help, Wi-Fi pairing instructions, and direct troubleshooting support from SigmaCore India."
            />
            <PageHero
                eyebrow="Technical Support"
                title="Direct Help From the Engineers Who Build It"
                text={"Available " + company.workingHours + " for installation queries, app setup, and product assistance."}
            >
                <a href={telLink(company.phone)} className="button amber">
                    <Phone size={18} /> Call {company.phone}
                </a>
                <a href={"mailto:" + company.email} className="button glass">
                    <Mail size={18} /> Email Support
                </a>
            </PageHero>

            <Section>
                <Features items={help} />
                <p className="center-row">
                    <Link to="/downloads" className="button outline">
                        Browse Manuals &amp; Downloads <ArrowRight size={17} />
                    </Link>
                </p>
            </Section>

            <Section tone="tint" eyebrow="Quick Diagnostics" title="Self-Help Troubleshooting Guide">
                <Faq items={troubleshooting} />
            </Section>

            <Section eyebrow="Common Questions" title="Frequently Asked Questions">
                <Faq items={faqs} />
            </Section>

            <CtaBand
                title="Still Need Assistance?"
                text="Share your product model and issue details, and our technical support team will get back to you promptly."
            />
        </>
    );
}

export default Support;
