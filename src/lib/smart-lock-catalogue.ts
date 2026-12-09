import catalogue from "../../content/settings/smart-lock-catalogue.json";
import type { Locale } from "@/lib/i18n";

export const SMART_LOCK_ROOT = "/products/smart-locks";
export const lockCatalogue = catalogue;
export type CatalogueLock = (typeof catalogue.models)[number];
export const lockPath = (slug: string) => `${SMART_LOCK_ROOT}/${slug}`;
export const lockImage = (slug: string) => `${import.meta.env.BASE_URL}images/catalog-2026/v09-locks/${slug}.webp`;

const SCENE_LEADS_EN: Partial<Record<string, string>> = {
  "s80": "Use hands-free approach sensing for daily entry, and speak to visitors through the 5-inch indoor display.",
  "s60-max": "Unlock with 3D face recognition and connect your front door to Mi Home.",
  "s80-lite": "Unlock with your face and see who’s at the door on the 4.5-inch indoor screen.",
  "s60-pro": "Check the live door video and let a guest in remotely from the WONLY App.",
  "s50-pro": "Choose a 3D face or palm-vein configuration for your front door.",
  "s58-pro": "Talk to visitors through the video intercom and capture a snapshot when someone lingers.",
  "s922-pro": "Unlock with your fingerprint and review snapshots when someone lingers at the door.",
  "p10-pro": "Pair fingerprint entry with a 4.5-inch visitor screen on front doors 70–120 mm thick.",
  "s936": "Unlock by fingerprint, passcode or encrypted card, then press the lever to open.",
  "a01": "Open a bedroom or study door with a fingerprint or local Bluetooth access.",
};

