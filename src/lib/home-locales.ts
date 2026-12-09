import type { Locale } from "./i18n";

export type HomeCopy = {
  hero: { title: string };
  why: { eyebrow: string; title: string; subtitle: string };
  partnership: { eyebrow: string; title: string };
  contact: { eyebrow: string; line1: string; line2: string; subtitle: string };
};

const COPY: Partial<Record<Locale, HomeCopy>> = {
  ar: {
    hero: { title: "أول شركة مدرجة في قطاع الأبواب والأقفال في الصين" },
    why: { eyebrow: "لماذا WONLY", title: "شريك قادر على التوسع وموثوق على أعلى مستوى", subtitle: "ثلاثة عقود من قوة التصنيع ومسؤولية الشركة المدرجة والريادة الوطنية تدعم كل باب من WONLY." },
    partnership: { eyebrow: "شارك WONLY", title: "افتح الباب لشراكة جديدة" },
    contact: { eyebrow: "احصل على حل وعرض سعر", line1: "هل أنت مستعد لفتح", line2: "سوقك؟", subtitle: "أخبرنا عن مشروعك أو منطقتك، وسيرد فريقنا خلال 24 ساعة بالمواصفات ووثائق المطابقة والأسعار." },
  },
  fr: {
    hero: { title: "La première entreprise du secteur des portes et des serrures cotée en bourse en Chine" },
    why: { eyebrow: "Pourquoi WONLY", title: "Un partenaire dimensionné pour grandir, reconnu au plus haut niveau", subtitle: "Trois décennies de puissance industrielle, de responsabilité boursière et de leadership national soutiennent chaque porte WONLY." },
    partnership: { eyebrow: "Devenez partenaire de WONLY", title: "Ouvrez la porte à un partenariat" },
    contact: { eyebrow: "Solutions et devis", line1: "Prêt à ouvrir", line2: "votre marché ?", subtitle: "Présentez-nous votre projet ou votre territoire : notre équipe répond sous 24 heures avec spécifications, conformité et prix adaptés." },
  },
  ru: {
    hero: { title: "Первая публичная компания в отрасли производства дверей и замков в Китае" },
    why: { eyebrow: "Почему WONLY", title: "Партнёр для масштабного роста, которому доверяют лидеры", subtitle: "Тридцать лет производственного опыта, публичная ответственность и лидерство в отрасли стоят за каждой дверью WONLY." },
    partnership: { eyebrow: "Партнёрство с WONLY", title: "Откройте дверь к сотрудничеству" },
    contact: { eyebrow: "Решение и предложение", line1: "Готовы открыть", line2: "свой рынок?", subtitle: "Расскажите о проекте или регионе — наша команда ответит в течение 24 часов и подготовит спецификации, документы и цены." },
  },
  es: {
    hero: { title: "La primera empresa del sector de puertas y cerraduras en cotizar en bolsa en China" },
    why: { eyebrow: "Por qué WONLY", title: "Un socio preparado para crecer y respaldado al más alto nivel", subtitle: "Tres décadas de capacidad industrial, responsabilidad bursátil y liderazgo nacional respaldan cada puerta WONLY." },
    partnership: { eyebrow: "Asóciese con WONLY", title: "Abra la puerta a una alianza" },
    contact: { eyebrow: "Soluciones y cotización", line1: "¿Listo para abrir", line2: "su mercado?", subtitle: "Cuéntenos sobre su proyecto o territorio; nuestro equipo responde en 24 horas con especificaciones, documentación y precios adaptados." },
  },
  pt: {
    hero: { title: "A primeira empresa do setor de portas e fechaduras a ser cotada em bolsa na China" },
    why: { eyebrow: "Por que WONLY", title: "Um parceiro preparado para crescer e respaldado no mais alto nível", subtitle: "Três décadas de capacidade industrial, responsabilidade de companhia listada e liderança nacional respaldam cada porta WONLY." },
    partnership: { eyebrow: "Seja parceiro da WONLY", title: "Abra a porta para uma parceria" },
    contact: { eyebrow: "Soluções e orçamento", line1: "Pronto para abrir", line2: "seu mercado?", subtitle: "Conte-nos sobre seu projeto ou território; nossa equipe responde em até 24 horas com especificações, documentação e preços personalizados." },
  },
};

export function homeCopy(locale: Locale, english: HomeCopy): HomeCopy {
  return COPY[locale] ?? english;
}

