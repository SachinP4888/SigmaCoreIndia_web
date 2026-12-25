// All website wording lives here, so it can be edited in one place.

export const menu = [
    ["Home", "/"], ["Products", "/products"], ["Technology", "/technology"], ["App", "/mobile-app"],
    ["About", "/about"], ["Support", "/support"], ["Contact", "/contact"],
];

export const solutions = [
    {
        icon: "switch", title: "Smart Switch Boards", link: "/products",
        text: "4, 6 and 8 module touch boards that work by hand, by phone or by voice.",
        points: ["Glass touch panel", "Schedules and scenes", "Alexa and Google Assistant"],
    },
    {
        icon: "bulb", title: "Smart Lighting", link: "/products/smart-bulb",
        text: "Switch and dim your lights from anywhere, and let timers handle mornings and evenings.",
        points: ["Phone and voice control", "Automatic timings", "Simple setup"],
    },
    {
        icon: "water", title: "Water Management", link: "/products/water-level-indicator",
        text: "Know how much water is in your tank without climbing up to look.",
        points: ["Level at a glance", "Act before overflow", "Avoid a dry tank"],
    },
];

export const day = [
    { time: "6:30 AM", title: "Good morning", text: "Bedroom light comes on softly. The geyser switch starts on its schedule." },
    { time: "8:00 AM", title: "Water check", text: "One look at the indicator tells you whether to run the pump today." },
    { time: "9:30 AM", title: "Leaving home", text: "One tap switches off every connected light and fan." },
    { time: "7:00 PM", title: "Welcome back", text: "Porch and hall lights are already on when you reach the door." },
    { time: "11:00 PM", title: "Good night", text: "Say it to your voice assistant. No walking around the house." },
];

export const reasons = [
    { icon: "factory", title: "Made by us", text: "We design and manufacture our own equipment, so we know every part of it." },
    { icon: "home", title: "Fits real homes", text: "Switch boards are made for standard modular wall boxes." },
    { icon: "hand", title: "Easy for everyone", text: "Touch panel at the wall, app on the phone, or simply your voice." },
    { icon: "shield", title: "Built with safety in mind", text: "Fire resistant body material and load protection on our switch boards." },
    { icon: "refresh", title: "Improves over time", text: "Over-the-air updates bring improvements without replacing the device." },
    { icon: "support", title: "Direct support", text: "Talk to the people who build the product, not a reseller." },
];

export const steps = [
    { title: "Tell us about your space", text: "Rooms, appliances and water tank. A short call or form is enough." },
    { title: "Get a suggestion", text: "We recommend the right boards, bulbs and indicator, with a quotation." },
    { title: "Install", text: "A qualified electrician fits the devices into your wiring." },
    { title: "Set up and enjoy", text: "Connect to Wi-Fi, name your rooms and create your first schedule." },
];

export const audiences = [
    { icon: "home", title: "Homes and villas", text: "Comfort for the whole family, including elders who find switches hard to reach." },
    { icon: "office", title: "Offices and shops", text: "Make sure lights and fans are off after closing time." },
    { icon: "hotel", title: "Hotels and rentals", text: "Simple control for guests and easy switching for staff." },
    { icon: "builder", title: "Builders and electricians", text: "Offer automation in new projects. Ask us about dealership." },
];

export const faqs = [
    ["Do I need to rewire my house?", "Usually not completely. Our switch boards fit standard modular wall boxes. An electrician should check your wiring before installation."],
    ["Do the switches work without internet?", "Yes. The touch panel works at the wall, and Bluetooth allows control nearby. Internet is needed to control devices from outside your home."],
    ["Which phones are supported?", "The SigmaCore app is for Android and iOS. Contact us for the current download link."],
    ["Can my family use it too?", "Yes. Device sharing lets family members control the home from their own phones."],
    ["Does it work with Alexa and Google Assistant?", "Our smart switch boards are designed to work with both."],
    ["How do I get a price?", "Send us the form on the Contact page with what you need, and we will reply with a quotation."],
];

export const appFeatures = [
    { icon: "switch", title: "Control every switch", text: "See each room and switch things on or off from anywhere." },
    { icon: "clock", title: "Schedules and timers", text: "Set daily timings once and forget about them." },
    { icon: "scene", title: "Scenes", text: "Movie night or good night: several devices change with one tap." },
    { icon: "users", title: "Family sharing", text: "Give your family access from their own phones." },
    { icon: "bell", title: "Notifications", text: "Stay informed about what is happening at home." },
    { icon: "refresh", title: "Device updates", text: "Install new device software over the air." },
];

export const troubleshooting = [
    ["The device is not connecting to Wi-Fi", "Check that your router uses the 2.4 GHz band, the password is correct and the signal reaches the device. Then restart the router and try pairing again."],
    ["The app shows the device as offline", "Confirm the device has power and your home internet is working. Switching its supply off and on again often restores the connection."],
    ["Voice commands do not work", "Make sure the SigmaCore account is linked inside the Alexa or Google Home app, then ask it to discover devices again."],
    ["The water level looks wrong", "Check that the sensor is fixed firmly in the tank and its cable is not damaged. If it still reads wrongly, contact us."],
    ["A switch is hot, sparking or smells of burning", "Turn off the main supply immediately and call a qualified electrician. Do not use the board until it has been checked."],
];
