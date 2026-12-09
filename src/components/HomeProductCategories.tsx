import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLocale, type Locale } from "@/lib/i18n";
import { homeSectionText } from "@/lib/home-locales";
import { BASE, h2cls } from "@/lib/site-ui";
import { HOME_SYSTEMS, WINDOW_TYPES, WINDOW_SCENE_LABEL, homeSubcategoryLabel } from "@/lib/home-product-subcategories";
import { catalogueRangeCopy, lockCatalogue, lockImage, SMART_LOCK_ROOT } from "@/lib/smart-lock-catalogue";

const CATEGORIES = ["Door", "Smart Lock", "Smart Window", "Whole-House Intelligence"] as const;
const FILTERS = ["All", ...CATEGORIES] as const;
type Filter = (typeof FILTERS)[number];

const CARDS = {
  Door: { href: "/products/entrance-door", image: "catalog-2026/s80/s80-x70-shunliu-installed.webp", position: "50% 48%" },
  "Metal Door": { href: "/products/metal-doors/3-0", image: "5products/prod-security-doors.jpg", position: "50% 49%" },
  "Smart Door": { href: "/products/smart-doors/5-0", image: "catalog-2026/series-scenes/x50-pro.webp" },
  "Wooden Door": { href: "/products/wooden-doors", image: "catalog-2026/series-scenes/wood-minimalist.webp" },
  "Smart Lock": { href: "/products/smart-locks", image: "5products/prod-smart-locks.jpg", position: "50% 28%" },
  "Smart Window": { href: "/products/smart-windows", image: "verified-scenes/window-casement-110.webp" },
  "Whole-House Intelligence": { href: "/products/whole-house", image: "whole-house/hero-1600.webp" },
} as const;
type CardName = keyof typeof CARDS;

const ENGLISH_LABELS: Record<CardName, string> = {
  Door: "Doors",
  "Metal Door": "Metal Doors",
  "Smart Door": "Smart Doors",
  "Wooden Door": "Wooden Doors",
  "Smart Lock": "Smart Locks",
  "Smart Window": "Smart Windows",
  "Whole-House Intelligence": "Smart Home",
};

const DOOR_TYPES = ["Metal Door", "Smart Door", "Wooden Door"] as const;
const LOCK_IMAGES = ["s80", "s80-lite", "s922-pro", "s936"];

type DisplayCard = {
  id: string;
  name: string;
  description?: string;
  image?: string;
  fit?: "contain";
  position?: string;
  imageCaption?: string;
  href: string;
  category?: (typeof CATEGORIES)[number];
};

