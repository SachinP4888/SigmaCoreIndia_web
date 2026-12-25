import { Link } from "react-router-dom";

import { Seo, PageHero, Section, Features, Steps, CtaBand } from "../../components/website/ui/Blocks";
import { reasons, audiences } from "../../data/content";

const values = [
    { icon: "hand", title: "Simplicity", text: "If a feature is hard to use, it has not made life easier." },
    { icon: "shield", title: "Responsibility", text: "Electrical products sit inside your walls. We treat that seriously." },
    { icon: "support", title: "Honest help", text: "We suggest what you need, and say so when you do not need more." },
];
const process = [
    { title: "Listen", text: "We start from everyday problems people describe." },
    { title: "Design", text: "Electronics, firmware and enclosure are planned together." },
    { title: "Manufacture", text: "We build the equipment ourselves." },
    { title: "Support", text: "Feedback from real use shapes the next version." },
];

function About() {
    return (
        <>
            <Seo title="About us" description="Sigma Core India designs and manufactures home automation equipment." />
            <PageHero eyebrow="About us" title="We build things that make life easier" text="Sigma Core India designs and manufactures home automation equipment, from smart switch boards to water level indicators.">
                <Link to="/products" className="button amber">See what we make</Link>
            </PageHero>
            <Section>
                <div className="split">
                    <div>
                        <span className="eyebrow">Our purpose</span>
                        <h2>Less running around, more living</h2>
                    </div>
                    <div>
                        <p className="lead">Getting up to switch off a light. Climbing to the roof to check the tank. Wondering whether something was left on.</p>
                        <p>These are small jobs, but they happen every day. We make equipment that handles them, using technology that stays out of your way. Because we design and manufacture it ourselves, we can improve it based on what our customers tell us.</p>
                    </div>
                </div>
            </Section>
            <Section tone="tint" eyebrow="What we value" title="How we decide what to build">
                <Features items={values} />
            </Section>
            <Section eyebrow="How we work" title="From problem to product">
                <Steps items={process} />
            </Section>
            <Section tone="tint" eyebrow="Why choose us" title="What you get with Sigma Core">
                <Features items={reasons} />
            </Section>
            <Section eyebrow="Who we serve" title="Homes, businesses and partners">
                <Features items={audiences} columns={4} />
            </Section>
            <CtaBand title="Work with us" text="Customers, electricians, builders and dealers are welcome to get in touch." />
        </>
    );
}

export default About;