const SECTION_TEXT: Partial<Record<Locale, Record<string, string>>> = {
  ar: {
    "Get a Quote": "اطلب عرض سعر",
    "Pause background video": "إيقاف فيديو الخلفية مؤقتًا",
    "Play background video": "تشغيل فيديو الخلفية",
    "WONLY Exhibitions": "معارض WONLY",
    "Exhibition Dates": "تاريخ المعرض",
    "10–13 November 2026": "10–13 نوفمبر 2026",
    "Venue": "الموقع",
    "IFEMA Madrid, Spain": "إيفيما مدريد، إسبانيا",
    "Hall 7 · Stand 7E04": "القاعة 7 · الجناح 7E04",
    "At our first exhibition in Spain, we showcased security doors and gave live demonstrations of our smart locks and facial recognition.": "في أول مشاركة لنا في معرض بإسبانيا، عرضنا أبوابنا الأمنية وقدمنا عروضًا مباشرة لأقفالنا الذكية والتعرّف على الوجه.",
    "Read the exhibition recap": "اقرأ تقرير المعرض",
    "The WONLY stand at SMART DOORS 2026": "جناح WONLY في معرض SMART DOORS 2026",
    "Doors per Year": "باب سنويًا",
    "Manufacturing Base": "قاعدة التصنيع", "Annual Production Capacity": "الطاقة الإنتاجية السنوية", Scroll: "مرّر", Skip: "تخطي", Door: "الأبواب", "Smart Lock": "الأقفال الذكية", "Smart Window": "النوافذ الذكية", "Whole-House Intelligence": "ذكاء المنزل بالكامل", "30 Years": "30 عاماً", "Since 1996 · Yongkang": "منذ 1996 · يونغكانغ", Listed: "مدرجة", "Production Bases": "قواعد الإنتاج", Patents: "براءات اختراع", "Users Protected": "مستخدمون محميون", "Thank you — your request has been received.": "شكراً لك — تم استلام طلبك.", "Our team will reply within 24 hours with tailored specifications, compliance documentation and pricing.": "سيرد فريقنا خلال 24 ساعة بمواصفات ووثائق امتثال وأسعار مخصصة.",
    Manufacturing: "التصنيع", "Manufacturing Strength": "قوة التصنيع", "Built In Our Own 5G-Connected Smart Factories": "مصنّع في مصانعنا الذكية المتصلة بتقنية 5G", "Watch the Factory Tour": "شاهد جولة المصنع",
    "Our Products": "منتجاتنا", "Built For Every Opening": "حل لكل فتحة", "Explore Products": "استكشف المنتجات", Discover: "اكتشف",
    "Landmark Projects": "مشاريع بارزة", "Chosen For The Projects That Cannot Fail": "الخيار للمشاريع التي لا تحتمل الفشل",
    "Certified & Recognized": "معتمد ومعترف به", "Held To Standards, Honored At The Top": "ملتزم بالمعايير وحائز على أرفع الجوائز", "Design Awards": "جوائز التصميم", Certifications: "الشهادات",
    "Our Journey": "مسيرتنا", "A Thirty-Year Journey": "مسيرة ثلاثين عاماً", "Global Footprint": "انتشار عالمي", "We Spread Around The World": "ننتشر حول العالم", "From Yongkang, Zhejiang to distributors and projects in 60+ countries and regions — backed by five manufacturing bases and six R&D centers.": "من يونغكانغ في تشجيانغ إلى موزعين ومشاريع في أكثر من 60 دولة ومنطقة، بدعم من خمس قواعد تصنيع وستة مراكز للبحث والتطوير.", "Countries & Regions": "دول ومناطق", "Manufacturing Bases": "قواعد تصنيع", "R&D Centers": "مراكز بحث وتطوير", "Users Worldwide": "مستخدمون حول العالم", "Trusted Across Industries": "ثقة عبر القطاعات", "Trusted By Tech & Real-Estate Leaders": "موثوق لدى رواد التقنية والعقارات", "Trusted by China's Leading Developers": "موثوق لدى كبار المطورين في الصين",
  },
  fr: {
    "Get a Quote": "Demander un devis",
    "Pause background video": "Mettre la vidéo en pause",
    "Play background video": "Lire la vidéo de fond",
    "WONLY Exhibitions": "WONLY en salon",
    "Exhibition Dates": "Dates du salon",
    "10–13 November 2026": "10–13 novembre 2026",
    "Venue": "Lieu",
    "IFEMA Madrid, Spain": "IFEMA Madrid, Espagne",
    "Hall 7 · Stand 7E04": "Hall 7 · Stand 7E04",
    "At our first exhibition in Spain, we showcased security doors and gave live demonstrations of our smart locks and facial recognition.": "Pour notre première participation à un salon en Espagne, nous avons présenté nos portes de sécurité et fait la démonstration de nos serrures intelligentes et de la reconnaissance faciale.",
    "Read the exhibition recap": "Lire le compte rendu du salon",
    "The WONLY stand at SMART DOORS 2026": "Le stand WONLY à SMART DOORS 2026",
    "Doors per Year": "Portes par an",
    "Manufacturing Base": "Surface industrielle", "Annual Production Capacity": "Capacité annuelle de production", Scroll: "Défiler", Skip: "Passer", Door: "Portes", "Smart Lock": "Serrures intelligentes", "Smart Window": "Fenêtres intelligentes", "Whole-House Intelligence": "Intelligence de toute la maison", "30 Years": "30 ans", "Since 1996 · Yongkang": "Depuis 1996 · Yongkang", Listed: "Coté en bourse", "Production Bases": "Bases de production", Patents: "Brevets", "Users Protected": "Utilisateurs protégés", "Thank you — your request has been received.": "Merci — votre demande a bien été reçue.", "Our team will reply within 24 hours with tailored specifications, compliance documentation and pricing.": "Notre équipe répondra sous 24 heures avec des spécifications, documents de conformité et tarifs adaptés.",
    Manufacturing: "Fabrication", "Manufacturing Strength": "Puissance industrielle", "Built In Our Own 5G-Connected Smart Factories": "Fabriqué dans nos propres usines intelligentes connectées en 5G", "Watch the Factory Tour": "Visiter l’usine en vidéo",
    "Our Products": "Nos produits", "Built For Every Opening": "Une solution pour chaque ouverture", "Explore Products": "Découvrir les produits", Discover: "Découvrir",
    "Landmark Projects": "Projets emblématiques", "Chosen For The Projects That Cannot Fail": "Choisi pour les projets où l’échec n’est pas permis",
    "Certified & Recognized": "Certifié et reconnu", "Held To Standards, Honored At The Top": "Conforme aux normes, récompensé au plus haut niveau", "Design Awards": "Prix de design", Certifications: "Certifications",
    "Our Journey": "Notre parcours", "A Thirty-Year Journey": "Trente ans de parcours", "Global Footprint": "Présence mondiale", "We Spread Around The World": "Une présence dans le monde entier", "From Yongkang, Zhejiang to distributors and projects in 60+ countries and regions — backed by five manufacturing bases and six R&D centers.": "De Yongkang, dans le Zhejiang, à des distributeurs et projets dans plus de 60 pays et régions, avec cinq bases de production et six centres de R&D.", "Countries & Regions": "Pays et régions", "Manufacturing Bases": "Bases de production", "R&D Centers": "Centres de R&D", "Users Worldwide": "Utilisateurs dans le monde", "Trusted Across Industries": "La confiance de multiples secteurs", "Trusted By Tech & Real-Estate Leaders": "La confiance des leaders de la technologie et de l’immobilier", "Trusted by China's Leading Developers": "La confiance des principaux promoteurs chinois",
  },
  ru: {
    "Get a Quote": "Запросить цену",
    "Pause background video": "Приостановить фоновое видео",
    "Play background video": "Воспроизвести фоновое видео",
    "WONLY Exhibitions": "WONLY на выставках",
    "Exhibition Dates": "Даты выставки",
    "10–13 November 2026": "10–13 ноября 2026",
    "Venue": "Место проведения",
    "IFEMA Madrid, Spain": "IFEMA Madrid, Испания",
    "Hall 7 · Stand 7E04": "Павильон 7 · Стенд 7E04",
    "At our first exhibition in Spain, we showcased security doors and gave live demonstrations of our smart locks and facial recognition.": "На нашей первой выставке в Испании мы представили защитные двери и показали в работе умные замки и распознавание лица.",
    "Read the exhibition recap": "Читать обзор выставки",
    "The WONLY stand at SMART DOORS 2026": "Стенд WONLY на выставке SMART DOORS 2026",
    "Doors per Year": "Дверей в год",
    "Manufacturing Base": "Производственная площадь", "Annual Production Capacity": "Годовая производственная мощность", Scroll: "Прокрутить", Skip: "Пропустить", Door: "Двери", "Smart Lock": "Умные замки", "Smart Window": "Умные окна", "Whole-House Intelligence": "Умный дом", "30 Years": "30 лет", "Since 1996 · Yongkang": "С 1996 года · Юнкан", Listed: "Публичная компания", "Production Bases": "Производственные базы", Patents: "Патенты", "Users Protected": "Защищённые пользователи", "Thank you — your request has been received.": "Спасибо — ваш запрос получен.", "Our team will reply within 24 hours with tailored specifications, compliance documentation and pricing.": "Наша команда ответит в течение 24 часов и предоставит спецификации, документы о соответствии и цены.",
    Manufacturing: "Производство", "Manufacturing Strength": "Производственный потенциал", "Built In Our Own 5G-Connected Smart Factories": "Производство на собственных умных заводах с подключением 5G", "Watch the Factory Tour": "Посмотреть экскурсию по заводу",
    "Our Products": "Наша продукция", "Built For Every Opening": "Решение для каждого проёма", "Explore Products": "Смотреть продукцию", Discover: "Подробнее",
    "Landmark Projects": "Знаковые проекты", "Chosen For The Projects That Cannot Fail": "Выбор для проектов, где нельзя допустить ошибку",
    "Certified & Recognized": "Сертификация и признание", "Held To Standards, Honored At The Top": "Соответствие стандартам и высшие награды", "Design Awards": "Награды за дизайн", Certifications: "Сертификаты",
    "Our Journey": "Наш путь", "A Thirty-Year Journey": "Тридцать лет развития", "Global Footprint": "Глобальное присутствие", "We Spread Around The World": "Мы работаем по всему миру", "From Yongkang, Zhejiang to distributors and projects in 60+ countries and regions — backed by five manufacturing bases and six R&D centers.": "От Юнкана в провинции Чжэцзян до дистрибьюторов и проектов более чем в 60 странах и регионах при поддержке пяти производственных баз и шести центров НИОКР.", "Countries & Regions": "Страны и регионы", "Manufacturing Bases": "Производственные базы", "R&D Centers": "Центры НИОКР", "Users Worldwide": "Пользователи по всему миру", "Trusted Across Industries": "Нам доверяют разные отрасли", "Trusted By Tech & Real-Estate Leaders": "Нам доверяют лидеры технологий и недвижимости", "Trusted by China's Leading Developers": "Нам доверяют ведущие застройщики Китая",
  },
  es: {
    "Get a Quote": "Solicitar cotización",
    "Pause background video": "Pausar el vídeo de fondo",
    "Play background video": "Reproducir el vídeo de fondo",
    "WONLY Exhibitions": "WONLY en ferias",
    "Exhibition Dates": "Fechas de la feria",
    "10–13 November 2026": "10–13 de noviembre de 2026",
    "Venue": "Lugar",
    "IFEMA Madrid, Spain": "IFEMA Madrid, España",
    "Hall 7 · Stand 7E04": "Pabellón 7 · Stand 7E04",
    "At our first exhibition in Spain, we showcased security doors and gave live demonstrations of our smart locks and facial recognition.": "En nuestra primera feria en España, presentamos puertas de seguridad e hicimos demostraciones en directo de nuestras cerraduras inteligentes y del reconocimiento facial.",
    "Read the exhibition recap": "Leer el resumen de la feria",
    "The WONLY stand at SMART DOORS 2026": "El stand de WONLY en SMART DOORS 2026",
    "Doors per Year": "Puertas al año",
    "Manufacturing Base": "Superficie industrial", "Annual Production Capacity": "Capacidad anual de producción", Scroll: "Desplazar", Skip: "Omitir", Door: "Puertas", "Smart Lock": "Cerraduras inteligentes", "Smart Window": "Ventanas inteligentes", "Whole-House Intelligence": "Inteligencia integral del hogar", "30 Years": "30 años", "Since 1996 · Yongkang": "Desde 1996 · Yongkang", Listed: "Empresa cotizada", "Production Bases": "Bases de producción", Patents: "Patentes", "Users Protected": "Usuarios protegidos", "Thank you — your request has been received.": "Gracias — hemos recibido su solicitud.", "Our team will reply within 24 hours with tailored specifications, compliance documentation and pricing.": "Nuestro equipo responderá en 24 horas con especificaciones, documentación de conformidad y precios adaptados.",
    Manufacturing: "Fabricación", "Manufacturing Strength": "Capacidad industrial", "Built In Our Own 5G-Connected Smart Factories": "Fabricado en nuestras propias fábricas inteligentes conectadas por 5G", "Watch the Factory Tour": "Ver recorrido de la fábrica",
    "Our Products": "Nuestros productos", "Built For Every Opening": "Una solución para cada abertura", "Explore Products": "Explorar productos", Discover: "Descubrir",
    "Landmark Projects": "Proyectos emblemáticos", "Chosen For The Projects That Cannot Fail": "Elegido para proyectos donde no se puede fallar",
    "Certified & Recognized": "Certificado y reconocido", "Held To Standards, Honored At The Top": "Cumplimos normas y recibimos el máximo reconocimiento", "Design Awards": "Premios de diseño", Certifications: "Certificaciones",
    "Our Journey": "Nuestra trayectoria", "A Thirty-Year Journey": "Treinta años de trayectoria", "Global Footprint": "Presencia global", "We Spread Around The World": "Estamos presentes en todo el mundo", "From Yongkang, Zhejiang to distributors and projects in 60+ countries and regions — backed by five manufacturing bases and six R&D centers.": "Desde Yongkang, Zhejiang, hasta distribuidores y proyectos en más de 60 países y regiones, respaldados por cinco bases de fabricación y seis centros de I+D.", "Countries & Regions": "Países y regiones", "Manufacturing Bases": "Bases de fabricación", "R&D Centers": "Centros de I+D", "Users Worldwide": "Usuarios en todo el mundo", "Trusted Across Industries": "Confianza en múltiples sectores", "Trusted By Tech & Real-Estate Leaders": "La confianza de líderes tecnológicos e inmobiliarios", "Trusted by China's Leading Developers": "La confianza de los principales promotores de China",
  },
  pt: {
    "Get a Quote": "Pedir orçamento",
    "Pause background video": "Pausar o vídeo de fundo",
    "Play background video": "Reproduzir o vídeo de fundo",
    "WONLY Exhibitions": "WONLY em feiras",
    "Exhibition Dates": "Datas da feira",
    "10–13 November 2026": "10–13 de novembro de 2026",
    "Venue": "Local",
    "IFEMA Madrid, Spain": "IFEMA Madrid, Espanha",
    "Hall 7 · Stand 7E04": "Pavilhão 7 · Estande 7E04",
    "At our first exhibition in Spain, we showcased security doors and gave live demonstrations of our smart locks and facial recognition.": "Na nossa primeira feira na Espanha, apresentamos portas de segurança e fizemos demonstrações ao vivo das nossas fechaduras inteligentes e do reconhecimento facial.",
    "Read the exhibition recap": "Leia o resumo da feira",
    "The WONLY stand at SMART DOORS 2026": "O estande da WONLY na SMART DOORS 2026",
    "Doors per Year": "Portas por ano",
    "Manufacturing Base": "Área industrial", "Annual Production Capacity": "Capacidade anual de produção", Scroll: "Rolar", Skip: "Pular", Door: "Portas", "Smart Lock": "Fechaduras inteligentes", "Smart Window": "Janelas inteligentes", "Whole-House Intelligence": "Inteligência para toda a casa", "30 Years": "30 anos", "Since 1996 · Yongkang": "Desde 1996 · Yongkang", Listed: "Empresa listada", "Production Bases": "Bases de produção", Patents: "Patentes", "Users Protected": "Usuários protegidos", "Thank you — your request has been received.": "Obrigado — recebemos sua solicitação.", "Our team will reply within 24 hours with tailored specifications, compliance documentation and pricing.": "Nossa equipe responderá em até 24 horas com especificações, documentos de conformidade e preços personalizados.",
    Manufacturing: "Fabricação", "Manufacturing Strength": "Capacidade industrial", "Built In Our Own 5G-Connected Smart Factories": "Fabricado em nossas próprias fábricas inteligentes conectadas por 5G", "Watch the Factory Tour": "Assistir ao tour da fábrica",
    "Our Products": "Nossos produtos", "Built For Every Opening": "Uma solução para cada abertura", "Explore Products": "Explorar produtos", Discover: "Descobrir",
    "Landmark Projects": "Projetos emblemáticos", "Chosen For The Projects That Cannot Fail": "Escolhida para projetos em que falhar não é uma opção",
    "Certified & Recognized": "Certificada e reconhecida", "Held To Standards, Honored At The Top": "Conforme às normas e reconhecida no mais alto nível", "Design Awards": "Prêmios de design", Certifications: "Certificações",
    "Our Journey": "Nossa trajetória", "A Thirty-Year Journey": "Uma trajetória de trinta anos", "Global Footprint": "Presença global", "We Spread Around The World": "Estamos presentes em todo o mundo", "From Yongkang, Zhejiang to distributors and projects in 60+ countries and regions — backed by five manufacturing bases and six R&D centers.": "De Yongkang, Zhejiang, a distribuidores e projetos em mais de 60 países e regiões, com cinco bases de fabricação e seis centros de P&D.", "Countries & Regions": "Países e regiões", "Manufacturing Bases": "Bases de fabricação", "R&D Centers": "Centros de P&D", "Users Worldwide": "Usuários no mundo", "Trusted Across Industries": "Confiança em vários setores", "Trusted By Tech & Real-Estate Leaders": "A confiança de líderes de tecnologia e imobiliário", "Trusted by China's Leading Developers": "A confiança das principais incorporadoras da China",
  },
};