const COPY: Record<Locale, { all: string; title: string; descriptions: Record<CardName, string> }> = {
  en: {
    all: "All", title: "Explore Our Product Categories",
    descriptions: {
      Door: "Metal security doors, connected entrances and wooden interior doors for homes and projects.",
      "Metal Door": "Compare metal security door designs, finishes and configurations for residential entrances.",
      "Smart Door": "Explore integrated entrance systems with arrival sensing, automatic opening and smart-home connectivity.",
      "Wooden Door": "Browse interior collections by material, finish and room, from minimalist designs to custom doors.",
      "Smart Lock": "Compare hands-free entry, biometric unlocking and video door viewers across the smart lock range.",
      "Smart Window": "Explore insulated aluminium windows and options that close automatically when it rains.",
      "Whole-House Intelligence": "See how lighting, curtains, climate and entry work together, then try them in the virtual showroom.",
    },
  },
  fr: {
    all: "Tout", title: "Explorez nos catégories de produits",
    descriptions: {
      Door: "Portes de sécurité métalliques, entrées connectées et portes intérieures en bois pour l’habitat et les projets.",
      "Metal Door": "Comparez les modèles, finitions et configurations de portes de sécurité métalliques pour l’habitat.",
      "Smart Door": "Découvrez les entrées intégrées avec détection d’arrivée, ouverture automatique et connexion à la maison.",
      "Wooden Door": "Parcourez les collections intérieures par matériau, finition et pièce, du style minimaliste au sur-mesure.",
      "Smart Lock": "Comparez l’entrée mains libres, le déverrouillage biométrique et les judas vidéo selon les modèles.",
      "Smart Window": "Découvrez les fenêtres en aluminium isolantes et les options de fermeture automatique en cas de pluie.",
      "Whole-House Intelligence": "Découvrez comment éclairage, rideaux, climatisation et accès se coordonnent, puis testez-les dans le showroom virtuel.",
    },
  },
  es: {
    all: "Todo", title: "Explora nuestras categorías de productos",
    descriptions: {
      Door: "Puertas metálicas de seguridad, accesos conectados y puertas interiores de madera para viviendas y proyectos.",
      "Metal Door": "Compara diseños, acabados y configuraciones de puertas metálicas de seguridad para viviendas.",
      "Smart Door": "Descubre sistemas de entrada con detección de llegada, apertura automática y conexión con el hogar inteligente.",
      "Wooden Door": "Explora las colecciones de interior por material, acabado y habitación, con diseños minimalistas y a medida.",
      "Smart Lock": "Compara el acceso manos libres, la apertura biométrica y las mirillas con vídeo entre los distintos modelos.",
      "Smart Window": "Explora ventanas de aluminio aislantes y opciones de cierre automático cuando llueve.",
      "Whole-House Intelligence": "Descubre cómo se coordinan las luces, cortinas, climatización y acceso, y pruébalos en el showroom virtual.",
    },
  },
  pt: {
    all: "Todos", title: "Explore nossas categorias de produtos",
    descriptions: {
      Door: "Portas metálicas de segurança, entradas conectadas e portas internas de madeira para residências e projetos.",
      "Metal Door": "Compare designs, acabamentos e configurações de portas metálicas de segurança para residências.",
      "Smart Door": "Explore entradas integradas com detecção de chegada, abertura automática e conexão com a casa inteligente.",
      "Wooden Door": "Veja as coleções internas por material, acabamento e ambiente, com opções minimalistas e sob medida.",
      "Smart Lock": "Compare acesso sem as mãos, desbloqueio biométrico e visores com vídeo entre os modelos.",
      "Smart Window": "Conheça as janelas de alumínio com isolamento e opções de fechamento automático quando chove.",
      "Whole-House Intelligence": "Veja como iluminação, cortinas, climatização e acesso funcionam juntos e teste tudo no showroom virtual.",
    },
  },
  ru: {
    all: "Все", title: "Категории продукции WONLY",
    descriptions: {
      Door: "Металлические защитные двери, умные входные двери и деревянные межкомнатные двери для домов и проектов.",
      "Metal Door": "Сравните дизайн, отделку и комплектации металлических входных дверей для жилых объектов.",
      "Smart Door": "Входные системы с распознаванием приближения, автоматическим открыванием и подключением к умному дому.",
      "Wooden Door": "Подберите межкомнатные двери по материалу, отделке и помещению. Есть лаконичные модели и решения на заказ.",
      "Smart Lock": "Сравните модели с открыванием без рук, биометрией и видеоглазками.",
      "Smart Window": "Алюминиевые окна с теплоизоляцией и модели с автоматическим закрыванием при дожде.",
      "Whole-House Intelligence": "Посмотрите, как свет, шторы, климат и вход работают вместе, и испытайте их в виртуальном шоуруме.",
    },
  },
  ar: {
    all: "الكل", title: "تصفح فئات منتجاتنا",
    descriptions: {
      Door: "أبواب أمنية معدنية ومداخل متصلة وأبواب خشبية داخلية للمنازل والمشاريع.",
      "Metal Door": "قارن التصاميم والتشطيبات والتجهيزات المتاحة للأبواب الأمنية المعدنية للمداخل السكنية.",
      "Smart Door": "تعرّف على أنظمة المداخل المتكاملة المزودة باستشعار الاقتراب والفتح التلقائي والاتصال بالمنزل الذكي.",
      "Wooden Door": "تصفح مجموعات الأبواب الداخلية بحسب المادة والتشطيب والغرفة، من التصاميم البسيطة إلى الخيارات المخصصة.",
      "Smart Lock": "قارن بين الطرازات من حيث الدخول دون استخدام اليدين والفتح بالقياسات الحيوية ومعاينة الباب بالفيديو.",
      "Smart Window": "تعرّف على نوافذ الألمنيوم العازلة وخيارات الإغلاق التلقائي عند هطول المطر.",
      "Whole-House Intelligence": "شاهد كيف تعمل الإضاءة والستائر والتحكم بالمناخ والدخول معاً، وجرّبها في المعرض الافتراضي.",
    },
  },
};