const RANGE_COPY: Record<Locale, { title: string; intro: string; action: string; additionalModels: string; oem: string; groups: string[]; leads: string[] }> = {
  en: {
    title: "Compare Four Generations of Smart Locks",
    intro: "Choose by access method, indoor display and app platform. Select a model to check dimensions and installation requirements.",
    action: "View specifications", additionalModels: "Additional models", oem: "Explore OEM & ODM",
    groups: catalogue.generations.map((g) => g.name),
    leads: catalogue.models.map((model) => SCENE_LEADS_EN[model.slug] ?? model.lead),
  },
  fr: {
    title: "Comparez quatre générations de serrures connectées",
    intro: "Choisissez selon le mode d’accès, l’écran intérieur et l’application, puis consultez les dimensions et la compatibilité.",
    action: "Voir les caractéristiques", additionalModels: "Autres modèles", oem: "Découvrir l’offre OEM et ODM",
    groups: ["Détection à distance", "Biométrie", "Vidéo et empreinte", "Empreinte essentielle"],
    leads: ["Détection d’approche et écran 5,0 pouces", "Intégration Mi Home et accès facial 3D", "Accès facial et gestion des visiteurs à distance", "Contrôle des visiteurs depuis l’application WONLY", "Configuration visage 3D ou veines de la paume", "Interphone vidéo et captures des visiteurs", "Écran compact 4,0 pouces et accès par empreinte", "Empreinte et écran visiteurs 4,5 pouces", "Poignée avec clavier et carte", "Poignée Bluetooth compacte pour portes intérieures"],
  },
  es: {
    title: "Compara cuatro generaciones de cerraduras inteligentes",
    intro: "Elige por método de acceso, pantalla interior y aplicación. Consulta las dimensiones y la compatibilidad de cada modelo.",
    action: "Ver especificaciones", additionalModels: "Otros modelos", oem: "Explorar OEM y ODM",
    groups: ["Detección a distancia", "Biometría", "Vídeo y huella", "Huella esencial"],
    leads: ["Detección de aproximación y pantalla de 5,0 pulgadas", "Integración con Mi Home y acceso facial 3D", "Acceso facial y control remoto de visitas", "Control de visitantes desde la aplicación WONLY", "Configuración facial 3D o de venas de la palma", "Videoportero y capturas de visitantes", "Pantalla compacta de 4,0 pulgadas y acceso por huella", "Huella y pantalla interior de 4,5 pulgadas", "Manilla con teclado y tarjeta", "Manilla Bluetooth compacta para interiores"],
  },
  pt: {
    title: "Compare quatro gerações de fechaduras inteligentes",
    intro: "Escolha pelo tipo de acesso, pela tela interna e pelo aplicativo. Consulte as dimensões e a compatibilidade de cada modelo.",
    action: "Ver especificações", additionalModels: "Outros modelos", oem: "Conhecer OEM e ODM",
    groups: ["Detecção à distância", "Biometria", "Vídeo e impressão digital", "Impressão digital essencial"],
    leads: ["Detecção de aproximação e tela de 5,0 polegadas", "Integração com Mi Home e acesso facial 3D", "Acesso facial e controle remoto de visitantes", "Controle de visitantes pelo aplicativo WONLY", "Configuração facial 3D ou de veias da palma", "Interfone com vídeo e capturas de visitantes", "Tela compacta de 4,0 polegadas e acesso por impressão digital", "Impressão digital e tela interna de 4,5 polegadas", "Maçaneta com teclado e cartão", "Maçaneta Bluetooth compacta para interiores"],
  },
  ru: {
    title: "Сравните четыре поколения умных замков",
    intro: "Выбирайте по способу доступа, внутреннему экрану и приложению. В карточке модели указаны размеры и требования к установке.",
    action: "Смотреть характеристики", additionalModels: "Другие модели", oem: "Узнать об OEM и ODM",
    groups: ["Распознавание приближения", "Биометрия", "Видео и отпечаток", "Базовый доступ по отпечатку"],
    leads: ["Датчик приближения и экран 5,0 дюйма", "Mi Home и 3D-распознавание лица", "Доступ по лицу и удалённый просмотр", "Управление посетителями в приложении WONLY", "Конфигурация с 3D-лицом или венами ладони", "Видеодомофон и снимки посетителей", "Компактный экран 4,0 дюйма и доступ по отпечатку", "Отпечаток и внутренний экран 4,5 дюйма", "Ручка, клавиатура и карта", "Компактная Bluetooth-ручка для внутренних дверей"],
  },
  ar: {
    title: "قارن بين أربعة أجيال من الأقفال الذكية",
    intro: "اختر طريقة الدخول والشاشة الداخلية والتطبيق، ثم راجع الأبعاد ومتطلبات التركيب لكل طراز.",
    action: "عرض المواصفات", additionalModels: "طرازات إضافية", oem: "تعرّف على خدمات OEM وODM",
    groups: ["استشعار عن بُعد", "قياسات حيوية", "فيديو وبصمة", "دخول أساسي بالبصمة"],
    leads: ["استشعار الاقتراب وشاشة 5.0 بوصة", "تكامل Mi Home ودخول بالتعرّف ثلاثي الأبعاد على الوجه", "دخول بالوجه وإدارة الزوار عن بُعد", "إدارة الزوار عبر تطبيق WONLY", "اختيار التعرّف على الوجه أو أوردة راحة اليد", "اتصال مرئي ولقطات للزوار", "شاشة مدمجة 4.0 بوصة ودخول بالبصمة", "دخول بالبصمة وشاشة داخلية 4.5 بوصة", "مقبض مع لوحة أرقام وبطاقة", "مقبض بلوتوث مدمج للأبواب الداخلية"],
  },
};

export function catalogueRangeCopy(locale: Locale) {
  return RANGE_COPY[locale];
}

