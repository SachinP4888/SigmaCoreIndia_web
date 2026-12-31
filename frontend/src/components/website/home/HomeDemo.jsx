import { useEffect, useState } from "react";
import { Lightbulb, Fan, Tv, AirVent, Flame, Lamp, Droplets, Speaker, Power } from "lucide-react";
import "./HomeDemo.css";

const DEVICES = [
    { id: "light", label: "Light", Icon: Lightbulb },
    { id: "fan", label: "Fan", Icon: Fan },
    { id: "tv", label: "TV", Icon: Tv },
    { id: "ac", label: "AC", Icon: AirVent },
    { id: "geyser", label: "Geyser", Icon: Flame },
    { id: "music", label: "Speaker", Icon: Speaker },
    { id: "porch", label: "Porch", Icon: Lamp },
    { id: "pump", label: "Pump", Icon: Droplets },
];

const ROOMS = [
    { name: "Living room", ids: ["light", "tv", "music"] },
    { name: "Bedroom", ids: ["fan", "ac"] },
    { name: "Bathroom", ids: ["geyser"] },
    { name: "Porch & tank", ids: ["porch", "pump"] },
];

const ALL_OFF = Object.fromEntries(DEVICES.map((d) => [d.id, false]));

export default function HomeDemo() {
    const [on, setOn] = useState({ ...ALL_OFF, light: true, fan: true, tv: true });
    const [saved, setSaved] = useState(null);
    const [level, setLevel] = useState(35);

    const count = Object.values(on).filter(Boolean).length;
    const restoreCount = saved ? Object.values(saved).filter(Boolean).length : DEVICES.length;

    // Tank fills while the pump runs and drains slowly otherwise
    useEffect(() => {
        const id = setInterval(() => {
            setLevel((v) => (on.pump ? Math.min(100, v + 2) : Math.max(20, v - 1)));
        }, 250);
        return () => clearInterval(id);
    }, [on.pump]);

    // Auto cut-off when the tank is full
    useEffect(() => {
        if (level >= 100 && on.pump) setOn((s) => ({ ...s, pump: false }));
    }, [level, on.pump]);

    const toggle = (id) => {
        if (id === "pump" && level >= 100) setLevel(35);
        setOn((s) => ({ ...s, [id]: !s[id] }));
    };

    // One button: turn everything off, then bring back the same appliances
    const master = () => {
        if (count > 0) {
            setSaved(on);
            setOn(ALL_OFF);
        } else {
            if (saved?.pump && level >= 100) setLevel(35);
            setOn(saved ?? Object.fromEntries(DEVICES.map((d) => [d.id, true])));
        }
    };

    return (
        <div className="house demo">
            <div className="demo-roof" aria-hidden="true" />
            <div className="demo-rooms" aria-hidden="true">
                {ROOMS.map((room) => (
                    <div key={room.name} className={`demo-room ${on.light && room.ids.length > 1 && !room.ids.includes("pump") ? "lit" : ""}`}>
                        <small>{room.name}</small>
                        {room.ids.map((id) => {
                            const { Icon } = DEVICES.find((d) => d.id === id);
                            return (
                                <span key={id} className={`demo-item demo-${id} ${on[id] ? "on" : ""}`}>
                                    <Icon size={26} />
                                </span>
                            );
                        })}
                        {room.ids.includes("pump") && (
                            <>
                                <span className="demo-tank"><span style={{ height: `${level}%` }} /></span>
                                <b>{level}%</b>
                            </>
                        )}
                    </div>
                ))}
            </div>

            <div className="house-controls demo-controls">
                {DEVICES.map(({ id, label, Icon }) => (
                    <button key={id} type="button" aria-pressed={on[id]} onClick={() => toggle(id)}>
                        <Icon size={18} />
                        {label}
                    </button>
                ))}
                <button type="button" className={`all-off ${count ? "" : "restore"}`} onClick={master}>
                    <Power size={18} />
                    {count ? `Turn all off (${count} on)` : `Turn ${restoreCount} back on`}
                </button>
            </div>
        </div>
    );
}