export function HomeProductCategories() {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState<Filter>("All");
  const tabs = useRef(new Map<Filter, HTMLButtonElement>());
  const copy = COPY[locale];
  const lockCopy = catalogueRangeCopy(locale);
  const label = (name: CardName) => locale === "en" ? ENGLISH_LABELS[name] : t(name);
  const action = homeSectionText(locale, "Discover");
  const productCard = (name: CardName): DisplayCard => {
    const data = CARDS[name];
    return {
      id: name,
      name: label(name),
      description: copy.descriptions[name],
      image: `${BASE}images/${data.image}`,
      position: "position" in data ? data.position : undefined,
      href: data.href,
    };
  };

  const cards: Record<Filter, DisplayCard[]> = {
    All: CATEGORIES.map((category) => ({ ...productCard(category), category })),
    Door: DOOR_TYPES.map(productCard),
    "Smart Lock": lockCatalogue.generations.map((group, index) => ({
      id: group.id,
      name: `${group.id} · ${lockCopy.groups[index]}`,
      description: lockCatalogue.models.filter((model) => model.generation === group.id).map((model) => model.name).join(" · "),
      image: lockImage(LOCK_IMAGES[index]),
      fit: "contain",
      href: `${SMART_LOCK_ROOT}/#generation-${group.id}`,
    })),
    "Smart Window": WINDOW_TYPES.map((item) => ({
      id: item.id,
      name: homeSubcategoryLabel(locale, item.id, item.name),
      description: locale === "en" ? item.description : undefined,
      image: `${BASE}images/${item.image}`,
      position: item.position,
      imageCaption: item.illustrative ? WINDOW_SCENE_LABEL[locale] : undefined,
      href: `/products/smart-windows/#${item.id}`,
    })),
    "Whole-House Intelligence": HOME_SYSTEMS.map((item) => ({
      id: item.id,
      name: homeSubcategoryLabel(locale, item.id, item.name),
      description: locale === "en" ? item.description : undefined,
      image: `${BASE}images/${item.image}`,
      href: `/products/whole-house/#${item.id}`,
    })),
  };
  const visible = cards[filter];
  const openCategory = (category: (typeof CATEGORIES)[number]) => {
    tabs.current.get(category)?.focus({ preventScroll: true });
    setFilter(category);
  };
  const cardClass = "group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#e3dcd0] bg-white text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#885f24]";

  return (
    <section id="products" aria-labelledby="home-categories-title" className="scroll-mt-16 bg-[#FAF7F1] py-[48px] text-[#221F20] md:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1540px] px-[5vw] md:px-[6vw]">
        <h2 id="home-categories-title" className={h2cls}>{copy.title}</h2>

        <div role="group" aria-labelledby="home-categories-title" className="mb-6 mt-7 flex flex-wrap gap-2 md:mb-8 md:mt-9">
          {FILTERS.map((item) => (
            <button key={item} ref={(node) => { if (node) tabs.current.set(item, node); else tabs.current.delete(item); }} type="button" aria-pressed={filter === item}
              aria-controls="home-category-results" onClick={() => setFilter(item)}
              className="min-h-11 rounded-full border border-[#ded5c6] bg-white px-4 py-2 text-sm font-medium outline-offset-4 transition-colors hover:border-[#B08D4F] focus-visible:outline-[#885f24] aria-pressed:border-[#221F20] aria-pressed:bg-[#221F20] aria-pressed:text-white md:px-6">
              {item === "All" ? copy.all : label(item)}
            </button>
          ))}
        </div>

        <ul id="home-category-results" className={`grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 ${visible.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {visible.map((card) => {
            const content = (
              <>
                {card.image && <span className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F0EAE1]">
                  <img src={card.image} alt="" loading="lazy" decoding="async"
                    className={`h-full w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] ${card.fit === "contain" ? "object-contain p-6" : "object-cover"}`}
                    style={{ objectPosition: card.position }} />
                  {card.imageCaption && <span className="absolute bottom-3 start-3 rounded-full bg-[#221F20] px-3 py-1 text-xs text-white">{card.imageCaption}</span>}
                </span>}
                <span className="flex flex-1 flex-col p-5 lg:p-6">
                  <span className="text-xl font-semibold leading-snug"><bdi>{card.name}</bdi></span>
                  {card.description && <span className="mb-5 mt-2 text-sm leading-relaxed text-[#5f5a54]"><bdi>{card.description}</bdi></span>}
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#765726]">
                    {action} <ArrowRight aria-hidden="true" size={16} className="rtl:rotate-180" />
                  </span>
                </span>
              </>
            );
            const category = card.category;
            return (
              <li key={card.id}>
                {category
                  ? <button type="button" aria-controls="home-category-results" onClick={() => openCategory(category)} className={cardClass}>{content}</button>
                  : <Link to={card.href} className={cardClass}>{content}</Link>}
              </li>
            );
          })}
        </ul>
        {filter !== "All" && <Link to={CARDS[filter].href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#765726]">
          {action} · {label(filter)} <ArrowRight aria-hidden="true" size={16} className="rtl:rotate-180" />
        </Link>}
      </div>
    </section>
  );
}
