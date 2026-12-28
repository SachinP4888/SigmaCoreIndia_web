// All website wording lives here, so it can be edited in one place.

export const menu = [
    ["Home", "/"], ["Products", "/products"], ["Technology", "/technology"], ["App", "/mobile-app"],
    ["About", "/about"], ["Support", "/support"], ["Contact", "/contact"],
];

export const solutions = [
    {
        icon: "switch", title: "Feather-Touch Switchboards", link: "/products",
        text: "4, 6, and 8-module tempered glass touch panels built to drop directly into standard Indian modular wall boxes.",
        points: ["Toughened scratch-resistant glass", "Custom schedules & mood scenes", "Alexa & Google Home ready"],
    },
    {
        icon: "bulb", title: "Intelligent Lighting", link: "/products/smart-bulb",
        text: "Control brightness, schedules, and room ambiance from anywhere—or automate porch and corridor lights effortlessly.",
        points: ["Instant smartphone & voice control", "Automated sunrise/sunset timers", "Zero-hub plug-and-play setup"],
    },
    {
        icon: "water", title: "Smart Water Management", link: "/products/water-level-indicator",
        text: "Track overhead and underground tank levels in real time so you never waste water or run dry unexpectedly.",
        points: ["Live multi-level tank display", "Overflow & dry-run alerts", "Built for Indian residential tanks"],
    },
];

export const day = [
    { time: "6:30 AM", title: "Effortless Mornings", text: "Your geyser turns on automatically before you wake up, and bedroom lights gently brighten." },
    { time: "8:00 AM", title: "Zero Tank Guesswork", text: "Glance at your SigmaCore indicator to check exact water levels before starting the pump." },
    { time: "9:30 AM", title: "One-Tap 'Away' Mode", text: "Heading out? Shut off every fan, light, and heavy appliance across rooms with a single tap." },
    { time: "7:00 PM", title: "Welcoming Arrival", text: "Porch and living room lights switch on automatically at dusk before you even reach the gate." },
    { time: "11:00 PM", title: "Hands-Free Goodnight", text: "Say 'Goodnight' to Alexa or Google Assistant to power down the entire house from bed." },
];

export const reasons = [
    { icon: "factory", title: "100% In-House Engineering", text: "Designed, tested, and manufactured by SigmaCore India—giving you strict quality control and lasting reliability." },
    { icon: "home", title: "True Retrofit Compatibility", text: "Engineered to fit existing Indian standard modular wall boxes with zero civil work or messy rewiring." },
    { icon: "hand", title: "Intuitive for Every Generation", text: "Responsive capacitive touch at the wall for elders, smartphone app for tech users, and voice for everyone." },
    { icon: "shield", title: "Industrial-Grade Safety", text: "Built with fire-retardant enclosures, surge protection, and isolated load relays for complete peace of mind." },
    { icon: "refresh", title: "Future-Ready OTA Updates", text: "Receive new features, speed improvements, and security updates over-the-air without replacing hardware." },
    { icon: "support", title: "Direct Manufacturer Support", text: "Get fast technical assistance directly from our engineering and support team—never third-party middlemen." },
];

export const steps = [
    { title: "Share Your Floor Plan", text: "Tell us your room count, switchboard modules, and water tank setup via call or our quick enquiry form." },
    { title: "Receive a Custom BoQ", text: "Our team maps out the exact smart switchboards, lighting, and sensors needed with transparent pricing." },
    { title: "Quick Electrician Fitment", text: "Any local electrician can install our retrofit boards into your existing wall boxes in under 30 minutes." },
    { title: "Pair & Automate", text: "Connect to the SigmaCore app on Android or iOS, link Alexa/Google, and enjoy automated living." },
];

export const audiences = [
    { icon: "home", title: "Modern Homes & Villas", text: "Everyday convenience, energy savings, and accessible wall-or-voice control for families and elders." },
    { icon: "office", title: "Offices & Retail Spaces", text: "Eliminate after-hours power waste with scheduled lighting, AC cutoffs, and centralized control." },
    { icon: "hotel", title: "Hotels & Serviced Stays", text: "Elevate guest comfort with sleek glass touch panels while giving staff effortless master switching." },
    { icon: "builder", title: "Builders & Architects", text: "Differentiate residential and commercial projects with reliable Indian-made automation. Partner with us." },
];

export const faqs = [
    ["Do I need to rewire my house to install SigmaCore?", "No. Our smart switchboards are specifically engineered to fit standard Indian modular wall boxes using your existing wiring. A qualified electrician can retrofit them quickly."],
    ["Will the switches still work if Wi-Fi goes down?", "Yes, 100%. Every switchboard works manually via its capacitive glass touch panel at all times, and supports local Bluetooth control even without internet."],
    ["Is the SigmaCore app available on both Android and iOS?", "Yes. The SigmaCore mobile app supports both Android and iOS devices, letting you control rooms, set timers, and monitor status from anywhere."],
    ["Can multiple family members control the same home?", "Yes. You can securely share home or room access with family members so everyone can control devices from their own phone."],
    ["Does SigmaCore integrate with Alexa and Google Assistant?", "Yes. Link your SigmaCore account inside the Amazon Alexa or Google Home app to control lights, fans, and appliances hands-free."],
    ["How can I get a quotation or dealership details?", "Fill out the quick form on our Contact page with your requirements or project size, and our team will respond with a tailored quotation."],
];

export const appFeatures = [
    { icon: "switch", title: "Room-by-Room Control", text: "Check live on/off status and toggle any light, fan, or appliance from anywhere in the world." },
    { icon: "clock", title: "Smart Schedules & Timers", text: "Automate geysers, porch lights, and bedroom fans on daily routines to cut electricity bills." },
    { icon: "scene", title: "One-Tap Custom Scenes", text: "Create 'Movie Night', 'Away', or 'Goodnight' scenes that adjust multiple switches simultaneously." },
    { icon: "users", title: "Multi-User Family Access", text: "Share control with family members or office staff with instant real-time status sync." },
    { icon: "bell", title: "Real-Time Alerts", text: "Receive instant notifications for water tank levels, scheduled events, and device status." },
    { icon: "refresh", title: "Over-The-Air Firmware", text: "Keep your smart hardware running smoothly with one-tap wireless software upgrades." },
];

export const troubleshooting = [
    ["The device is not connecting to Wi-Fi", "Ensure your Wi-Fi router is broadcasting on the 2.4 GHz band, verify your password, and confirm strong signal near the switchboard before pairing again."],
    ["The app shows the device as offline", "Check that main power is active and your router has internet access. Toggling the MCB/supply off for 10 seconds usually restores cloud sync automatically."],
    ["Voice commands do not work", "Confirm your SigmaCore account is linked inside the Alexa or Google Home app, then say 'Alexa, discover devices' to refresh."],
    ["The water level indicator shows an inaccurate reading", "Inspect the tank sensor probes for scale buildup and verify the sensor cable is firmly connected. Contact support if calibration is needed."],
    ["A switch feels unusually hot or smells of burning", "Switch off the main MCB immediately and have a certified electrician inspect the load wiring before powering the board back on."],
];
