import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";

import Icon from "./Icon";
import Reveal from "./Reveal";
import { telLink, useCompany } from "../../../context/CompanyContext";
import { WEBSITE_NAME } from "../../../utils/constants";

export function Seo({ title, description }) {
    return (
        <Helmet>
            <title>{`${title} | ${WEBSITE_NAME}`}</title>
            <meta name="description" content={description} />
            <meta property="og:title" content={`${title} | ${WEBSITE_NAME}`} />
            <meta property="og:description" content={description} />
        </Helmet>
    );
}

export function PageHero({ eyebrow, title, text, children }) {
    return (
        <section className="page-hero">
            <div className="wrap">
                <span className="eyebrow">{eyebrow}</span>
                <h1>{title}</h1>
                {text && <p className="lead">{text}</p>}
                {children && <div className="actions">{children}</div>}
            </div>
        </section>
    );
}

export function Section({ eyebrow, title, text, tone = "", children, id }) {
    return (
        <section className={`section ${tone}`} id={id}>
            <div className="wrap">
                {title && (
                    <Reveal className="heading">
                        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
                        <h2>{title}</h2>
                        {text && <p className="lead">{text}</p>}
                    </Reveal>
                )}
                {children}
            </div>
        </section>
    );
}

export function Features({ items, columns = 3 }) {
    return (
        <div className={`grid cols-${columns}`}>
            {items.map((item, i) => (
                <Reveal key={item.title} className="card" delay={(i % columns) * 80}>
                    <span className="icon-box"><Icon name={item.icon} /></span>
                    <h3>{item.title}</h3>
                    <p>{item.text || item.description}</p>
                </Reveal>
            ))}
        </div>
    );
}

export function Steps({ items }) {
    return (
        <ol className="steps">
            {items.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 90}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                </Reveal>
            ))}
        </ol>
    );
}

export function Faq({ items }) {
    return (
        <div className="faq">
            {items.map(([question, answer]) => (
                <details key={question}>
                    <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
                    <p>{answer}</p>
                </details>
            ))}
        </div>
    );
}

export function CtaBand({ title = "Ready to make daily life easier?", text = "Tell us about your home or project and we will suggest what fits." }) {
    const company = useCompany();

    return (
        <section className="section">
            <Reveal className="wrap cta-band">
                <div>
                    <h2>{title}</h2>
                    <p>{text}</p>
                </div>
                <div className="actions">
                    <Link to="/contact" className="button amber">Get a free quote <ArrowRight size={18} /></Link>
                    <a href={telLink(company.phone)} className="button glass"><Phone size={18} /> Call us</a>
                </div>
            </Reveal>
        </section>
    );
}
