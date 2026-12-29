import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Loading from "../../components/common/Loading";
import { Seo, PageHero, Section, Features, Faq, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getTechnology } from "../../services/technologyService";

const names = { refresh: "refresh", fingerprint: "lock", server: "cloud", globe: "cloud", smartphone: "phone" };
const fallbackIcons = ["zap", "wifi", "phone", "mic", "clock", "scene", "bell", "users", "shield", "refresh"];
const withIcons = (list = []) =>
    list.map((item, i) => ({
        ...item,
        icon: names[item.icon] || item.icon || fallbackIcons[i % fallbackIcons.length],
    }));

function Technology() {
    const { data, loading, error } = useFetch(getTechnology);
    if (loading || !data) return <Loading error={error} />;

    const { hero = {}, faq = [] } = data;
    const sections = ["connectivity", "voiceAssistant", "security", "mobileApp", "features"]
        .map((k) => data[k])
        .filter(Boolean);

    return (
        <>
            <Seo
                title="Smart Home Architecture & IoT Technology"
                description={hero.description || "Discover how SigmaCore India combines dual Wi-Fi/Bluetooth connectivity, local fallback, and cloud security."}
            />
            <PageHero
                eyebrow="Core Technology"
                title={hero.title || "Reliable IoT Architecture Built for Real Indian Homes"}
                text={hero.description}
            >
                <Link to="/products" className="button amber">
                    Explore Smart Range <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="button glass">
                    Talk to an Engineer
                </Link>
            </PageHero>

            {sections.map((s, i) => (
                <Section
                    key={s.title}
                    tone={i % 2 ? "tint" : ""}
                    eyebrow={s.tag}
                    title={s.title}
                    text={s.description}
                >
                    <Features items={withIcons(s.features || s.items)} />
                </Section>
            ))}

            {faq.length > 0 && (
                <Section
                    tone={sections.length % 2 ? "tint" : ""}
                    eyebrow="Technical Details"
                    title="Architecture & Connectivity FAQs"
                >
                    <Faq items={faq.map((f) => [f.question, f.answer])} />
                </Section>
            )}

            <CtaBand
                title="Planning a Smart Home or Commercial Project?"
                text="Connect with our technical team for wiring guidance, load specifications, and custom automation quotes."
            />
        </>
    );
}

export default Technology;
