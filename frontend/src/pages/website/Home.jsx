import { Link } from "react-router-dom";
import { ArrowRight, Check, Wifi } from "lucide-react";

import HomeDemo from "../../components/website/home/HomeDemo";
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
                <div className="hero-grid-bg" aria-hidden="true" />
                <div className="hero-glow hero-glow-left" aria-hidden="true" />
                <div className="hero-glow hero-glow-right" aria-hidden="true" />

                <div className="wrap hero-grid">
                    <div className="hero-content">
                        <div className="hero-badge-row">
                            <span className="eyebrow">
                                <span className="pulse-dot" /> Make in India Hardware
                            </span>
                            <span className="hero-pill">Zero Rewiring • Retrofit</span>
                        </div>

                        <h1>
                            Intelligent Homes,
                            <em>Built for India.</em>
                        </h1>

                        <p className="lead">
                            Upgrade your existing switchboards to capacitive tempered-glass touch panels, automated water-level controllers, and smart lighting—controlled by{" "}
                            <strong>touch, mobile app, or voice</strong>.
                        </p>

                        <div className="actions">
                            <Link to="/products" className="button amber hero-cta-primary">
                                Explore Smart Range <ArrowRight size={18} />
                            </Link>
                            <Link to="/contact" className="button glass hero-cta-secondary">
                                Book Free Consultation
                            </Link>
                        </div>

                        <ul className="ticks">
                            {[
                                "Dual Wi-Fi + Bluetooth Mesh",
                                "Works with Alexa & Google Home",
                                "Fits Standard Indian Modular Boxes",
                            ].map((t) => (
                                <li key={t}>
                                    <span className="tick-icon">
                                        <Check size={13} />
                                    </span>
                                    {t}
                                </li>
                            ))}
                        </ul>

                        <div className="hero-metrics">
                            <div className="metric-item">
                                <strong>&lt; 30 Min</strong>
                                <span>Retrofit Install</span>
                            </div>
                            <div className="metric-divider" />
                            <div className="metric-item">
                                <strong>100%</strong>
                                <span>In-House R&amp;D</span>
                            </div>
                            <div className="metric-divider" />
                            <div className="metric-item">
                                <strong>24/7</strong>
                                <span>Offline + Cloud Sync</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual-stage">
                        <div className="hero-stage-header">
                            <div className="stage-status">
                                <span className="status-dot" />
                                <span>Interactive Live Demo — Try the Switches</span>
                            </div>
                            <span className="stage-tag">
                                <Wifi size={14} /> Connected
                            </span>
                        </div>

                        <HomeDemo />

                        {/* <div className="hero-hardware-dock">
                            <Link to="/products" className="dock-item">
                                <img src="/images/products/8-module.svg" alt="8-Module Smart Touch Switch" />
                                <div>
                                    <strong>Touch Switchboards</strong>
                                    <span>2M to 12M Glass Panels</span>
                                </div>
                            </Link>
                            <Link to="/products" className="dock-item">
                                <img src="/images/products/water-level-indicator.svg" alt="Water Level Controller" />
                                <div>
                                    <strong>Water Automation</strong>
                                    <span>Auto Pump &amp; Tank Guard</span>
                                </div>
                            </Link>
                            <Link to="/products" className="dock-item">
                                <img src="/images/products/smart-bulb.svg" alt="Smart RGBCW Bulb" />
                                <div>
                                    <strong>Smart Lighting</strong>
                                    <span>16M Colors &amp; Schedules</span>
                                </div>
                            </Link>
                        </div> */}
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
