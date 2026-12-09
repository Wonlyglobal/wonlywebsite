import type { Locale } from "@/lib/i18n";

export const WINDOW_TYPES = [
  { id: "energy-saving-casement", name: "Energy-Saving Casement", description: "Thermal-break aluminium casement windows for insulation and sealing.", image: "verified-scenes/window-casement-110.webp" },
  { id: "smart-auto-close", name: "Smart Auto-Close Window", description: "Automatic closing options that respond to wind and rain.", image: "verified-scenes/window-auto-close.webp", position: "62% 50%" },
  { id: "hurricane-series", name: "Hurricane Series", description: "Reinforced window systems for storm-prone markets.", image: "5products/nav-smart-windows.jpg", position: "62% 45%", illustrative: true },
];

export const HOME_SYSTEMS = [
  { id: "central-control-hub", name: "Central Control Hub", description: "Manage connected devices and scenes from one interface.", image: "whole-house/control-hub.webp" },
  { id: "smart-entry", name: "Smart Entry & Locks", description: "Connect the front door and smart locks to the rest of the home.", image: "whole-house/smart-entry.webp" },
  { id: "scenes-and-automation", name: "Scenes & Automation", description: "Coordinate lighting, curtains and other devices around daily routines.", image: "whole-house/living-scenes.webp" },
];

const LABELS: Partial<Record<Locale, string[]>> = {
  ar: ["نوافذ مفصلية موفرة للطاقة", "نوافذ ذكية ذات إغلاق تلقائي", "سلسلة مقاومة للعواصف", "وحدة التحكم المركزية", "المداخل والأقفال الذكية", "المشاهد والأتمتة"],
  fr: ["Fenêtres à battant économes en énergie", "Fenêtres à fermeture automatique", "Gamme anti-tempête", "Hub de contrôle central", "Accès et serrures connectés", "Scénarios et automatisation"],
  es: ["Ventanas abatibles de bajo consumo", "Ventanas inteligentes de cierre automático", "Serie antihuracanes", "Central de control", "Acceso y cerraduras inteligentes", "Escenas y automatización"],
  pt: ["Janelas de abrir com eficiência energética", "Janelas inteligentes com fechamento automático", "Linha antifuracão", "Central de controle", "Acesso e fechaduras inteligentes", "Cenas e automação"],
  ru: ["Энергоэффективные распашные окна", "Умные окна с автоматическим закрытием", "Ураганостойкая серия", "Центральный блок управления", "Умный вход и замки", "Сценарии и автоматизация"],
};

export function homeSubcategoryLabel(locale: Locale, id: string, fallback: string) {
  const index = [...WINDOW_TYPES, ...HOME_SYSTEMS].findIndex((item) => item.id === id);
  return LABELS[locale]?.[index] ?? fallback;
}

export const WINDOW_SCENE_LABEL: Record<Locale, string> = {
  en: "Illustrative window scene",
  ar: "صورة توضيحية لنافذة",
  fr: "Scène de fenêtre à titre illustratif",
  es: "Escena de ventana ilustrativa",
  pt: "Cena ilustrativa de janela",
  ru: "Иллюстрация оконной системы",
};
