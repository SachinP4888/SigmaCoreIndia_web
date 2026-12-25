import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

import { Seo, PageHero, Section, Features, Faq, CtaBand } from "../../components/website/ui/Blocks";
import { telLink, useCompany } from "../../context/CompanyContext";
import { troubleshooting, faqs } from "../../data/content";

const help = [
    { icon: "switch", title: "Installation", text: "Guidance for you and your electrician before and during fitting." },
    { icon: "phone", title: "App and pairing", text: "Help with Wi-Fi setup, sharing, schedules and voice assistants." },
    { icon: "support", title: "Product problems", text: "Tell us the product and what is happening, and we will guide you." },
];

function Support() {
    const company = useCompany();
    return (
        <>
            <Seo title="Support" description="Installation, app and troubleshooting help for Sigma Core India products." />
            <PageHero eyebrow="Support" title="How can we help?" text={`Reach our team ${company.workingHours}.`}>
                <a href={telLink(company.phone)} className="button amber"><Phone size={18} /> {company.phone}</a>
                <a href={`mailto:${company.email}`} className="button glass"><Mail size={18} /> Email us</a>
            </PageHero>
            <Section>
                <Features items={help} />
                <p className="center-row"><Link to="/downloads" className="button outline">Manuals and downloads</Link></p>
            </Section>
            <Section tone="tint" eyebrow="Troubleshooting" title="Try these first">
                <Faq items={troubleshooting} />
            </Section>
            <Section eyebrow="FAQ" title="Frequently asked questions">
                <Faq items={faqs} />
            </Section>
            <CtaBand title="Still stuck?" text="Send us the details and we will get back to you." />
        </>
    );
}

export default Support;
