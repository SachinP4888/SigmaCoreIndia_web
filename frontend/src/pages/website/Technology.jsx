import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Loading from "../../components/common/Loading";
import { Seo, PageHero, Section, Features, Faq, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getTechnology } from "../../services/technologyService";

const names = { refresh: "refresh", fingerprint: "lock", server: "cloud", globe: "cloud", smartphone: "phone" };
const fallbackIcons = ["zap", "wifi", "phone", "mic", "clock", "scene", "bell", "users", "shield", "refresh"];
const withIcons = (list = []) => list.map((item, i) => ({ ...item, icon: names[item.icon] || item.icon || fallbackIcons[i % fallbackIcons.length] }));

// Text on this page is edited in Admin > Technology.
function Technology() {
    const { data, loading, error } = useFetch(getTechnology);
    if (loading || !data) return <Loading error={error} />;

    const { hero = {}, faq = [] } = data;
    const sections = ["connectivity", "voiceAssistant", "security", "mobileApp", "features"].map((k) => data[k]).filter(Boolean);

    return (
        <>
            <Seo title="Technology" description={hero.description} />
            <PageHero eyebrow="Technology" title={hero.title} text={hero.description}>
                <Link to="/products" className="button amber">Explore products <ArrowRight size={18} /></Link>
                <Link to="/contact" className="button glass">Ask a question</Link>
            </PageHero>
            {sections.map((s, i) => (
                <Section key={s.title} tone={i % 2 ? "tint" : ""} eyebrow={s.tag} title={s.title} text={s.description}>
                    <Features items={withIcons(s.features || s.items)} />
                </Section>
            ))}
            {faq.length > 0 && (
                <Section tone={sections.length % 2 ? "tint" : ""} title="Technology questions">
                    <Faq items={faq.map((f) => [f.question, f.answer])} />
                </Section>
            )}
            <CtaBand />
        </>
    );
}

export default Technology;
