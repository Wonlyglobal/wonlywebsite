import { ArrowRight, Maximize2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocale, type Locale } from "@/lib/i18n";
import { BASE, CHAMP_BG, DARK, MUTED, h2cls, useQuoteStore } from "@/lib/site-ui";

type Copy = {
  heading: string;
  intro: string;
  hardware: [string, [string, string][]][];
  hardwareScope: string;
  certifications: string;
  systems: string;
  scopes: string[];
  documents: string;
  availability: string;
  request: string;
  productCertificates: [string, string];
  viewCertificate: string;
  record: string;
  result: string;
  article: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    heading: "The Hardware Behind WONLY Smart Locks",
    intro: "The cylinder protects mechanical key access. The lock body holds the door closed at the frame. WONLY selects both to suit the lock and the door configuration.",
    hardware: [
      ["Patented Lock Cylinder", [
        ["Drill resistance", "A hardened shield helps protect the cylinder against drilling."],
        ["Pick resistance", "The keyway and pins are designed to resist manipulation."],
        ["Corrosion resistance", "Designed to resist rust in everyday use."],
      ]],
      ["Patented Lock Body", [
        ["Pry resistance", "The bolts engage the frame to help resist forced entry."],
        ["Gap compensation", "Selected configurations accommodate variation in the gap between the door and frame."],
        ["Automatic locking", "On compatible configurations, the bolts engage when the door closes."],
      ]],
    ],
    hardwareScope: "Features are available on selected models and depend on the door configuration.",
    certifications: "Certifications & Compliance Documents",
    systems: "WONLY Management Systems",
    scopes: ["Quality management", "Environmental management", "Occupational health and safety management"],
    documents: "Product and Market Documentation",
    availability: "The catalogue lists an EAC Declaration of Conformity and an ICR-RED verification document. CE-RED and CE-LVD documentation was listed as in preparation. Request the current documents for your model, configuration and destination market.",
    request: "Request Compliance Documents",
    productCertificates: ["EAC Declaration of Conformity", "ICR-RED Verification of Conformity"],
    viewCertificate: "Open full-size document",
    record: "Longest Lockpicking Live Stream (Video)",
    result: "The WONLY Security Team achieved the GUINNESS WORLD RECORDS™ title in Yongkang on 10 September 2026. WONLY reports that 24 certified locksmiths took part in the public livestream, which lasted more than 24 hours. The selected test configuration remained unopened under the event rules.",
    article: "Read the Full Record Story",
  },
  fr: {
    heading: "La mécanique des serrures WONLY",
    intro: "Le cylindre protège l’accès par clé. Le boîtier assure le verrouillage au niveau du cadre. WONLY adapte ces deux pièces à la serrure et à la porte.",
    hardware: [
      ["Cylindre breveté", [
        ["Résistance au perçage", "Un protège-cylindre durci aide à résister au perçage."],
        ["Résistance au crochetage", "Le canal de clé et les goupilles sont conçus pour résister aux manipulations."],
        ["Résistance à la corrosion", "Conçu pour résister à la rouille au quotidien."],
      ]],
      ["Boîtier de serrure breveté", [
        ["Résistance au levier", "Les pênes s’engagent dans le cadre pour résister à l’ouverture forcée."],
        ["Compensation du jeu", "Certaines configurations compensent les variations du jeu entre la porte et le cadre."],
        ["Verrouillage automatique", "Dans les configurations compatibles, les pênes s’engagent à la fermeture."],
      ]],
    ],
    hardwareScope: "Ces fonctions dépendent du modèle et de la configuration de la porte.",
    certifications: "Certifications et documents de conformité", systems: "Systèmes de management WONLY",
    scopes: ["Management de la qualité", "Management environnemental", "Santé et sécurité au travail"],
    documents: "Documents par produit et par marché",
    availability: "Le catalogue présente une déclaration de conformité EAC et un document de vérification ICR-RED. Les documents CE-RED et CE-LVD y sont indiqués comme en préparation. Demandez les documents à jour pour votre modèle, sa configuration et le marché de destination.",
    request: "Demander les documents de conformité",
    productCertificates: ["Déclaration de conformité EAC", "Vérification de conformité ICR-RED"],
    viewCertificate: "Ouvrir le document en grand",
    record: "Le plus long direct vidéo de crochetage",
    result: "L’équipe de sécurité WONLY a obtenu ce titre GUINNESS WORLD RECORDS™ à Yongkang le 10 septembre 2026. Selon WONLY, 24 serruriers certifiés ont participé à plus de 24 heures de diffusion publique. La configuration testée est restée fermée dans les conditions de l’épreuve.",
    article: "Lire le récit du record",
  },
  es: {
    heading: "La mecánica de las cerraduras inteligentes WONLY",
    intro: "El cilindro protege el acceso con llave. El cuerpo asegura la puerta al marco. WONLY selecciona ambos según la cerradura y la configuración de la puerta.",
    hardware: [
      ["Cilindro patentado", [
        ["Resistencia al taladrado", "Un escudo endurecido ayuda a proteger el cilindro del taladrado."],
        ["Resistencia al ganzuado", "El canal de la llave y los pernos dificultan la manipulación."],
        ["Resistencia a la corrosión", "Diseñado para resistir la oxidación en el uso diario."],
      ]],
      ["Cuerpo de cerradura patentado", [
        ["Resistencia al apalancamiento", "Los bulones encajan en el marco para ayudar a resistir la apertura forzada."],
        ["Compensación de holgura", "Algunas configuraciones compensan las variaciones de holgura entre la puerta y el marco."],
        ["Bloqueo automático", "En configuraciones compatibles, los bulones se activan al cerrar la puerta."],
      ]],
    ],
    hardwareScope: "Las funciones dependen del modelo y de la configuración de la puerta.",
    certifications: "Certificaciones y documentos de conformidad", systems: "Sistemas de gestión WONLY",
    scopes: ["Gestión de la calidad", "Gestión ambiental", "Seguridad y salud en el trabajo"],
    documents: "Documentación de producto y mercado",
    availability: "El catálogo incluye una declaración de conformidad EAC y un documento de verificación ICR-RED. La documentación CE-RED y CE-LVD figuraba en preparación. Solicite los documentos vigentes para el modelo, la configuración y el mercado de destino.",
    request: "Solicitar documentos de conformidad",
    productCertificates: ["Declaración de conformidad EAC", "Verificación de conformidad ICR-RED"],
    viewCertificate: "Abrir el documento a tamaño completo",
    record: "La transmisión de ganzuado más larga (vídeo)",
    result: "El equipo de seguridad WONLY obtuvo este título GUINNESS WORLD RECORDS™ en Yongkang el 10 de septiembre de 2026. Según WONLY, 24 cerrajeros acreditados participaron en más de 24 horas de emisión pública. La configuración probada permaneció cerrada bajo las reglas del evento.",
    article: "Leer la historia del récord",
  },
  pt: {
    heading: "A mecânica das fechaduras inteligentes WONLY",
    intro: "O cilindro protege o acesso por chave. O corpo da fechadura trava a porta no batente. A WONLY seleciona ambos de acordo com o modelo e a configuração da porta.",
    hardware: [
      ["Cilindro patenteado", [
        ["Resistência à perfuração", "Uma proteção endurecida ajuda a proteger o cilindro contra perfuração."],
        ["Resistência à manipulação", "O canal da chave e os pinos são projetados para dificultar a manipulação."],
        ["Resistência à corrosão", "Projetado para resistir à ferrugem no uso diário."],
      ]],
      ["Corpo de fechadura patenteado", [
        ["Resistência a arrombamento por alavanca", "Os ferrolhos encaixam no batente para ajudar a resistir à abertura forçada."],
        ["Compensação de folga", "Algumas configurações acomodam variações na folga entre a porta e o batente."],
        ["Travamento automático", "Nas configurações compatíveis, os ferrolhos são acionados ao fechar a porta."],
      ]],
    ],
    hardwareScope: "Os recursos dependem do modelo e da configuração da porta.",
    certifications: "Certificações e documentos de conformidade", systems: "Sistemas de gestão WONLY",
    scopes: ["Gestão da qualidade", "Gestão ambiental", "Saúde e segurança ocupacional"],
    documents: "Documentação por produto e mercado",
    availability: "O catálogo lista uma declaração de conformidade EAC e um documento de verificação ICR-RED. A documentação CE-RED e CE-LVD constava como em preparação. Solicite os documentos vigentes para o modelo, a configuração e o mercado de destino.",
    request: "Solicitar documentos de conformidade",
    productCertificates: ["Declaração de conformidade EAC", "Verificação de conformidade ICR-RED"],
    viewCertificate: "Abrir documento em tamanho original",
    record: "A transmissão ao vivo de abertura de fechaduras mais longa (vídeo)",
    result: "A equipe de segurança WONLY conquistou o título GUINNESS WORLD RECORDS™ em Yongkang em 10 de setembro de 2026. Segundo a WONLY, 24 chaveiros certificados participaram da transmissão pública de mais de 24 horas. A configuração testada permaneceu fechada nas condições do evento.",
    article: "Leia a história do recorde",
  },
  ru: {
    heading: "Механика умных замков WONLY",
    intro: "Цилиндр защищает доступ механическим ключом. Корпус замка удерживает дверь в раме. WONLY подбирает оба компонента под модель замка и конфигурацию двери.",
    hardware: [
      ["Запатентованный цилиндр", [
        ["Защита от высверливания", "Закалённая накладка помогает защитить цилиндр от сверления."],
        ["Стойкость к вскрытию отмычкой", "Конструкция канала ключа и штифтов затрудняет манипуляции."],
        ["Стойкость к коррозии", "Цилиндр рассчитан на защиту от ржавчины при повседневной эксплуатации."],
      ]],
      ["Запатентованный корпус замка", [
        ["Стойкость к отжиму", "Ригели входят в зацепление с рамой и помогают противостоять силовому вскрытию."],
        ["Компенсация зазора", "Отдельные исполнения компенсируют перепад зазора между дверью и рамой."],
        ["Автоматическое запирание", "В совместимых исполнениях ригели выдвигаются при закрывании двери."],
      ]],
    ],
    hardwareScope: "Набор функций зависит от модели и комплектации двери.",
    certifications: "Сертификаты и документы о соответствии", systems: "Системы менеджмента WONLY",
    scopes: ["Менеджмент качества", "Экологический менеджмент", "Охрана труда и безопасность"],
    documents: "Документация для модели и рынка",
    availability: "В каталоге приведены декларация EAC и документ о проверке ICR-RED. CE-RED и CE-LVD отмечены как готовящиеся документы. Запросите актуальные документы для конкретной модели, комплектации и рынка.",
    request: "Запросить документы о соответствии",
    productCertificates: ["Декларация о соответствии EAC", "Проверка соответствия ICR-RED"],
    viewCertificate: "Открыть документ в полном размере",
    record: "Самый длинный прямой эфир по вскрытию замков (видео)",
    result: "Команда безопасности WONLY получила этот титул GUINNESS WORLD RECORDS™ 10 сентября 2026 года в Юнкане. По данным WONLY, 24 сертифицированных специалиста участвовали в открытой трансляции дольше 24 часов. Испытуемая конфигурация осталась закрытой в рамках правил испытания.",
    article: "Читать историю рекорда",
  },
  ar: {
    heading: "المكوّنات الميكانيكية لأقفال WONLY الذكية",
    intro: "تحمي أسطوانة القفل الدخول بالمفتاح. ويثبّت جسم القفل الباب في إطاره. تختار WONLY المكوّنين وفق طراز القفل وتجهيز الباب.",
    hardware: [
      ["أسطوانة قفل حاصلة على براءة اختراع", [
        ["مقاومة الثقب", "يساعد الغطاء المقسّى على حماية أسطوانة القفل من الثقب."],
        ["مقاومة العبث", "صُمم مجرى المفتاح والدبابيس لمقاومة العبث."],
        ["مقاومة التآكل", "صُممت الأسطوانة لمقاومة الصدأ في الاستخدام اليومي."],
      ]],
      ["جسم قفل حاصل على براءة اختراع", [
        ["مقاومة الخلع", "تتعشق المزاليج مع الإطار للمساعدة على مقاومة الفتح بالقوة."],
        ["تعويض الخلوص", "تستوعب بعض التجهيزات التفاوت في الخلوص بين الباب والإطار."],
        ["الإقفال التلقائي", "تتعشق المزاليج عند إغلاق الباب في التجهيزات المتوافقة."],
      ]],
    ],
    hardwareScope: "يعتمد توفر الوظائف على طراز القفل وتجهيز الباب.",
    certifications: "الشهادات ووثائق المطابقة", systems: "أنظمة الإدارة لدى WONLY",
    scopes: ["إدارة الجودة", "الإدارة البيئية", "إدارة الصحة والسلامة المهنية"],
    documents: "وثائق المنتج والسوق",
    availability: "يعرض الكتالوج إقرار المطابقة EAC ووثيقة تحقق ICR-RED. وذُكرت وثائق CE-RED وCE-LVD على أنها قيد الإعداد. اطلب الوثائق الحالية للطراز والتجهيز والسوق المقصود.",
    request: "اطلب وثائق المطابقة",
    productCertificates: ["إقرار المطابقة EAC", "التحقق من المطابقة ICR-RED"],
    viewCertificate: "افتح الوثيقة بالحجم الكامل",
    record: "أطول بث مباشر لفتح الأقفال (فيديو)",
    result: "حقق فريق WONLY الأمني هذا اللقب من GUINNESS WORLD RECORDS™ في يونغكانغ يوم 10 سبتمبر 2026. ووفقاً لـ WONLY، شارك 24 فنياً معتمداً في بث علني استمر أكثر من 24 ساعة. وظل النظام المختبَر مغلقاً وفق قواعد التحدي.",
    article: "اقرأ قصة الرقم القياسي",
  },
};

