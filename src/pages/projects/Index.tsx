import { ArrowRight, MapPin, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useSeo } from "@/lib/seo";
import { GOLD, GOLD_DEEP, CHAMP, CHAMP_BG, DARK, MUTED, SILVER, BASE, eyebrow, h2cls, Reveal, SiteHeader, SiteFooter, CtaBand, useQuoteStore } from "@/lib/site-ui";
import { useLocale, type Locale } from "@/lib/i18n";

const PROJECTS = [
  { name: "New Administrative Capital CBD", translationIndex: 0, place: "Cairo, Egypt", tag: "Government", img: `${BASE}images/gs-egypt-cbd.jpg` },
  { name: "Jizan Industrial City Villas", translationIndex: 3, place: "Saudi Arabia", tag: "Industrial", img: `${BASE}images/proj-saudi-villa.webp` },
  { name: "National Grain Centre", translationIndex: 1, place: "Barbados", tag: "Government", img: `${BASE}images/proj-barbados.webp` },
  { name: "Mixed-Use Complex", translationIndex: 4, place: "Mozambique", tag: "Commercial", img: `${BASE}images/proj-s-7.webp` },
];

const LOCALIZED_PROJECT_NAMES: Partial<Record<Locale, Record<string, string>>> = {
  ar: { "New Administrative Capital CBD": "منطقة الأعمال بالعاصمة الإدارية الجديدة", "Jizan Industrial City Villas": "فلل مدينة جازان الصناعية", "National Grain Centre": "المركز الوطني للحبوب", "Mixed-Use Complex": "مجمع متعدد الاستخدامات" },
  fr: { "New Administrative Capital CBD": "CBD de la nouvelle capitale administrative", "Jizan Industrial City Villas": "Villas de la ville industrielle de Jizan", "National Grain Centre": "Centre national des céréales", "Mixed-Use Complex": "Complexe multifonctionnel" },
  ru: { "New Administrative Capital CBD": "CBD новой административной столицы", "Jizan Industrial City Villas": "Виллы промышленного города Джазан", "National Grain Centre": "Национальный зерновой центр", "Mixed-Use Complex": "Многофункциональный комплекс" },
  es: { "New Administrative Capital CBD": "CBD de la nueva capital administrativa", "Jizan Industrial City Villas": "Villas de la Ciudad Industrial de Jazan", "National Grain Centre": "Centro Nacional de Cereales", "Mixed-Use Complex": "Complejo de uso mixto" },
  pt: { "New Administrative Capital CBD": "CBD da nova capital administrativa", "Jizan Industrial City Villas": "Vilas da Cidade Industrial de Jizan", "National Grain Centre": "Centro Nacional de Cereais", "Mixed-Use Complex": "Complexo de uso misto" },
};

const CASE_SCOPE_NOTE: Partial<Record<Locale, string>> = {
  ar: "تؤكد المراجع العامة اسم المشروع وموقعه. يُرجى التواصل مع فريق WONLY لتأكيد نطاق التوريد وتكوين المنتجات المناسب لمشروعكم.",
  fr: "Les références publiques confirment le nom et le lieu du projet. Contactez WONLY pour vérifier le périmètre de fourniture et la configuration adaptée à votre projet.",
  ru: "В открытых материалах подтверждены название и местоположение проекта. Свяжитесь с WONLY, чтобы уточнить объём поставки и конфигурацию продукции для вашего проекта.",
  es: "Las referencias públicas confirman el nombre y la ubicación del proyecto. Contacte con WONLY para confirmar el alcance del suministro y la configuración adecuada para su proyecto.",
  pt: "As referências públicas confirmam o nome e a localização do projeto. Entre em contato com a WONLY para confirmar o escopo de fornecimento e a configuração adequada ao seu projeto.",
};