const PRODUCT_DESCRIPTIONS: Partial<Record<Locale, string[]>> = {
  ar: ["أبواب معدنية وخشبية لحماية مداخل المباني وتوفير الهدوء الداخلي.", "أقفال بيومترية ذكية للدخول دون لمس والتحكم المشفر في الوصول.", "أنظمة ألمنيوم محكمة العزل تغلق تلقائياً عند الرياح والمطر.", "منظومة واحدة تربط الأبواب والأقفال والنوافذ ضمن منزل ذكي متكامل."],
  fr: ["Portes métalliques et en bois pour protéger chaque entrée tout en préservant le calme intérieur.", "Serrures biométriques intelligentes avec accès mains libres et contrôle chiffré.", "Systèmes aluminium étanches, isolants et capables de se fermer automatiquement par vent ou pluie.", "Un écosystème reliant portes, serrures et fenêtres dans une couche domotique unique."],
  ru: ["Металлические и деревянные двери для защиты входа и комфорта внутри здания.", "Биометрические замки с бесконтактным входом и зашифрованным контролем доступа.", "Герметичные алюминиевые системы с теплоизоляцией и автозакрытием при ветре и дожде.", "Единая экосистема, объединяющая двери, замки и окна в систему умного дома."],
  es: ["Puertas metálicas y de madera que protegen la entrada y preservan el confort interior.", "Cerraduras biométricas con acceso manos libres y control de acceso cifrado.", "Sistemas de aluminio herméticos, aislantes y con cierre automático ante viento o lluvia.", "Un ecosistema que conecta puertas, cerraduras y ventanas en una sola capa de hogar inteligente."],
  pt: ["Portas metálicas e de madeira que protegem cada entrada e preservam o conforto interno.", "Fechaduras biométricas com acesso sem as mãos e controle criptografado.", "Sistemas de alumínio vedados, isolantes e com fechamento automático em caso de vento ou chuva.", "Um ecossistema que conecta portas, fechaduras e janelas em uma única plataforma de casa inteligente."],
};

