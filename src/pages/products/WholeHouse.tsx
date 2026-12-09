import { DoorOpen, LayoutGrid, Cpu, Sparkles, ShieldCheck, Moon } from "lucide-react";
import { BASE } from "@/lib/site-ui";
import { ProductPage, type ProductPageData } from "@/lib/product-page";
import { useLocale } from "@/lib/i18n";
import { localizeWholeHouse } from "@/lib/product-locales";

const data: ProductPageData = {
  seo: {
    title: "Whole-House Smart Home System — Doors, Locks & Sensors | WONLY",
    description: "WONLY whole-house smart home system: starting at the smart front door, 28 categories of smart products, two systems and one hub orchestrate AI security and smart-living scenes — OEM/ODM for global partners.",
    path: "/products/whole-house",
  },
  hero: {
    eyebrow: "Whole-House Intelligence · WONLY Smart Home",
    title: <>One entrance,<br />a smarter <span style={{ color: "#D4C4A0" }}>home</span></>,
    sub: "It begins at the smart front door — 28 product categories, two systems and a central hub orchestrating your whole home.",
    img: `${BASE}images/whole-house/hero-1600.webp`,
    srcSet: [1600, 2400, 3200].map(width => `${BASE}images/whole-house/hero-${width}.webp ${width}w`).join(", "),
    mobileSrcSet: [640, 1120].map(width => `${BASE}images/whole-house/hero-mobile-${width}.webp ${width}w`).join(", "),
    mode: "render",
    fullBleed: true,
    hideLearnMore: true,
  },
  highlights: ["The entry door is the smart-home gateway", "28 categories of smart products", "2 systems + 1 hub + N smart scenes"],
  seriesEyebrow: "The Ecosystem",
  seriesTitle: "Two Systems, One Connected Home",
  series: [
    { id: "central-control-hub", name: "Central Control Hub", tag: "Core", d: "One hub ties every device into a single interface with AI-driven scenes.", img: `${BASE}images/whole-house/control-hub.webp` },
    { id: "smart-entry", name: "Smart Entry & Locks", tag: "Entry", d: "The intelligent front door is the gateway to the whole connected home.", img: `${BASE}images/whole-house/smart-entry.webp`, path: "/products/smart-locks" },
    { id: "scenes-and-automation", name: "Scenes & Automation", tag: "Living", d: "Away-mode, sleep-mode and welcome-home automations at a word or a tap.", img: `${BASE}images/whole-house/living-scenes.webp` },
  ],
  featuresEyebrow: "One Connected Ecosystem",
  featuresTitle: "Security And Comfort, Orchestrated",
  features: [
    { icon: DoorOpen, t: "Entrance as Gateway", d: "The intelligent front door is the entry point to the whole connected home." },
    { icon: LayoutGrid, t: "28 Product Categories", d: "Locks, sensors, lighting, climate, monitoring and more — one family." },
    { icon: Cpu, t: "Central Control Hub", d: "Two systems and one hub tie every device together into a single experience." },
    { icon: Sparkles, t: "Smart Scenes", d: "Away-mode, sleep-mode and welcome-home automations at a word or a tap." },
    { icon: ShieldCheck, t: "AI Security", d: "The home arms itself when you leave and disarms the moment you return." },
    { icon: Moon, t: "AI Sleep Assist", d: "Environment tuning quietly adjusts the home for better, deeper rest." },
  ],
  band: {
    img: `${BASE}images/whole-house/whole-house-living-wide.webp`,
    secondImg: `${BASE}images/whole-house/whole-house-bedroom-wide.webp`,
    eyebrow: "Living, Connected",
    title: "From The Front Door To Every Room",
  },
  ecosystem: {
    eyebrow: "Smart-Home Ecosystem",
    title: "28 Categories, One Connected Home",
    items: [
      { img: `${BASE}images/whole-house/ecosystem/presence.webp`, name: "Presence Sensor" },
      { img: `${BASE}images/whole-house/ecosystem/air.webp`, name: "Air-Quality Sensor" },
      { img: `${BASE}images/whole-house/ecosystem/fall.webp`, name: "Fall Detection" },
      { img: `${BASE}images/whole-house/ecosystem/light.webp`, name: "Light Sensor" },
      { img: `${BASE}images/whole-house/ecosystem/cooker.webp`, name: "Integrated Cooker" },
      { img: `${BASE}images/whole-house/ecosystem/sofa.webp`, name: "Smart Sofa" },
    ],
  },
  virtualExperience: {
    eyebrow: "WONLY Smart Home",
    title: "Step inside the connected home",
    sub: "Explore the WONLY smart-home environment, move through its rooms and try the simulated controls in an interactive 3D experience.",
    cta: "Enter Virtual Experience",
    href: "https://smarthome.wonlyglobal.com/?lang=en",
    img: `${BASE}images/whole-house/virtual-showroom-english.webp`,
  },
  cta: { title: "Bring WONLY Smart Living To Your Market", sub: "Ask about the ecosystem, integration and OEM/ODM options — we reply within 24 hours." },
};

export default function WholeHouse() {
  const { locale } = useLocale();
  const localized = localizeWholeHouse(data, locale);
  const experienceUrl = new URL("https://smarthome.wonlyglobal.com/");
  experienceUrl.searchParams.set("lang", locale);
  return <ProductPage data={{ ...localized, virtualExperience: localized.virtualExperience ? { ...localized.virtualExperience, href: experienceUrl.toString() } : undefined }} />;
}