const STANDARDS = [
  ["ISO 9001:2015", "iso-9001"],
  ["ISO 14001:2015", "iso-14001"],
  ["ISO 45001:2018", "iso-45001"],
];
const PRODUCT_DOCUMENTS = ["eac-doc", "icr-red"];

function CertificateCard({ title, scope, document, viewLabel }: {
  title: string;
  scope?: string;
  document: string;
  viewLabel: string;
}) {
  const src = `${BASE}images/catalog-2026/lock-certificates/${document}.webp`;
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${viewLabel} · ${title}`}
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#e5dbcc] bg-white transition-colors hover:border-[#a88249]">
      <div className="relative flex h-44 items-center justify-center bg-[#f4f0e9] p-4 md:h-52">
        <img src={src.replace(".webp", "-preview.webp")} alt="" loading="lazy" decoding="async" width={1440} height={2036} className="h-full w-full object-contain" />
        <Maximize2 size={16} aria-hidden className="absolute end-2 top-2 rounded bg-white p-1 text-[#765726] box-content" />
      </div>
      <div className="flex-1 p-3 md:p-4">
        <span className="block text-sm font-semibold leading-snug"><bdi>{title}</bdi></span>
        {scope && <span className="mt-1 block text-sm" style={{ color: MUTED }}>{scope}</span>}
      </div>
    </a>
  );
}
const HARDWARE = ["lock-cylinder", "lock-body"];
const RECORD_PATH = "/insights/wonly-longest-lockpicking-livestream-world-record-2026/";

export function SmartLockEngineering() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  const openQuote = useQuoteStore((s) => s.openQuote);

  return (
    <section id="lock-engineering" className="scroll-mt-24 px-[6vw] py-20 md:py-28" style={{ background: CHAMP_BG, color: DARK }}>
      <div className="mx-auto max-w-[1450px]">
        <h2 className={h2cls}>{copy.heading}</h2>
        <p className="mt-5 max-w-3xl leading-relaxed" style={{ color: MUTED }}>{copy.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {copy.hardware.map(([title, features], index) => (
            <article key={title} className="overflow-hidden rounded-2xl border border-[#e5dbcc] bg-white">
              <div className="flex h-52 items-center justify-center bg-[#ebe5da] p-7 md:h-64">
                <img src={`${BASE}images/catalog-2026/lock-engineering/${HARDWARE[index]}.webp`} alt={title} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-semibold">{title}</h3>
                <dl className="mt-4 divide-y divide-[#e5dbcc]">
                  {features.map(([feature, description]) => <div key={feature} className="py-3">
                    <dt className="font-semibold">{feature}</dt>
                    <dd className="mt-1 text-sm leading-relaxed" style={{ color: MUTED }}>{description}</dd>
                  </div>)}
                </dl>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm" style={{ color: MUTED }}>{copy.hardwareScope}</p>

        <section id="lock-certifications" className="mt-14 scroll-mt-24 rounded-2xl border border-[#e5dbcc] bg-white p-6 md:mt-20 md:p-9">
          <h2 className="text-2xl font-medium md:text-3xl">{copy.certifications}</h2>
          <div className="mt-7">
            <h3 className="font-semibold">{copy.systems}</h3>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {STANDARDS.map(([standard, document], i) => <CertificateCard key={document} title={standard} scope={copy.scopes[i]} document={document} viewLabel={copy.viewCertificate} />)}
            </div>
          </div>
          <div className="mt-8 border-t border-[#e5dbcc] pt-7">
            <h3 className="font-semibold">{copy.documents}</h3>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {PRODUCT_DOCUMENTS.map((document, i) => <CertificateCard key={document} title={copy.productCertificates[i]} document={document} viewLabel={copy.viewCertificate} />)}
            </div>
            <p className="mt-4 max-w-3xl leading-relaxed" style={{ color: MUTED }}>{copy.availability}</p>
            <button type="button" onClick={() => openQuote({ subject: "Smart lock compliance documents" })} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#765726]">{copy.request}<ArrowRight size={16} aria-hidden className="rtl:rotate-180" /></button>
          </div>
        </section>

        <article id="wonly-world-record" className="mt-7 grid scroll-mt-24 overflow-hidden rounded-2xl bg-[#221f20] text-white md:mt-10 md:grid-cols-[1fr_0.95fr]">
          <div className="self-center p-6 md:p-9">
            <p className="text-sm font-semibold text-[#dbc59e]">GUINNESS WORLD RECORDS™</p>
            <h2 className="mt-3 text-2xl font-medium leading-snug md:text-3xl">{copy.record}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{copy.result}</p>
            <Link to={RECORD_PATH} className="mt-5 inline-flex items-center gap-2 font-semibold text-[#dbc59e]">{copy.article} <ArrowRight size={16} aria-hidden className="rtl:rotate-180" /></Link>
          </div>
          <img src={`${BASE}images/articles/wonly-world-record-lockpicking-livestream.webp`} alt="WONLY · Guinness World Records certificate" loading="lazy" decoding="async" className="h-full max-h-[420px] min-h-[220px] w-full bg-[#09244a] object-contain" />
        </article>
      </div>
    </section>
  );
}