type PartnershipCopy = { title: string; description: string; cta: string };
const PARTNERSHIP_COPY: Partial<Record<Locale, PartnershipCopy[]>> = {
  ar: [
    { title: "برنامج الموزعين", description: "انضم إلى شبكة عالمية مدعومة بخبرة علامة تمتد 30 عاماً وتدريب كامل ودعم تسويقي إقليمي.", cta: "كن موزعاً" },
    { title: "التعاون في المشاريع", description: "حلول للمشاريع السكنية والتجارية والطبية والفندقية والحكومية والعامة.", cta: "قدّم مشروعاً" },
    { title: "خدمات OEM / ODM", description: "استفد من مصانعنا الذكية وأكثر من 1,000 براءة اختراع لبناء خط أمان بعلامتك التجارية.", cta: "اطلب ملف OEM/ODM" },
    { title: "شبكة توزيع عالمية", description: "مقار إقليمية ومكاتب محلية وشركاء معتمدون في الشرق الأوسط وجنوب شرق آسيا وآسيا الوسطى.", cta: "ابحث عن شريك محلي" },
  ],
  fr: [
    { title: "Programme distributeurs", description: "Rejoignez un réseau mondial soutenu par 30 ans de marque, une formation complète et un appui marketing régional.", cta: "Devenir distributeur" },
    { title: "Coopération projets", description: "Solutions pour les projets résidentiels, commerciaux, médicaux, hôteliers, publics et gouvernementaux.", cta: "Soumettre un projet" },
    { title: "Services OEM / ODM", description: "Appuyez-vous sur nos usines intelligentes et plus de 1 000 brevets pour créer votre propre gamme de sécurité.", cta: "Demander le dossier OEM/ODM" },
    { title: "Réseau mondial de distribution", description: "Sièges régionaux, bureaux locaux et partenaires agréés au Moyen-Orient, en Asie du Sud-Est et en Asie centrale.", cta: "Trouver un partenaire local" },
  ],
  ru: [
    { title: "Дистрибьюторская программа", description: "Присоединяйтесь к глобальной сети с 30-летним брендом, обучением по продукции и региональной маркетинговой поддержкой.", cta: "Стать дистрибьютором" },
    { title: "Проектное сотрудничество", description: "Решения для жилых, коммерческих, медицинских, гостиничных, государственных и общественных проектов.", cta: "Предложить проект" },
    { title: "Услуги OEM / ODM", description: "Используйте наши умные заводы и более 1 000 патентов для создания собственной линейки безопасности.", cta: "Запросить материалы OEM/ODM" },
    { title: "Глобальная сеть дистрибуции", description: "Региональные офисы и авторизованные партнёры на Ближнем Востоке, в Юго-Восточной и Центральной Азии.", cta: "Найти местного партнёра" },
  ],
  es: [
    { title: "Programa de distribuidores", description: "Únase a una red global respaldada por 30 años de marca, formación de producto y apoyo de marketing regional.", cta: "Ser distribuidor" },
    { title: "Cooperación en proyectos", description: "Soluciones para proyectos residenciales, comerciales, médicos, hoteleros, gubernamentales y públicos.", cta: "Presentar un proyecto" },
    { title: "Servicios OEM / ODM", description: "Aproveche nuestras fábricas inteligentes y más de 1.000 patentes para crear su propia línea de seguridad.", cta: "Solicitar información OEM/ODM" },
    { title: "Red global de distribución", description: "Sedes regionales, oficinas locales y socios autorizados en Oriente Medio, Sudeste Asiático y Asia Central.", cta: "Encontrar un socio local" },
  ],
  pt: [
    { title: "Programa de distribuidores", description: "Participe de uma rede global respaldada por 30 anos de marca, treinamento de produto e apoio de marketing regional.", cta: "Ser distribuidor" },
    { title: "Cooperação em projetos", description: "Soluções para projetos residenciais, comerciais, médicos, hoteleiros, governamentais e públicos.", cta: "Apresentar um projeto" },
    { title: "Serviços OEM / ODM", description: "Use nossas fábricas inteligentes e mais de 1.000 patentes para criar sua própria linha de segurança.", cta: "Solicitar informações OEM/ODM" },
    { title: "Rede global de distribuição", description: "Sedes regionais, escritórios locais e parceiros autorizados no Oriente Médio, Sudeste Asiático e Ásia Central.", cta: "Encontrar um parceiro local" },
  ],
};