const EGYPT_CASE_NOTE: Partial<Record<Locale, string>> = {
  ar: "ذكر تقرير منشور عام 2022 أن WONLY وقّعت عقداً لتوريد الأبواب الخشبية وألواح التشطيب الخشبية لمشروع CBD بالعاصمة الإدارية الجديدة في مصر.",
  fr: "Un article public de 2022 indique que WONLY a signé pour fournir des portes en bois et des panneaux de finition en bois au projet CBD de la nouvelle capitale administrative d’Égypte.",
  ru: "В опубликованном в 2022 году материале сообщалось, что WONLY подписала контракт на поставку деревянных дверей и деревянных облицовочных панелей для CBD новой административной столицы Египта.",
  es: "Un informe público de 2022 indicó que WONLY firmó un contrato para suministrar puertas de madera y paneles de revestimiento de madera al proyecto CBD de la Nueva Capital Administrativa de Egipto.",
  pt: "Uma publicação de 2022 informou que a WONLY assinou um contrato para fornecer portas de madeira e painéis de revestimento de madeira ao projeto CBD da Nova Capital Administrativa do Egito.",
};

const PROJECT_UI: Partial<Record<Locale, { intro: string; all: string; view: string; detail: string; discuss: string }>> = {
  ar: { intro: "استكشف أربعة مشاريع دولية مسماة ضمن محفظة WONLY العالمية. افتح البطاقة للاطلاع على المعلومات المتاحة، وتواصل معنا لتأكيد نطاق المنتجات لمشروع مماثل.", all: "كل المشاريع", view: "عرض مرجع المشروع", detail: "مرجع مشروع مختار", discuss: "ناقش مشروعاً مشابهاً" },
  fr: { intro: "Découvrez quatre projets internationaux nommés dans le portefeuille mondial de WONLY. Ouvrez une fiche pour consulter les informations disponibles et contactez-nous pour confirmer les produits adaptés à un projet similaire.", all: "Tous les projets", view: "Voir la référence", detail: "Référence de projet sélectionnée", discuss: "Parler d’un projet similaire" },
  ru: { intro: "Ознакомьтесь с четырьмя международными проектами, указанными в глобальном портфолио WONLY. Откройте карточку с доступными сведениями и свяжитесь с нами, чтобы уточнить продукцию для похожего проекта.", all: "Все проекты", view: "О проекте", detail: "Избранный проект", discuss: "Обсудить похожий проект" },
  es: { intro: "Explore cuatro proyectos internacionales identificados en la cartera global de WONLY. Abra una ficha para consultar la información disponible y contacte con nuestro equipo para confirmar los productos adecuados para un proyecto similar.", all: "Todos los proyectos", view: "Ver referencia del proyecto", detail: "Referencia de proyecto seleccionada", discuss: "Consultar un proyecto similar" },
  pt: { intro: "Conheça quatro projetos internacionais identificados no portfólio global da WONLY. Abra um cartão para consultar as informações disponíveis e fale com nossa equipe para confirmar os produtos adequados a um projeto semelhante.", all: "Todos os projetos", view: "Ver referência do projeto", detail: "Referência de projeto selecionada", discuss: "Conversar sobre um projeto semelhante" },
};

const STATS = [
  { v: "60+", label: "Countries & Regions" },
  { v: "600+", label: "International Projects" },
  { v: "2010", label: "Overseas Since" },
  { v: "200M+", label: "Users Protected" },
];

