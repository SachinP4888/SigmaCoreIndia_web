import { Link } from "react-router-dom";
import { Download, Lightbulb, Fan, Droplets, Tv } from "lucide-react";
import { useState } from "react";

import { Seo, PageHero, Section, Features, Steps, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getDownloads } from "../../services/downloadService";
import { appFeatures } from "../../data/content";

const setup = [
    { title: "Install the app", text: "Get the SigmaCore app for your Android or iOS phone." },
    { title: "Create your account", text: "Sign up so your devices stay linked to you." },
    { title: "Add devices", text: "Connect each device to your 2.4 GHz Wi-Fi by following the steps on screen." },
    { title: "Name and schedule", text: "Arrange devices by room and set your first timer." },
];
const demo = [["Hall light", Lightbulb], ["Ceiling fan", Fan], ["Water pump", Droplets], ["TV point", Tv]];

function Phone() {
    const [on, setOn] = useState({ "Hall light": true });
    return (
        <div className="phone">
            <p>Good evening</p>
            <strong>My home</strong>
            <div className="tiles">
                {demo.map(([name, Glyph]) => (
                    <button key={name} type="button" aria-pressed={!!on[name]} onClick={() => setOn({ ...on, [name]: !on[name] })}>
                        <Glyph size={22} /> {name} <small>{on[name] ? "On" : "Off"}</small>
                    </button>
                ))}
            </div>
            <small>Illustration of app controls</small>
        </div>
    );
}

function MobileApp() {
    const { data } = useFetch(getDownloads);
    const apps = (data || []).filter((d) => d.type === "Mobile App" && d.file);

    return (
        <>
            <Seo title="Mobile App" description="Control your Sigma Core smart home from your phone." />
            <PageHero eyebrow="Mobile app" title="Your whole home in your pocket" text="Switch, schedule and share control of your devices from your phone.">
                {apps.map((a) => <a key={a.id} href={a.file} className="button amber" download><Download size={18} /> {a.title}</a>)}
                {!apps.length && <Link to="/contact" className="button amber">Ask for the app link</Link>}
            </PageHero>
            <Section>
                <div className="split">
                    <Phone />
                    <div>
                        <h2>Simple enough for the whole family</h2>
                        <p className="lead">Large buttons, rooms you name yourself and one tap scenes. Try the buttons on the phone.</p>
                    </div>
                </div>
            </Section>
            <Section tone="tint" eyebrow="Features" title="What you can do">
                <Features items={appFeatures} />
            </Section>
            <Section eyebrow="Setup" title="Get started in minutes">
                <Steps items={setup} />
            </Section>
            <CtaBand title="Need help setting it up?" text="Our team can guide you through pairing and scheduling." />
        </>
    );
}

export default MobileApp;