type FeatureCopy = { title: string; description: string };
const FEATURE_COPY: Partial<Record<Locale, FeatureCopy[]>> = {
  ar: [
    { title: "تكامل رأسي", description: "الختم والطلاء والحقن والتجميع تحت سقف واحد للتحكم الكامل في الجودة وموعد التسليم." },
    { title: "دقة روبوتية", description: "لحام ABB الآلي وخطوط CNC تحافظ على التفاوتات الدقيقة التي تعتمد عليها مشاريع التصدير." },
    { title: "مدعوم بمجموعة مدرجة", description: "شركة أم مدرجة في بورصة شنغهاي (605268) تقف خلف كل عقد وضمان." },
  ],
  fr: [
    { title: "Intégration verticale", description: "Emboutissage, revêtement, moussage et assemblage sous un même toit pour maîtriser qualité et délais." },
    { title: "Précision robotisée", description: "Le soudage automatisé ABB et les lignes CNC garantissent les tolérances exigées par les projets export." },
    { title: "Soutenu par un groupe coté", description: "Une société mère cotée à Shanghai (605268) garantit chaque contrat et chaque garantie." },
  ],
  ru: [
    { title: "Вертикальная интеграция", description: "Штамповка, окраска, вспенивание и сборка под одной крышей для полного контроля качества и сроков." },
    { title: "Роботизированная точность", description: "Автоматическая сварка ABB и линии CNC обеспечивают допуски, необходимые экспортным проектам." },
    { title: "Поддержка биржевой группы", description: "Материнская компания, котирующаяся в Шанхае (605268), отвечает за каждый контракт и гарантию." },
  ],
  es: [
    { title: "Integración vertical", description: "Estampado, revestimiento, espumado y montaje bajo un mismo techo para controlar calidad y plazos." },
    { title: "Precisión robotizada", description: "La soldadura automatizada ABB y las líneas CNC mantienen las tolerancias exigidas por proyectos de exportación." },
    { title: "Respaldo de un grupo cotizado", description: "Una matriz cotizada en Shanghái (605268) respalda cada contrato y garantía." },
  ],
  pt: [
    { title: "Integração vertical", description: "Estampagem, revestimento, injeção e montagem sob o mesmo teto para controlar qualidade e prazos." },
    { title: "Precisão robotizada", description: "Soldagem automatizada ABB e linhas CNC mantêm as tolerâncias exigidas por projetos de exportação." },
    { title: "Respaldo de um grupo listado", description: "Uma controladora listada em Xangai (605268) respalda cada contrato e garantia." },
  ],
};

