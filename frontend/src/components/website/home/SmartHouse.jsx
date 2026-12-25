import { useEffect, useState } from "react";
import { Lightbulb, Droplets, Moon } from "lucide-react";

// An interactive picture of a smart home. It only changes what is on screen.
function SmartHouse() {
    const [rooms, setRooms] = useState({ bedroom: true, hall: true, kitchen: false });
    const [pump, setPump] = useState(false);
    const [level, setLevel] = useState(40);

    useEffect(() => {
        if (!pump) return undefined;
        const timer = setInterval(() => setLevel((l) => Math.min(l + 3, 100)), 180);
        return () => clearInterval(timer);
    }, [pump]);

    useEffect(() => {
        if (level >= 100) setPump(false);
    }, [level]);

    const toggle = (room) => setRooms((r) => ({ ...r, [room]: !r[room] }));
    const startPump = () => {
        if (level >= 100) setLevel(25);
        setPump((p) => !p);
    };

    const room = (name, x, y, w, label) => (
        <g className={`room ${rooms[name] ? "on" : ""}`}>
            <rect x={x} y={y} width={w} height="112" rx="10" />
            <path className="beam" d={`M${x + w / 2 - 8} ${y + 26} L${x + w / 2 - 46} ${y + 100} H${x + w / 2 + 46} L${x + w / 2 + 8} ${y + 26}Z`} />
            <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + 14} />
            <circle cx={x + w / 2} cy={y + 24} r="10" />
            <text x={x + 14} y={y + 100}>{label}</text>
        </g>
    );

    return (
        <div className="house">
            <svg viewBox="0 0 520 380" role="img" aria-label={`Smart home: water tank ${level} percent full`}>
                <path className="roof" d="M30 130 L220 30 L410 130Z" />
                <rect className="wall" x="50" y="128" width="340" height="236" rx="14" />
                {room("bedroom", 64, 140, 156, "Bedroom")}
                {room("kitchen", 228, 140, 148, "Kitchen")}
                {room("hall", 64, 260, 312, "Living hall")}
                <g className="tank">
                    <rect x="420" y="80" width="76" height="120" rx="14" />
                    <rect className="water" x="426" y={194 - level * 1.08} width="64" height={level * 1.08} rx="8" />
                    <text x="458" y="66" textAnchor="middle">{level}%</text>
                    <path className={`pipe ${pump ? "flow" : ""}`} d="M458 364 V200" />
                </g>
                <path className="ground" d="M10 366 H510" />
            </svg>
            <div className="house-controls">
                {Object.keys(rooms).map((name) => (
                    <button key={name} type="button" aria-pressed={rooms[name]} onClick={() => toggle(name)}>
                        <Lightbulb size={17} /> {name === "hall" ? "Hall" : name[0].toUpperCase() + name.slice(1)}
                    </button>
                ))}
                <button type="button" aria-pressed={pump} onClick={startPump}>
                    <Droplets size={17} /> {pump ? "Filling" : "Run pump"}
                </button>
                <button type="button" className="all-off" onClick={() => { setRooms({ bedroom: false, hall: false, kitchen: false }); setPump(false); }}>
                    <Moon size={17} /> Good night
                </button>
            </div>
        </div>
    );
}

export default SmartHouse;