const LOCK_SCENE_FEATURES = {
  "s80": ["approach", "display5", "intercom", "wonlyRemote"],
  "s60-max": ["miHome", "face", "display", "viewer"],
  "s80-lite": ["face", "display", "viewer", "remote"],
  "s60-pro": ["face", "remote", "display", "fit60"],
  "s50-pro": ["biometric", "viewer", "remote", "fit50"],
  "s58-pro": ["intercom", "face", "display", "snapshots"],
  "s922-pro": ["fingerprint", "display4", "viewer", "snapshots"],
  "p10-pro": ["display", "fingerprint", "snapshots", "fit70"],
  "s936": ["fingerprint", "passcode", "encryptedCard", "lever"],
  "a01": ["fingerprint", "bluetooth", "backupKey", "interiorDoor"],
} as const;

type LockSceneFeature = (typeof LOCK_SCENE_FEATURES)[keyof typeof LOCK_SCENE_FEATURES][number];

const SCENE_FEATURE_COPY: Record<Locale, Record<LockSceneFeature, string>> = {
  en: {
    approach: "Hands-free approach sensing", display5: "5-inch indoor display",
    wonlyRemote: "Remote video and unlocking via the WONLY App", miHome: "Mi Home integration",
    fingerprint: "Fingerprint unlocking", display4: "4-inch indoor display", fit70: "Fits 70–120 mm doors",
    passcode: "Passcode access", encryptedCard: "Encrypted card access", lever: "Grip-to-open lever",
    bluetooth: "Local Bluetooth access", backupKey: "Mechanical backup key", interiorDoor: "For interior doors",
    face: "3D face recognition", display: "4.5-inch interior display", viewer: "Video door viewer",
    remote: "Remote video and unlocking", biometric: "3D face or palm-vein option",
    intercom: "Two-way video intercom", snapshots: "Snapshots of lingering visitors",
    fit60: "Fits 60–100 mm doors", fit50: "Fits 50–100 mm doors",
  },
  fr: {
    approach: "Détection d’approche mains libres", display5: "Écran intérieur de 5 pouces",
    wonlyRemote: "Vidéo et déverrouillage à distance via l’application WONLY", miHome: "Intégration à Mi Home",
    fingerprint: "Déverrouillage par empreinte digitale", display4: "Écran intérieur de 4 pouces", fit70: "Portes de 70 à 120 mm",
    passcode: "Accès par code", encryptedCard: "Accès par carte chiffrée", lever: "Ouverture par béquille",
    bluetooth: "Accès Bluetooth local", backupKey: "Clé mécanique de secours", interiorDoor: "Pour portes intérieures",
    face: "Reconnaissance faciale 3D", display: "Écran intérieur de 4,5 pouces", viewer: "Judas vidéo",
    remote: "Vidéo et déverrouillage à distance", biometric: "Option visage 3D ou veines de la paume",
    intercom: "Interphone vidéo bidirectionnel", snapshots: "Photos des visiteurs qui s’attardent",
    fit60: "Portes de 60 à 100 mm", fit50: "Portes de 50 à 100 mm",
  },
  es: {
    approach: "Detección de aproximación manos libres", display5: "Pantalla interior de 5 pulgadas",
    wonlyRemote: "Vídeo y apertura a distancia desde la aplicación WONLY", miHome: "Integración con Mi Home",
    fingerprint: "Apertura por huella dactilar", display4: "Pantalla interior de 4 pulgadas", fit70: "Puertas de 70 a 120 mm",
    passcode: "Acceso por código", encryptedCard: "Acceso con tarjeta cifrada", lever: "Apertura con manilla",
    bluetooth: "Acceso Bluetooth local", backupKey: "Llave mecánica de respaldo", interiorDoor: "Para puertas interiores",
    face: "Reconocimiento facial 3D", display: "Pantalla interior de 4,5 pulgadas", viewer: "Mirilla de vídeo",
    remote: "Vídeo y apertura a distancia", biometric: "Opción de rostro 3D o venas de la palma",
    intercom: "Videoportero bidireccional", snapshots: "Capturas de visitantes que permanecen en la entrada",
    fit60: "Puertas de 60 a 100 mm", fit50: "Puertas de 50 a 100 mm",
  },
  pt: {
    approach: "Detecção de aproximação sem usar as mãos", display5: "Tela interna de 5 polegadas",
    wonlyRemote: "Vídeo e destravamento remoto pelo aplicativo WONLY", miHome: "Integração com o Mi Home",
    fingerprint: "Destravamento por impressão digital", display4: "Tela interna de 4 polegadas", fit70: "Portas de 70 a 120 mm",
    passcode: "Acesso por senha", encryptedCard: "Acesso por cartão criptografado", lever: "Abertura por maçaneta",
    bluetooth: "Acesso Bluetooth local", backupKey: "Chave mecânica de reserva", interiorDoor: "Para portas internas",
    face: "Reconhecimento facial 3D", display: "Tela interna de 4,5 polegadas", viewer: "Visor de vídeo",
    remote: "Vídeo e destravamento remoto", biometric: "Opção facial 3D ou de veias da palma",
    intercom: "Interfone de vídeo bidirecional", snapshots: "Imagens de visitantes que permanecem à porta",
    fit60: "Portas de 60 a 100 mm", fit50: "Portas de 50 a 100 mm",
  },
  ru: {
    approach: "Бесконтактное распознавание приближения", display5: "Внутренний экран 5 дюймов",
    wonlyRemote: "Удалённый просмотр видео и отпирание через приложение WONLY", miHome: "Интеграция с Mi Home",
    fingerprint: "Отпирание по отпечатку пальца", display4: "Внутренний экран 4 дюйма", fit70: "Двери толщиной 70–120 мм",
    passcode: "Доступ по коду", encryptedCard: "Доступ по зашифрованной карте", lever: "Открывание нажимной ручкой",
    bluetooth: "Локальный доступ по Bluetooth", backupKey: "Резервный механический ключ", interiorDoor: "Для межкомнатных дверей",
    face: "Распознавание лица в 3D", display: "Внутренний экран 4,5 дюйма", viewer: "Видеоглазок",
    remote: "Просмотр видео и отпирание удалённо", biometric: "Распознавание лица в 3D или вен ладони",
    intercom: "Двусторонний видеодомофон", snapshots: "Снимки задержавшихся посетителей",
    fit60: "Двери толщиной 60–100 мм", fit50: "Двери толщиной 50–100 мм",
  },
  ar: {
    approach: "استشعار الاقتراب دون استخدام اليدين", display5: "شاشة داخلية مقاس 5 بوصات",
    wonlyRemote: "مشاهدة الفيديو وفتح القفل عن بُعد عبر تطبيق WONLY", miHome: "تكامل مع Mi Home",
    fingerprint: "فتح القفل ببصمة الإصبع", display4: "شاشة داخلية مقاس 4 بوصات", fit70: "للأبواب بسماكة 70–120 مم",
    passcode: "الدخول برمز مرور", encryptedCard: "الدخول ببطاقة مشفّرة", lever: "الفتح بالمقبض",
    bluetooth: "دخول محلي عبر البلوتوث", backupKey: "مفتاح ميكانيكي احتياطي", interiorDoor: "للأبواب الداخلية",
    face: "التعرّف ثلاثي الأبعاد على الوجه", display: "شاشة داخلية مقاس 4.5 بوصة", viewer: "عين باب مرئية",
    remote: "مشاهدة الفيديو وفتح القفل عن بُعد", biometric: "خيار التعرّف على الوجه ثلاثي الأبعاد أو أوردة الكف",
    intercom: "اتصال مرئي ثنائي الاتجاه", snapshots: "لقطات للزوار الذين يمكثون أمام الباب",
    fit60: "للأبواب بسماكة 60–100 مم", fit50: "للأبواب بسماكة 50–100 مم",
  },
};

export function lockSceneFeatures(slug: string, locale: Locale) {
  const features = (LOCK_SCENE_FEATURES as Partial<Record<string, readonly LockSceneFeature[]>>)[slug];
  return features?.map((feature) => SCENE_FEATURE_COPY[locale][feature]);
}