const TIMELINE_COPY: Partial<Record<Locale, string[]>> = {
  ar: [
    "تأسست العلامة في يونغكانغ، تشجيانغ.", "الفوز بتحدي بطل فتح الأقفال؛ ولم يُفتح القفل منذ أكثر من 20 عاماً.", "اختيارها علامة تجارية صينية مشهورة، بشهادة مزدوجة فريدة في القطاع.", "إطلاق نظام SAP وبداية التحول الرقمي.", "الإدراج في بورصة شنغهاي (605268)، الشركة الوحيدة في القطاع المدرجة في السوق الرئيسية.", "افتتاح مصنع المستقبل الوطني الوحيد في القطاع بتقنية 5G.", "الذكرى الثلاثون وبداية مرحلة جديدة؛ تطلق WONLY استراتيجيتها العالمية للأمن الذكي الفاخر.",
  ],
  fr: [
    "Création de la marque à Yongkang, dans le Zhejiang.", "Victoire au défi du champion du crochetage ; la serrure demeure inviolée depuis plus de 20 ans.", "Reconnue comme marque chinoise renommée, avec la seule double certification du secteur.", "Mise en service de SAP et début de la transformation numérique.", "Introduction à la Bourse de Shanghai (605268), seule société du secteur cotée au marché principal.", "Ouverture de la seule usine du futur 5G de niveau national dans le secteur.", "Trentième anniversaire et nouvelle étape : WONLY lance sa stratégie mondiale de sécurité intelligente haut de gamme.",
  ],
  ru: [
    "Основание бренда в Юнкане, провинция Чжэцзян.", "Победа в испытании чемпиона по вскрытию замков; замок остаётся невскрытым более 20 лет.", "Признание известной торговой маркой Китая с уникальной двойной сертификацией в отрасли.", "Запуск SAP и начало цифровой трансформации.", "Листинг на Шанхайской фондовой бирже (605268), единственная компания отрасли на основной площадке.", "Открытие единственного в отрасли национального завода будущего 5G.", "Тридцатилетие и новый этап: WONLY запускает глобальную стратегию премиальной умной безопасности.",
  ],
  es: [
    "Fundación de la marca en Yongkang, Zhejiang.", "Victoria en el reto del campeón de ganzuado; la cerradura sigue sin abrirse más de 20 años después.", "Reconocida como marca china de prestigio, con la única doble certificación del sector.", "Puesta en marcha de SAP e inicio de la transformación digital.", "Salida a bolsa en Shanghái (605268), única empresa del sector en el mercado principal.", "Apertura de la única fábrica del futuro 5G de nivel nacional del sector.", "Trigésimo aniversario y nueva etapa: WONLY lanza su estrategia global de seguridad inteligente prémium.",
  ],
  pt: [
    "Fundação da marca em Yongkang, Zhejiang.", "Vitória no desafio do campeão de abertura de fechaduras; a fechadura permanece inviolada há mais de 20 anos.", "Reconhecida como marca chinesa de prestígio, com a única dupla certificação do setor.", "Implantação do SAP e início da transformação digital.", "Listagem na Bolsa de Xangai (605268), única empresa do setor no mercado principal.", "Abertura da única fábrica do futuro 5G de nível nacional do setor.", "Trigésimo aniversário e nova etapa: a WONLY lança sua estratégia global de segurança inteligente premium.",
  ],
};

