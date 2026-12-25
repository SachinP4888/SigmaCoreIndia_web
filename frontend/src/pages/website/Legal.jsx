import { Seo, PageHero, Section } from "../../components/website/ui/Blocks";
import { useCompany } from "../../context/CompanyContext";

const pages = {
    privacy: ["Privacy policy", [
        ["What we collect", "When you send the contact form we receive your name, email, phone number and message."],
        ["How we use it", "We use these details only to reply to your enquiry and to provide support. We do not sell them."],
        ["Cookies", "This website uses a cookie only for signing in to the administration panel."],
        ["Your choices", "You can ask us to correct or delete your details at any time."],
    ]],
    terms: ["Terms of use", [
        ["Information on this website", "Product details are provided for general information and may change. Confirm specifications and prices with us before ordering."],
        ["Installation safety", "Electrical products must be installed by a qualified electrician following the product instructions and local rules."],
        ["Content", "The text, graphics and logo on this website belong to Sigma Core India unless stated otherwise."],
    ]],
};

function Legal({ page }) {
    const company = useCompany();
    const [title, sections] = pages[page];
    return (
        <>
            <Seo title={title} description={`${title} of ${company.name}.`} />
            <PageHero eyebrow="Legal" title={title} />
            <Section>
                <div className="prose">
                    {sections.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}
                    <h2>Contact</h2>
                    <p>Questions? Write to <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
                </div>
            </Section>
        </>
    );
}

export default Legal;