type ProjectsCopy = { seoTitle:string;seoDescription:string;eye:string;titleA:string;titleB:string;intro:string;discuss:string;stats:string[];selected:string;specified:string;projects:{name:string;place:string;tag:string}[];references:string;where:string;types:string;sectors:[string,string][];ctaTitle:string;ctaSub:string };
const COPY: Partial<Record<Locale, ProjectsCopy>> = {
  ar:{seoTitle:"مشاريع WONLY العالمية — مراجع حكومية ومؤسسية",seoDescription:"تُستخدم أبواب الأمان والأقفال والنوافذ الذكية من WONLY في أكثر من 60 دولة، من العواصم والمؤسسات الوطنية إلى المطارات والملاعب والمجمعات السكنية.",eye:"مشاريع عالمية بارزة",titleA:"موثوق حيث",titleB:"لا مجال للفشل",intro:"من مناطق العواصم السيادية إلى المؤسسات الوطنية، تُعتمد WONLY في أكثر من 60 دولة حيث لا يمكن التهاون في الأمان والحريق والاعتمادية.",discuss:"ناقش مشروعك",stats:["دولة ومنطقة","مشروع دولي","في الأسواق الخارجية منذ","مستخدم محمي"],selected:"مراجع مختارة",specified:"معتمدة في أكثر من 60 دولة",projects:[{name:"منطقة الأعمال بالعاصمة الإدارية الجديدة",place:"القاهرة، مصر",tag:"حكومي"},{name:"المركز الوطني للأغذية",place:"بربادوس",tag:"حكومي"},{name:"معلم القوس بالعاصمة الجديدة",place:"القاهرة، مصر",tag:"معلم"},{name:"مدينة جازان الصناعية",place:"السعودية",tag:"صناعي"},{name:"مجمع متعدد الاستخدامات",place:"موزمبيق · 35,000 م²",tag:"تجاري"},{name:"مركز المؤتمرات والمعارض",place:"آسيا والمحيط الهادئ",tag:"تجاري"},{name:"مطار دولي",place:"مركز طيران",tag:"بنية تحتية"},{name:"مركز رياضي أولمبي",place:"ملعب وصالة",tag:"عام"},{name:"مجمع سكني حضري",place:"مجتمع ذكي",tag:"سكني"}],references:"تشمل المراجع الأخرى بنك الحبشة في إثيوبيا ومشاريع قصور رئاسية في توغو وفانواتو، إلى جانب موزعين وتركيبات في الشرق الأوسط وآسيا وأفريقيا والأمريكتين.",where:"مجالات التنفيذ",types:"حلول لكل أنواع المشاريع",sectors:[["حكومي ومؤسسي","عواصم ووزارات وبنوك ومؤسسات وطنية تتطلب الامتثال والاعتمادية."],["ضيافة ومعالم","فنادق ومطارات وملاعب وأبراج تتطلب التصميم والأداء معاً."],["تطوير سكني","فلل ومجمعات مغلقة وأبراج سكنية مع تكامل أمني ذكي."],["صناعي وعام","مدن صناعية ومستشفيات ومرافق عامة مصممة للحريق والتحكم بالدخول والمتانة."]],ctaTitle:"هل لديك مشروع؟",ctaSub:"أخبرنا عن السوق أو المواصفات؛ نرد خلال 24 ساعة بالمراجع ووثائق المطابقة والأسعار."},
  fr:{seoTitle:"Projets internationaux WONLY — Références publiques et institutionnelles",seoDescription:"Les portes, serrures et fenêtres WONLY équipent plus de 60 pays, des capitales et institutions nationales aux aéroports, stades et résidences emblématiques.",eye:"Projets emblématiques mondiaux",titleA:"La confiance là où",titleB:"l’échec est exclu",intro:"Des quartiers souverains aux institutions nationales, WONLY est spécifié dans plus de 60 pays où sécurité, feu et fiabilité sont impératifs.",discuss:"Parler de votre projet",stats:["Pays et régions","Projets internationaux","À l’international depuis","Utilisateurs protégés"],selected:"Références sélectionnées",specified:"Spécifié dans plus de 60 pays",projects:[{name:"CBD de la nouvelle capitale administrative",place:"Le Caire, Égypte",tag:"Public"},{name:"Centre national de l’alimentation",place:"Barbade",tag:"Public"},{name:"Monument Arc de la nouvelle capitale",place:"Le Caire, Égypte",tag:"Emblématique"},{name:"Ville industrielle de Jazan",place:"Arabie saoudite",tag:"Industriel"},{name:"Complexe multifonction",place:"Mozambique · 35 000 m²",tag:"Commercial"},{name:"Centre de congrès et d’exposition",place:"Asie-Pacifique",tag:"Commercial"},{name:"Aéroport international",place:"Plateforme aérienne",tag:"Infrastructure"},{name:"Centre sportif olympique",place:"Stade et arène",tag:"Public"},{name:"Résidence métropolitaine",place:"Communauté intelligente",tag:"Résidentiel"}],references:"D’autres références comprennent Abyssinia Bank en Éthiopie et des palais présidentiels au Togo et au Vanuatu, ainsi que des installations au Moyen-Orient, en Asie, en Afrique et dans les Amériques.",where:"Nos secteurs",types:"Conçu pour chaque type de projet",sectors:[["Public et institutionnel","Capitales, ministères, banques et institutions où conformité et fiabilité sont obligatoires."],["Hôtellerie et monuments","Hôtels, arènes, aéroports et tours exigeant design et performance."],["Programmes résidentiels","Villas, résidences fermées et immeubles avec sécurité intelligente intégrée."],["Industriel et public","Villes industrielles, hôpitaux et équipements conçus pour feu, accès et durabilité."]],ctaTitle:"Un projet en tête ?",ctaSub:"Indiquez territoire ou spécifications ; réponse sous 24 heures avec références, conformité et prix."},
  ru:{seoTitle:"Международные проекты WONLY — Государственные и институциональные объекты",seoDescription:"Двери, замки и окна WONLY применяются более чем в 60 странах — от столичных районов и национальных учреждений до аэропортов, стадионов и жилых комплексов.",eye:"Знаковые проекты мира",titleA:"Нам доверяют там, где",titleB:"ошибка недопустима",intro:"От столичных деловых районов до национальных учреждений WONLY выбирают более чем в 60 странах, где безопасность, огнестойкость и надёжность обязательны.",discuss:"Обсудить проект",stats:["Стран и регионов","Международных проектов","На зарубежных рынках с","Защищённых пользователей"],selected:"Избранные объекты",specified:"Установлено более чем в 60 странах",projects:[{name:"CBD новой административной столицы",place:"Каир, Египет",tag:"Государственный"},{name:"Национальный продовольственный центр",place:"Барбадос",tag:"Государственный"},{name:"Арка новой столицы",place:"Каир, Египет",tag:"Знаковый"},{name:"Промышленный город Джазан",place:"Саудовская Аравия",tag:"Промышленный"},{name:"Многофункциональный комплекс",place:"Мозамбик · 35 000 м²",tag:"Коммерческий"},{name:"Конгрессно-выставочный центр",place:"Азиатско-Тихоокеанский регион",tag:"Коммерческий"},{name:"Международный аэропорт",place:"Авиационный узел",tag:"Инфраструктура"},{name:"Олимпийский спортивный центр",place:"Стадион и арена",tag:"Общественный"},{name:"Городской жилой комплекс",place:"Умное сообщество",tag:"Жилой"}],references:"Среди других объектов — Abyssinia Bank в Эфиопии и президентские дворцы в Того и Вануату, а также установки на Ближнем Востоке, в Азии, Африке и Америке.",where:"Где мы работаем",types:"Для проектов любого типа",sectors:[["Государственные и институциональные","Столичные районы, министерства, банки и учреждения с обязательным соответствием нормам."],["Гостиничные и знаковые","Отели, арены, аэропорты и башни, где равно важны дизайн и характеристики."],["Жилая застройка","Виллы, закрытые комплексы и высотные дома с интегрированной умной защитой."],["Промышленные и общественные","Промышленные города, больницы и объекты с требованиями к огню, доступу и ресурсу."]],ctaTitle:"Есть проект?",ctaSub:"Сообщите регион или требования — ответим за 24 часа с референсами, документами и ценой."},
  es:{seoTitle:"Proyectos internacionales WONLY — Referencias gubernamentales e institucionales",seoDescription:"Puertas, cerraduras y ventanas WONLY se especifican en más de 60 países, desde capitales e instituciones hasta aeropuertos, estadios y residencias emblemáticas.",eye:"Proyectos emblemáticos mundiales",titleA:"Confianza donde",titleB:"fallar no es una opción",intro:"Desde distritos de capitales soberanas hasta instituciones nacionales, WONLY se especifica en más de 60 países donde seguridad, fuego y fiabilidad son esenciales.",discuss:"Hablemos de su proyecto",stats:["Países y regiones","Proyectos internacionales","En el exterior desde","Usuarios protegidos"],selected:"Referencias seleccionadas",specified:"Especificado en más de 60 países",projects:[{name:"CBD de la nueva capital administrativa",place:"El Cairo, Egipto",tag:"Gobierno"},{name:"Centro Nacional de Alimentos",place:"Barbados",tag:"Gobierno"},{name:"Arco emblemático de la nueva capital",place:"El Cairo, Egipto",tag:"Emblemático"},{name:"Ciudad Industrial de Jazan",place:"Arabia Saudí",tag:"Industrial"},{name:"Complejo de uso mixto",place:"Mozambique · 35.000 m²",tag:"Comercial"},{name:"Centro de Convenciones y Exposiciones",place:"Asia-Pacífico",tag:"Comercial"},{name:"Aeropuerto internacional",place:"Centro aeronáutico",tag:"Infraestructura"},{name:"Centro deportivo olímpico",place:"Estadio y arena",tag:"Público"},{name:"Residencial metropolitano",place:"Comunidad inteligente",tag:"Residencial"}],references:"Otras referencias incluyen Abyssinia Bank en Etiopía y palacios presidenciales en Togo y Vanuatu, además de instalaciones en Oriente Medio, Asia, África y América.",where:"Dónde suministramos",types:"Para cada tipo de proyecto",sectors:[["Gobierno e instituciones","Capitales, ministerios, bancos e instituciones donde el cumplimiento es obligatorio."],["Hospitalidad y edificios emblemáticos","Hoteles, estadios, aeropuertos y torres que exigen diseño y prestaciones."],["Promociones residenciales","Villas, urbanizaciones y edificios con seguridad inteligente integral."],["Industrial y público","Ciudades industriales, hospitales e instalaciones diseñadas para fuego, acceso y durabilidad."]],ctaTitle:"¿Tiene un proyecto en mente?",ctaSub:"Indique territorio o requisitos; respondemos en 24 horas con referencias, conformidad y precios."},
  pt: {seoTitle:"Projetos internacionais WONLY — Referências governamentais e institucionais",seoDescription:"Portas, fechaduras e janelas WONLY são especificadas em mais de 60 países, desde capitais e instituições até aeroportos, estádios e residências emblemáticas.",eye:"Projetos emblemáticos mundiais",titleA:"Confiança onde",titleB:"errar não é uma opção",intro:"Desde distritos de capitais soberanas até instituições nacionais, WONLY é especificado em mais de 60 países onde segurança, fogo e fiabilidade são essenciais.",discuss:"Vamos conversar sobre seu projeto",stats:["Países e regiões","Projetos internacionais","No exterior desde","Usuários protegidos"],selected:"Referências selecionadas",specified:"Especificado em mais de 60 países",projects:[{name:"CBD da nova capital administrativa",place:"Cairo, Egito",tag:"Governo"},{name:"Centro Nacional de Alimentos",place:"Barbados",tag:"Governo"},{name:"Arco emblemático da nova capital",place:"Cairo, Egito",tag:"Emblemático"},{name:"Cidade Industrial de Jazan",place:"Arábia Saudita",tag:"Industrial"},{name:"Complexo de uso misto",place:"Moçambique · 35.000 m²",tag:"Comercial"},{name:"Centro de Convenções e Exposições",place:"Ásia-Pacífico",tag:"Comercial"},{name:"Aeroporto internacional",place:"Centro aeronáutico",tag:"Infraestrutura"},{name:"Centro esportivo olímpico",place:"Estádio e arena",tag:"Público"},{name:"Residencial metropolitano",place:"Comunidade inteligente",tag:"Residencial"}],references:"Outras referências incluem Abyssinia Bank em Etiópia e palácios presidenciais em Togo e Vanuatu, além de instalações no Oriente Médio, Ásia, África e América.",where:"Onde fornecemos",types:"Para cada tipo de projeto",sectors:[["Governo e instituições","Capitais, ministérios, bancos e instituições onde o cumprimento é obrigatório."],["Hospitalidade e edifícios emblemáticos","Hotéis, estádios, aeroportos e torres que exigem design e desempenho."],["Empreendimentos residenciais","Vilas, condomínios e edifícios com segurança inteligente integrada."],["Industrial e público","Cidades industriais, hospitais e instalações projetadas para fogo, acesso e durabilidade."]],ctaTitle:"Tem um projeto em mente?",ctaSub:"Indique território ou requisitos; respondemos em 24 horas com referências, conformidade e preços."}
};