type StatCardCopy = { value: string; label: string; description: string };
const STAT_CARD_COPY: Partial<Record<Locale, StatCardCopy[]>> = {
  ar: [
    {value:"30 عاماً",label:"منذ 1996 · يونغكانغ",description:"ثلاثة عقود من التصنيع المتكامل والمتواصل منذ تأسيسنا في يونغكانغ، تشجيانغ."},{value:"مدرجة",label:"بورصة شنغهاي 605268",description:"أول شركة مدرجة في القطاع في بورصة شنغهاي منذ عام 2021."},{value:"رقم 1",label:"الأبواب والأقفال الذكية · 2024–2025",description:"متصدر المبيعات الوطنية للأبواب والأقفال الذكية لعامين متتاليين."},{value:"5",label:"قواعد إنتاج",description:"خمس قواعد إنتاج متكاملة رأسياً في الصين."},{value:"6",label:"مراكز بحث وتطوير",description:"ستة مراكز تدفع الابتكار المستمر في المنتجات."},{value:"+1,000",label:"براءة اختراع",description:"أكثر من ألف براءة اختراع في الأمن والأقفال الذكية."},{value:"+200M",label:"مستخدم محمي",description:"حماية أكثر من 200 مليون مستخدم حول العالم."}
  ],
  fr: [
    {value:"30 ans",label:"Depuis 1996 · Yongkang",description:"Trois décennies de fabrication continue et verticalement intégrée depuis notre création à Yongkang, Zhejiang."},{value:"Coté",label:"Bourse de Shanghai 605268",description:"Première entreprise cotée du secteur à la Bourse de Shanghai depuis 2021."},{value:"N° 1",label:"Portes et serrures intelligentes · 2024–2025",description:"Leader national des ventes de portes et serrures intelligentes deux années de suite."},{value:"5",label:"Bases de production",description:"Cinq bases de production verticalement intégrées en Chine."},{value:"6",label:"Centres de R&D",description:"Six centres assurent l’innovation continue des produits."},{value:"1 000+",label:"Brevets",description:"Plus de 1 000 brevets propriétaires en sécurité et serrures intelligentes."},{value:"200 M+",label:"Utilisateurs protégés",description:"Plus de 200 millions d’utilisateurs protégés dans le monde."}
  ],
  ru: [
    {value:"30 лет",label:"С 1996 года · Юнкан",description:"Три десятилетия непрерывного вертикально интегрированного производства с момента основания в Юнкане."},{value:"Листинг",label:"Шанхайская биржа 605268",description:"Первая публичная компания отрасли на Шанхайской бирже с 2021 года."},{value:"№ 1",label:"Умные двери и замки · 2024–2025",description:"Лидер национальных продаж умных дверей и замков два года подряд."},{value:"5",label:"Производственные базы",description:"Пять вертикально интегрированных производственных баз в Китае."},{value:"6",label:"Центры НИОКР",description:"Шесть центров обеспечивают непрерывные инновации продукции."},{value:"1 000+",label:"Патенты",description:"Более тысячи собственных патентов в области безопасности и умных замков."},{value:"200 млн+",label:"Защищённые пользователи",description:"Защита более 200 миллионов пользователей по всему миру."}
  ],
  es: [
    {value:"30 años",label:"Desde 1996 · Yongkang",description:"Tres décadas de fabricación continua y verticalmente integrada desde nuestra fundación en Yongkang, Zhejiang."},{value:"Cotizada",label:"Bolsa de Shanghái 605268",description:"Primera empresa cotizada del sector en la Bolsa de Shanghái desde 2021."},{value:"N.º 1",label:"Puertas y cerraduras inteligentes · 2024–2025",description:"Líder nacional en ventas de puertas y cerraduras inteligentes durante dos años consecutivos."},{value:"5",label:"Bases de producción",description:"Cinco bases de producción verticalmente integradas en China."},{value:"6",label:"Centros de I+D",description:"Seis centros impulsan la innovación continua de productos."},{value:"1.000+",label:"Patentes",description:"Más de mil patentes propias de seguridad y cerraduras inteligentes."},{value:"200 M+",label:"Usuarios protegidos",description:"Más de 200 millones de usuarios protegidos en todo el mundo."}
  ]
  ,pt: [
    {value:"30 anos",label:"Desde 1996 · Yongkang",description:"Três décadas de fabricação contínua e verticalmente integrada desde nossa fundação em Yongkang, Zhejiang."},{value:"Listada",label:"Bolsa de Xangai 605268",description:"Primeira empresa listada do setor na Bolsa de Xangai desde 2021."},{value:"N.º 1",label:"Portas e fechaduras inteligentes · 2024–2025",description:"Líder nacional em vendas de portas e fechaduras inteligentes por dois anos consecutivos."},{value:"5",label:"Bases de produção",description:"Cinco bases de produção verticalmente integradas na China."},{value:"6",label:"Centros de P&D",description:"Seis centros impulsionam a inovação contínua de produtos."},{value:"1.000+",label:"Patentes",description:"Mais de mil patentes próprias em segurança e fechaduras inteligentes."},{value:"200 M+",label:"Usuários protegidos",description:"Mais de 200 milhões de usuários protegidos em todo o mundo."}
  ]
};

export function homeSectionText(locale: Locale, text: string): string {
  return SECTION_TEXT[locale]?.[text] ?? text;
}

export function homeProductDescription(locale: Locale, index: number, fallback: string): string {
  return PRODUCT_DESCRIPTIONS[locale]?.[index] ?? fallback;
}

export function homePartnership(locale: Locale, index: number, fallback: PartnershipCopy): PartnershipCopy {
  return PARTNERSHIP_COPY[locale]?.[index] ?? fallback;
}

export function homeFeature(locale: Locale, index: number, fallback: FeatureCopy): FeatureCopy {
  return FEATURE_COPY[locale]?.[index] ?? fallback;
}

export function homeTimeline(locale: Locale, index: number, fallback: string): string {
  return TIMELINE_COPY[locale]?.[index] ?? fallback;
}

export function homeStatCard(locale: Locale, index: number, fallback: StatCardCopy): StatCardCopy {
  return STAT_CARD_COPY[locale]?.[index] ?? fallback;
}
