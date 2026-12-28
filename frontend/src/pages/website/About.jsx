import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Seo, PageHero, Section, Features, Steps, CtaBand } from "../../components/website/ui/Blocks";
import { reasons, audiences } from "../../data/content";

const values = [
    { icon: "hand", title: "Human-First Simplicity", text: "Smart technology should feel effortless for children, parents, and elders alike—never complicated." },
    { icon: "shield", title: "Uncompromising Electrical Safety", text: "Because our hardware sits inside your walls, every board is engineered with fire-retardant housings and surge isolation." },
    { icon: "support", title: "Transparent Engineering Advice", text: "We recommend only what fits your actual floor plan and wiring—no bloated packages or unnecessary hubs." },
];

const process = [
    { title: "Real-World Discovery", text: "We study everyday Indian household routines—from geyser schedules to overhead water tank checks." },
    { title: "Integrated R&D", text: "PCB hardware, embedded firmware, and companion mobile apps are architected together in-house." },
    { title: "Precision Manufacturing", text: "Every unit undergoes strict load, thermal, and wireless reliability testing before leaving our facility." },
    { title: "Continuous Evolution", text: "Customer feedback and over-the-air firmware updates keep every installed system getting better over time." },
];

function About() {
    return (
        <>
            <Seo
                title="About SigmaCore India"
                description="SigmaCore India designs and manufactures retrofit smart home automation hardware, touch switchboards, and water controllers in India."
            />
            <PageHero
                eyebrow="About SigmaCore India"
                title="Indian-Engineered Automation Built for Everyday Living"
                text="We design and manufacture reliable, retrofit-ready smart switchboards, intelligent lighting, and water management systems—built from the ground up for Indian homes."
            >
                <Link to="/products" className="button amber">
                    Explore Our Range <ArrowRight size={18} />
                </Link>
            </PageHero>

            <Section>
                <div className="split">
                    <div>
                        <span className="eyebrow">Our Mission</span>
                        <h2>Eliminate Daily Friction, Elevate Modern Comfort</h2>
                    </div>
                    <div>
                        <p className="lead">
                            Walking room to room to switch off lights. Climbing stairs to check if the water tank is full. Worrying whether an appliance was left running.
                        </p>
                        <p>
                            These small daily chores add up. At SigmaCore India, we build hardware that quietly takes care of them—fitting directly into standard Indian modular wall boxes with zero rewiring. Because we control both design and manufacturing in-house, every product is built to last and backed directly by the engineers who created it.
                        </p>
                    </div>
                </div>
            </Section>

            <Section tone="tint" eyebrow="Core Principles" title="What Guides Every Product We Build">
                <Features items={values} />
            </Section>

            <Section eyebrow="Our Process" title="From Everyday Problem to Engineered Product">
                <Steps items={process} />
            </Section>

            <Section tone="tint" eyebrow="The SigmaCore Advantage" title="Why Homeowners & Builders Trust Us">
                <Features items={reasons} />
            </Section>

            <Section eyebrow="Who We Serve" title="Built for Residences, Workplaces & Projects">
                <Features items={audiences} columns={4} />
            </Section>

            <CtaBand
                title="Partner With SigmaCore India"
                text="Whether you are upgrading a single home, wiring a commercial project, or exploring dealership opportunities—our team is ready to help."
            />
        </>
    );
}

export default About;