export default function Projects() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  const ui = PROJECT_UI[locale];
  const allProjectsLabel = ui?.all ?? "All Projects";
  const [activeFilter, setActiveFilter] = useState("");
  const [selectedProject, setSelectedProject] = useState<(typeof PROJECTS)[number] & { name: string; place: string; tag: string } | null>(null);
  const projects = useMemo(() => PROJECTS.map((p) => ({ ...p, ...copy?.projects[p.translationIndex], name: LOCALIZED_PROJECT_NAMES[locale]?.[p.name] ?? p.name })), [copy, locale]);
  const filters = [allProjectsLabel, ...Array.from(new Set(projects.map((p) => p.tag)))];
  const visibleProjects = !activeFilter || activeFilter === allProjectsLabel ? projects : projects.filter((p) => p.tag === activeFilter);
  useSeo({
    title: copy?.seoTitle ?? "Global Landmark Projects — Government & Institutional References | WONLY",
    description: copy?.seoDescription ?? "WONLY security doors, smart locks and windows are specified across 60+ countries — from sovereign capital districts and national institutions to airports, stadiums and landmark residential developments.",
    path: "/projects",
    type: "website",
  });
  const openQuote = useQuoteStore((s) => s.openQuote);
  return (
    <div className="w-full font-sans antialiased overflow-x-hidden" style={{ background: CHAMP_BG, color: DARK }}>
      <SiteHeader />

      {/* Hero */}
      <section className="relative h-[74vh] min-h-[480px] w-full overflow-hidden flex items-center" style={{ background: "#0d0d0d" }}>
        <img src={`${BASE}images/gs-egypt-cbd.jpg`} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(13,13,13,0.9) 0%, rgba(13,13,13,0.55) 60%, rgba(13,13,13,0.3) 100%)" }} />
        <div className="relative z-10 px-[7vw] max-w-3xl">
          <div className={eyebrow + " mb-6"} style={{ color: CHAMP }}>{copy?.eye ?? "Global Landmark Projects"}</div>
          <h1 className="font-light uppercase text-white leading-[1.08] tracking-[0.05em] text-[40px] md:text-[70px]">{copy?.titleA ?? "Trusted where failure"}<br /><span style={{ color: CHAMP }}>{copy?.titleB ?? "isn't an option"}</span></h1>
          <p className="mt-7 max-w-lg text-base md:text-lg font-normal leading-relaxed" style={{ color: "#efe9dd" }}>{copy?.intro ?? "From sovereign capital districts to national institutions, WONLY is specified across 60+ countries where security, fire performance and reliability cannot fail."}</p>
          <button onClick={() => openQuote()} className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-transform hover:scale-[1.03]" style={{ background: GOLD, color: DARK }}>{copy?.discuss ?? "Discuss Your Project"} <ArrowRight size={15} /></button>
        </div>
      </section>

      {/* Stats */}
      <section className="px-[7vw] py-14 md:py-16" style={{ background: "#fff" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <Reveal key={s.label}>
              <div className="text-4xl md:text-5xl font-light leading-none" style={{ color: GOLD }}>{s.v}</div>
              <div className="mt-2 text-[11px] tracking-[0.16em] uppercase font-medium" style={{ color: DARK }}>{copy?.stats[STATS.indexOf(s)] ?? s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Searchable project reference library */}
      <section className="px-[7vw] py-20 md:py-28" style={{ background: CHAMP_BG }}>
        <Reveal className="max-w-3xl">
          <div className={eyebrow} style={{ color: GOLD_DEEP }}>{copy?.selected ?? "Selected References"}</div>
          <h2 className={h2cls + " mt-5"} style={{ color: DARK }}>{copy?.specified ?? "Project Experience Across Markets"}</h2>
          <p className="mt-4 max-w-2xl text-sm md:text-base leading-7" style={{ color: MUTED }}>{ui?.intro ?? "Explore four named overseas project references published in WONLY's global portfolio. Open a card for the available project profile and contact our team to confirm product scope for a similar requirement."}</p>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by sector">
          {filters.map((filter) => {
            const selected = activeFilter === filter;
            return <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={selected} className="rounded-full border px-5 py-2.5 text-sm transition-colors" style={{ borderColor: selected ? DARK : `${SILVER}88`, background: selected ? DARK : "#fff", color: selected ? "#fff" : DARK }}>{filter}</button>;
          })}
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 80}>
              <button type="button" onClick={() => setSelectedProject(p)} className="group block w-full overflow-hidden rounded-2xl bg-white text-left shadow-sm transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" style={{ outlineColor: GOLD }}>
                <div className="relative h-[260px] overflow-hidden bg-[#ded8cc]">
                  <img src={p.img} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(13,13,13,0.12) 20%,rgba(13,13,13,0.68) 100%)" }} />
                  <span className="absolute left-5 top-5 rounded-full px-3 py-1.5 text-[11px] font-medium" style={{ background: "rgba(255,255,255,.94)", color: DARK }}>{p.tag}</span>
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="text-white text-xl font-medium leading-tight">{p.name}</div>
                    <div className="mt-2 flex items-center gap-1.5 text-xs tracking-wide" style={{ color: CHAMP }}><MapPin size={13} />{p.place}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between px-5 py-4 text-sm font-medium" style={{ color: DARK }}><span>{ui?.view ?? "View project reference"}</span><ArrowRight size={16} style={{ color: GOLD_DEEP }} /></div>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm font-light" style={{ color: MUTED }}>{copy?.references ?? "Further references include Ethiopia's Abyssinia Bank and presidential-palace projects in Togo and Vanuatu — alongside distributors and installations across the Middle East, Southeast Asia, Central Asia, Africa and the Americas."}</p>
      </section>

      {selectedProject && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
          <button type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)} className="absolute right-4 top-4 z-10 rounded-full bg-white/95 p-2 text-neutral-800 shadow"><X size={20} /></button>
          <div className="min-h-[260px] bg-[#ded8cc] md:min-h-[460px]"><img src={selectedProject.img} alt={selectedProject.name} className="h-full w-full object-cover" /></div>
          <div className="flex flex-col justify-center p-7 md:p-10">
            <div className={eyebrow} style={{ color: GOLD_DEEP }}>{ui?.detail ?? "Selected Project Reference"}</div>
            <h2 id="project-dialog-title" className="mt-4 text-2xl font-medium leading-tight md:text-3xl">{selectedProject.name}</h2>
            <div className="mt-4 flex items-center gap-2 text-sm" style={{ color: MUTED }}><MapPin size={16} />{selectedProject.place}</div>
            <div className="mt-6 inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-medium" style={{ background: CHAMP_BG, color: DARK }}>{selectedProject.tag}</div>
            <p className="mt-6 text-sm leading-7" style={{ color: MUTED }}>{selectedProject.name === PROJECTS[0].name ? (EGYPT_CASE_NOTE[locale] ?? "A 2022 public report stated that WONLY signed to supply wooden doors and wood veneer for the New Administrative Capital CBD project in Egypt.") : (CASE_SCOPE_NOTE[locale] ?? "Public references confirm the project name and location. Contact WONLY to confirm supply scope and product configuration for your project.")}</p>
            {selectedProject.name === PROJECTS[0].name && <a href="https://www.pp918.com/newsinfo_32570.html" target="_blank" rel="noreferrer" className="mt-3 inline-flex w-fit text-xs underline underline-offset-4" style={{ color: MUTED }}>Source: public report (Chinese, 2022)</a>}
            <button type="button" onClick={() => { setSelectedProject(null); openQuote({ subject: selectedProject.name }); }} className="mt-7 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium" style={{ background: GOLD, color: DARK }}>{ui?.discuss ?? "Discuss a Similar Project"} <ArrowRight size={15} /></button>
          </div>
        </section>
      </div>}

      {/* Sectors */}
      <section className="px-[7vw] py-20 md:py-28" style={{ background: "#fff" }}>
        <Reveal className="max-w-3xl">
          <div className={eyebrow} style={{ color: GOLD_DEEP }}>{copy?.where ?? "Where We Deliver"}</div>
          <h2 className={h2cls + " mt-5"} style={{ color: DARK }}>{copy?.types ?? "Built For Every Project Type"}</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t" style={{ borderColor: `${SILVER}66` }}>
          {(copy?.sectors ?? [
            ["Government & Institutional", "Capital districts, ministries, banks and national institutions where compliance and reliability are mandatory."],
            ["Hospitality & Landmark", "Hotels, arenas, airports and signature towers that demand design and performance in equal measure."],
            ["Residential Developments", "Villas, gated communities and high-rise housing with whole-house smart-security integration."],
            ["Industrial & Public", "Industrial cities, hospitals and public facilities engineered for fire, access-control and durability."],
          ]).map(([t, d]) => (
            <Reveal key={t}>
              <div className="py-7 border-b" style={{ borderColor: `${SILVER}44` }}>
                <h3 className="text-xl font-light" style={{ color: DARK }}>{t}</h3>
                <p className="mt-2 text-sm font-normal leading-relaxed" style={{ color: MUTED }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand eyebrowText={copy?.eye ?? "Global Projects"} title={copy?.ctaTitle ?? "Have A Project In Mind?"} sub={copy?.ctaSub ?? "Tell us your territory or specification — our team replies within 24 hours with references, compliance docs and pricing."} />
      <SiteFooter />
    </div>
  );
}
