import {
    ToggleRight, Lightbulb, Droplets, Factory, House, Hand, ShieldCheck, RefreshCw, Headset, Building2,
    Hotel, HardHat, Clock3, Sparkles, Users, Bell, Wifi, Bluetooth, Cloud, Lock, Smartphone, Mic, Zap,
} from "lucide-react";

const icons = {
    switch: ToggleRight, bulb: Lightbulb, water: Droplets, factory: Factory, home: House, hand: Hand,
    shield: ShieldCheck, refresh: RefreshCw, support: Headset, office: Building2, hotel: Hotel, builder: HardHat,
    clock: Clock3, scene: Sparkles, users: Users, bell: Bell, wifi: Wifi, bluetooth: Bluetooth, cloud: Cloud,
    lock: Lock, phone: Smartphone, mic: Mic, zap: Zap,
};

function Icon({ name, size = 24 }) {
    const Shape = icons[name] || Sparkles;
    return <Shape size={size} aria-hidden="true" />;
}

export default Icon;
