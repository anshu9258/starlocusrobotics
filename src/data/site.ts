export const site = {
  name: "Starlocus Robotics Pvt Ltd",
  short: "Starlocus Robotics",
  tagline: "Robotics & IoT",
  phone: "+91-9838389193",
  phoneHref: "tel:+919838389193",
  email: "starlocusrobotics@gmail.com",
  website: "www.starlocusrobotics.com",
  address: "C-125/129, Arya Nagar, Gorakhpur, UP 273015",
  founder: { name: "Ashok Singh", role: "Founder & CEO" },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/#team", label: "Our Team" },
  { href: "/contact", label: "Contact" },
] as const;

export type Product = {
  slug: string;
  name: string;
  summary: string;
  image: string;
  tag: string;
};

// Demo content — replace with real products before launch.
export const products: Product[] = [
  { slug: "service-robot", name: "Service Robot", summary: "Autonomous serving robot for restaurants, hotels and hospitals with touch display and tray.", image: "/images/robot-waiter.jpg", tag: "Robotics" },
  { slug: "hospitality-robot", name: "Hospitality Robot", summary: "Delivers orders to the table, avoids obstacles and greets guests with an interactive screen.", image: "/images/robot-restaurant.jpg", tag: "Robotics" },
  { slug: "iot-gateway", name: "5G IoT Gateway", summary: "Connect sensors, machines and devices over 5G, Wi-Fi and cloud with secure data pipelines.", image: "/images/5g-city.jpg", tag: "IoT" },
  { slug: "smart-city", name: "Smart City Platform", summary: "Monitor and manage connected infrastructure with a live dashboard and analytics.", image: "/images/smart-city.jpg", tag: "IoT" },
  { slug: "industrial-automation", name: "Industrial Automation", summary: "Robotic arms and sensor networks that bring automation and data to your shop floor.", image: "/images/5g-banner.jpg", tag: "Automation" },
];

export const slides = [
  { image: "/images/robot-waiter.jpg", title: "Robots that serve, deliver and assist", text: "Intelligent service robots built for restaurants, hotels and hospitals.", cta: { href: "/products", label: "View Products" } },
  { image: "/images/5g-banner.jpg", title: "Connected by 5G & IoT", text: "Smart devices and sensors working together, in real time.", cta: { href: "/about", label: "About Us" } },
  { image: "/images/smart-city.jpg", title: "Smarter cities, smarter business", text: "IoT platforms that turn data into decisions.", cta: { href: "/contact", label: "Get in Touch" } },
];

export const team: { name: string; role: string; detail?: string; image?: string }[] = [
  { name: "Ashok Sharma", role: "Founder", detail: "M.Tech (Electrical Engineering), IIT Kanpur" },
  { name: "Hansraj Sharma", role: "Co-Founder", detail: "M.Tech (Computer Science), IIT Roorkee" },
  { name: "Jitendra Bahadur Singh", role: "Supply Chain Management", detail: "Ex-Navy Engineer" },
  { name: "Pooja Chaudhary", role: "Admin", detail: "MBA" },
];

// logo = file in /public/logos; without it a text wordmark is shown.
export const partners: { name: string; logo?: string; zoom?: number; label?: boolean }[] = [
  { name: "Microchip", logo: "/logos/microchip.svg" },
  { name: "Espressif", logo: "/logos/espressif.svg" },
  { name: "STMicroelectronics", logo: "/logos/stmicroelectronics.svg" },
  { name: "Arm", logo: "/logos/arm.svg" },
  { name: "u-blox", logo: "/logos/ublox.svg" },
  { name: "Digi-Key", logo: "/logos/digikey.svg" },
  { name: "SIMCom", logo: "/logos/simcom.png" },
  { name: "Quectel", logo: "/logos/quectel.jpg", zoom: 1.5, label: true },
  { name: "Mouser", logo: "/logos/mouser.png" },
  { name: "element14" },
  { name: "Arrow", logo: "/logos/arrow.svg" },
];

export const protocols: { name: string; logos: string[] }[] = [
  { name: "GSM 2G", logos: ["/logos/gsm.svg"] },
  { name: "NB-IoT", logos: [] },
  { name: "LTE Cat-1 / Cat-M", logos: ["/logos/lte.jpg"] },
  { name: "BLE", logos: ["/logos/bluetooth.svg"] },
  { name: "LoRa", logos: ["/logos/lorawan.svg"] },
  { name: "RFID / NFC", logos: ["/logos/rfid.svg", "/logos/nfc.svg"] },
  { name: "WebRTC", logos: ["/logos/webrtc.svg"] },
  { name: "5G", logos: ["/logos/5g.png"] },
];

export const segments = "Industrial & Home Security — 2G / 3G / 4G & 5G technology";
