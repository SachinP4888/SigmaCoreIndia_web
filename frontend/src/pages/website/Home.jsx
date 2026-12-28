import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";

import SmartHouse from "../../components/website/home/SmartHouse";
import ProductCard from "../../components/website/ui/ProductCard";
import Reveal from "../../components/website/ui/Reveal";
import Icon from "../../components/website/ui/Icon";
import { Seo, Section, Features, Steps, Faq, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getProducts } from "../../services/productService";
import { solutions, day, reasons, steps, audiences, faqs } from "../../data/content";

function Home() {
    const { data } = useFetch(getProducts);
    const featured = (data || []).filter((p) => p.featured !== false).slice(0, 6);

    return (
        <>
            <Seo
                title="Smart Home Automation Engineered in India"
                description="SigmaCore India designs and manufactures retrofit smart touch switchboards, intelligent lighting, and water level controllers."
            />

            <section className="hero hero-upgraded">
                <div className="hero-glow hero-glow-left" aria-hidden="true" />
                <div className="hero-glow hero-glow-right" aria-hidden="true" />

                <div className="wrap hero-grid">
                    <div className="hero-content">
                        <div className="hero-badge-row">
                            <span className="eyebrow">
                                <span className="pulse-dot" /> Engineered &amp; Manufactured in India
                            </span>
                            <span className="hero-pill">Retrofit Ready • Zero Rewiring</span>
                        </div>

                        <h1>
                            Upgrade to a Smarter Home, <em>Effortlessly.</em>
                        </h1>

                        <p className="lead">
                            From feather-touch glass switchboards to automated water-level controllers and intelligent lighting—SigmaCore builds reliable, Indian-made automation you control by{" "}
                            <strong>touch, smartphone, or voice</strong>.
                        </p>

                        <div className="actions">
                            <Link to="/products" className="button amber hero-cta-primary">
                                Explore Smart Range <ArrowRight size={18} />
                            </Link>
                            <Link to="/contact" className="button glass hero-cta-secondary">
                                Request Free Consultation
                            </Link>
                        </div>

                        <ul className="ticks">
                            {[
                                "Dual Wi-Fi + Bluetooth Control",
                                "Works with Alexa & Google Home",
                                "iOS, Android & Feather-Touch",
                            ].map((t) => (
                                <li key={t}>
                                    <span className="tick-icon">
                                        <Check size={14} />
                                    </span>
                                    {t}
                                </li>
                            ))}
                        </ul>

                        <div className="hero-metrics">
                            <div className="metric-item">
                                <strong>100%</strong>
                                <span>In-House R&amp;D</span>
                            </div>
                            <div className="metric-divider" />
                            <div className="metric-item">
                                <strong>&lt; 30 Min</strong>
                                <span>Retrofit Install</span>
                            </div>
                            <div className="metric-divider" />
                            <div className="metric-item">
                                <strong>24/7</strong>
                                <span>App &amp; Voice Sync</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual-stage">
                        <div className="hero-visual-card">
                            <SmartHouse />
                        </div>
                    </div>
                </div>
            </section>

            <Section
                eyebrow="Core Solutions"
                title="Three Pillars of Effortless Living"
                text="Start with a single room or automate your entire property—expand anytime without rewiring."
            >
                <div className="grid cols-3">
                    {solutions.map((s, i) => (
                        <Reveal key={s.title} className="card solution" delay={i * 90}>
                            <span className="icon-box">
                                <Icon name={s.icon} size={28} />
                            </span>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                            <ul className="checklist">
                                {s.points.map((p) => (
                                    <li key={p}>
                                        <Check size={16} /> {p}
                                    </li>
                                ))}
                            </ul>
                            <Link to={s.link} className="more">
                                Explore details <ArrowRight size={17} />
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </Section>

            <Section tone="tint" eyebrow="Product Lineup" title="Engineered for Everyday Reliability">
                <div className="grid cols-3">
                    {featured.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
                <p className="center-row">
                    <Link to="/products" className="button outline">
                        View Complete Catalog <ArrowRight size={17} />
                    </Link>
                </p>
            </Section>

            <Section
                tone="dark"
                eyebrow="A Day With SigmaCore"
                title="Automation That Adapts to Your Routine"
                text="See how connected switchboards, lighting, and water sensors simplify your day from morning to night."
            >
                <ol className="timeline">
                    {day.map((d, i) => (
                        <Reveal as="li" key={d.time} delay={i * 80}>
                            <time>{d.time}</time>
                            <h3>{d.title}</h3>
                            <p>{d.text}</p>
                        </Reveal>
                    ))}
                </ol>
            </Section>

            <Section eyebrow="Why Choose SigmaCore" title="Built for Indian Homes, Backed by Direct Support">
                <Features items={reasons} />
            </Section>

            <Section tone="tint" eyebrow="Simple Onboarding" title="Go Smart in Four Easy Steps">
                <Steps items={steps} />
            </Section>

            <Section eyebrow="Built For Every Space" title="Tailored for Homes, Workplaces & Projects">
                <Features items={audiences} columns={4} />
            </Section>

            <Section tone="tint" eyebrow="Common Questions" title="Everything You Need to Know">
                <Faq items={faqs} />
            </Section>

            <CtaBand />
        </>
    );
}

export default Home;
