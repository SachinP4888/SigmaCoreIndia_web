import { Link } from "react-router-dom";
import { Download, Lightbulb, Fan, Droplets, Tv, ArrowRight, Check } from "lucide-react";
import { useState } from "react";

import { Seo, PageHero, Section, Features, Steps, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getDownloads } from "../../services/downloadService";
import { appFeatures } from "../../data/content";

const setup = [
    { title: "Download the App", text: "Install the official SigmaCore app on your Android or iOS smartphone." },
    { title: "Create Your Home Profile", text: "Sign in securely so your rooms, scenes, and schedules stay synced across devices." },
    { title: "Quick Wi-Fi Pairing", text: "Connect each switchboard or smart device to your 2.4 GHz Wi-Fi in seconds." },
    { title: "Automate & Share", text: "Name your rooms, build daily timers, and invite family members with one tap." },
];

const demo = [
    ["Living Room Light", Lightbulb],
    ["Ceiling Fan", Fan],
    ["Water Pump", Droplets],
    ["Entertainment Unit", Tv],
];

function Phone() {
    const [on, setOn] = useState({ "Living Room Light": true, "Water Pump": true });
    return (
        <div className="phone">
            <p>Welcome Home</p>
            <strong>SigmaCore Smart Home</strong>
            <div className="tiles">
                {demo.map(([name, Glyph]) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={!!on[name]}
                        onClick={() => setOn({ ...on, [name]: !on[name] })}
                    >
                        <Glyph size={22} /> {name} <small>{on[name] ? "Active • On" : "Standby • Off"}</small>
                    </button>
                ))}
            </div>
            <small>Interactive preview — tap any tile to test</small>
        </div>
    );
}

function MobileApp() {
    const { data } = useFetch(getDownloads);
    const apps = (data || []).filter((d) => d.type === "Mobile App" && d.file);

    return (
        <>
            <Seo
                title="SigmaCore Mobile App — Android & iOS"
                description="Control your SigmaCore smart switchboards, lighting, and water level controllers from anywhere on Android and iOS."
            />
            <PageHero
                eyebrow="Companion Mobile App"
                title="Complete Control of Your Home, Wherever You Are"
                text="Monitor live switch status, automate daily schedules, trigger one-tap scenes, and share access with your family from Android or iOS."
            >
                {apps.map((a) => (
                    <a key={a.id} href={a.file} className="button amber" download>
                        <Download size={18} /> {a.title}
                    </a>
                ))}
                {!apps.length && (
                    <Link to="/contact" className="button amber">
                        Request App Download Link <ArrowRight size={18} />
                    </Link>
                )}
            </PageHero>

            <Section>
                <div className="split">
                    <Phone />
                    <div>
                        <span className="eyebrow">Intuitive Interface</span>
                        <h2>Designed to Be Effortless for the Whole Family</h2>
                        <p className="lead">
                            Clean room-by-room controls, instant status feedback, and one-tap mood scenes—try tapping the interactive tiles on the phone preview.
                        </p>
                        <ul className="checklist" style={{ marginTop: "20px" }}>
                            <li><Check size={17} /> Instant cloud sync + local Bluetooth fallback</li>
                            <li><Check size={17} /> Seamless Amazon Alexa &amp; Google Home linking</li>
                            <li><Check size={17} /> Granular room sharing for family &amp; guests</li>
                        </ul>
                    </div>
                </div>
            </Section>

            <Section tone="tint" eyebrow="App Capabilities" title="Everything You Need in One Clean App">
                <Features items={appFeatures} />
            </Section>

            <Section eyebrow="Quick Onboarding" title="Up and Running in Under 5 Minutes">
                <Steps items={setup} />
            </Section>

            <CtaBand
                title="Need Help Pairing Your Devices?"
                text="Our technical support specialists can walk you through app setup, schedules, and voice assistant linking."
            />
        </>
    );
}

export default MobileApp;
