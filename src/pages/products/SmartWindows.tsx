import { CloudRain, AlertTriangle, Thermometer, Smartphone, RefreshCw, Wind } from "lucide-react";
import { BASE } from "@/lib/site-ui";
import { ProductPage, type ProductPageData } from "@/lib/product-page";
import { useLocale } from "@/lib/i18n";
import { localizeSmartWindows } from "@/lib/product-locales";

const data: ProductPageData = {
  seo: {
    title: "Smart Window Supplier — Energy-Saving Aluminium Windows | WONLY",
    description: "WONLY aluminium and smart window supplier: insulation and acoustics that rival a wall, auto-close in wind and rain, 50,000+ slide cycles, app control and a hurricane series — OEM for projects and distributors.",
    path: "/products/smart-windows",
  },
  hero: {
    eyebrow: "Aluminum & Smart Windows",
    title: <>Warmth in,<br /><span style={{ color: "#D4C4A0" }}>weather</span> out</>,
    sub: "Insulation and acoustics that rival a solid wall — smart windows that close themselves the moment the storm rolls in.",
    img: `${BASE}images/win-scene1.jpg`,
    mode: "scene",
  },
  highlights: ["Auto-closes in wind & rain", "50,000+ slide cycles without deforming", "App remote control & scenes"],
  seriesEyebrow: "Window Range",
  seriesTitle: "A System For Every Opening",
  series: [
    { id: "energy-saving-casement", name: "Energy-Saving Casement", tag: "Best Seller", d: "Thermal-break aluminum that insulates like a wall — quiet, sealed and efficient.", img: `${BASE}images/verified-scenes/window-casement-110.webp` },
    { id: "smart-auto-close", name: "Smart Auto-Close Window", tag: "Smart", d: "Senses wind and rain and closes itself; opens to ventilate on smoke or gas.", img: `${BASE}images/verified-scenes/window-auto-close.webp` },
    { id: "hurricane-series", name: "Hurricane Series", tag: "Reinforced", d: "Storm-rated systems engineered for North America and the Caribbean.", img: `${BASE}images/5products/prod-smart-windows.jpg` },
  ],
  featuresEyebrow: "Intelligent by Design",
  featuresTitle: "The Window That Looks After Itself",
  features: [
    { icon: CloudRain, t: "Auto-Close in Bad Weather", d: "Senses changing weather and closes automatically to protect the home." },
    { icon: AlertTriangle, t: "Smoke & Gas Ventilation", d: "On detecting smoke or a gas leak, it opens to ventilate the space safely." },
    { icon: Thermometer, t: "Insulation Like a Wall", d: "Thermal-break construction delivers wall-grade heat and noise isolation." },
    { icon: Smartphone, t: "App Remote Linkage", d: "Open, close and schedule from anywhere with a single tap." },
    { icon: RefreshCw, t: "50,000+ Cycle Tested", d: "Slide-tested over 50,000 times without deforming — quality that lasts." },
    { icon: Wind, t: "Hurricane Series", d: "Reinforced systems engineered for North America and the Caribbean." },
  ],
  band: { img: `${BASE}images/win-scene2.jpg`, eyebrow: "Building Envelope", title: "Windows That Finish The Whole-House System" },
  cta: { title: "Bring WONLY Smart Windows To Your Market", sub: "Energy-saving, balcony/terrace or hurricane series — request specifications and pricing." },
};

export default function SmartWindows() {
  const { locale } = useLocale();
  return <ProductPage data={localizeSmartWindows(data, locale)} />;
}
