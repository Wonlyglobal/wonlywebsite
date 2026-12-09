import { useEffect } from "react";
import { ArrowRight, Check, Maximize2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLocale } from "@/lib/i18n";
import { SITE_URL, useSeo } from "@/lib/seo";
import { BASE, CHAMP_BG, GOLD, GOLD_DEEP, DARK, MUTED, SiteHeader, SiteFooter, h2cls, useQuoteStore } from "@/lib/site-ui";
import { catalogueRangeCopy, lockCatalogue, lockImage, lockPath, SMART_LOCK_ROOT, type CatalogueLock } from "@/lib/smart-lock-catalogue";
import s80Locales from "../../../content/settings/smart-lock-s80-locales.json";

const ENGLISH_LABELS = {
  range: "Smart Locks", features: "Key Features", access: "Unlocking Methods", specs: "Specifications",
  finish: "Finish", display: "Indoor display", platform: "Platform", thickness: "Door thickness",
  dimensions: "Panel dimensions", diagram: "Open full-size dimension drawing", quote: "Request a Quote",
  installed: "S80 installed on the WONLY X70 Shunliu door",
};

export default function SmartLockCatalogueDetail({ model }: { model: CatalogueLock }) {
  const category = lockCatalogue.generations.find((group) => group.id === model.generation)!;
  const { locale } = useLocale();
  const { hash } = useLocation();
  const isS80 = model.slug === "s80";
  const translation = isS80 && locale !== "en" ? s80Locales[locale] : undefined;
  const labels = translation?.labels ?? ENGLISH_LABELS;
  const generationName = translation ? catalogueRangeCopy(locale).groups[0] : category.name;
  const title = translation?.title ?? `WONLY ${model.name} Smart Lock | ${model.generation} ${category.name}`;
  const description = translation?.description ?? model.description;
  const note = translation?.note ?? model.note;
  const diagram = `${BASE}images/catalog-2026/v09-lock-dimensions/${model.slug}.webp`;

  useEffect(() => {
    if (hash !== "#specs" && hash !== "#specifications") return;
    const frame = requestAnimationFrame(() => document.getElementById("specifications")?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, model.slug]);
  const path = lockPath(model.slug);
  const image = lockImage(model.imageSlug ?? model.slug);
  const absoluteImage = `${SITE_URL}/images/catalog-2026/v09-locks/${model.imageSlug ?? model.slug}.webp`;
  const openQuote = useQuoteStore((s) => s.openQuote);
  const specs = [
    [labels.finish, translation?.finish ?? model.finish],
    [labels.display, translation?.display ?? model.display],
    [labels.platform, model.platform],
    [labels.thickness, model.doorThickness],
    [labels.dimensions, translation?.panelDimensions ?? model.panelDimensions],
  ].filter(([, value]) => value);
  const siblings = lockCatalogue.models.filter((item) => item.generation === model.generation && item.slug !== model.slug);

  useSeo({ title, description, path, image: absoluteImage, type: "product", localized: model.slug === "s80", jsonLd: [{
    "@context": "https://schema.org", "@type": "Product", name: `WONLY ${model.name} Smart Lock`, model: model.name,
    brand: { "@type": "Brand", name: "WONLY" }, category: `${model.generation} ${category.name}`,
    description, image: absoluteImage, url: `${SITE_URL}${path}/`,
  }] });

  return (
    <div style={{ color: DARK, background: CHAMP_BG }}>
      <SiteHeader />
      <main className="mx-auto max-w-[1450px] px-[6vw] pb-20 pt-28 md:pt-36">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#5f5a54]">
          <Link to={SMART_LOCK_ROOT}>{labels.range}</Link><span className="mx-2">/</span>
          <Link to={`${SMART_LOCK_ROOT}/#generation-${category.id}`}>{category.id} {generationName}</Link><span className="mx-2">/</span>
          <span aria-current="page">{model.name}</span>
        </nav>
        <section className="grid items-center gap-9 md:grid-cols-2 md:gap-14">
          <div>
            <p className="text-sm font-semibold" style={{ color: GOLD_DEEP }}>{model.generation} · {generationName}</p>
            <h1 className="mt-3 text-5xl font-light md:text-7xl">{model.name}</h1>
            <p className="mt-5 text-xl font-medium">{translation?.lead ?? model.lead}</p>
            <p className="mt-3 max-w-xl leading-relaxed" style={{ color: MUTED }}>{description}</p>
            <button type="button" onClick={() => openQuote({ subject: `${model.name} specifications and quotation` })} className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold" style={{ background: GOLD }}>{labels.quote} <ArrowRight aria-hidden size={17} className="rtl:rotate-180" /></button>
          </div>
          <div className="flex h-[305px] items-center justify-center rounded-3xl border border-[#e1d9cb] bg-white p-7 md:h-[455px] md:p-10">
            <img src={image} alt={`WONLY ${model.name} exterior and interior smart lock hardware`} className="h-full w-full object-contain" fetchPriority="high" />
          </div>
        </section>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {[{ heading: labels.features, values: translation?.features ?? model.features }, { heading: labels.access, values: translation?.access ?? model.access }].map(({ heading, values }) => (
            <section key={heading} className="rounded-2xl border border-[#e1d9cb] bg-white p-6 md:p-8">
              <h2 className="text-2xl font-medium">{heading}</h2>
              <ul className="mt-4 space-y-2">
                {values.map((value) => <li key={value} className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-[#896832]" aria-hidden />{value}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <section id="specifications" className="mt-14 scroll-mt-24">
          <h2 id={isS80 ? "specs" : undefined} className={h2cls}>{labels.specs}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-[1.15fr_1fr] md:gap-7">
            <div className="flex flex-col rounded-2xl border border-[#e1d9cb] bg-white px-5 md:px-7">
              <dl className="flex flex-1 flex-col">
                {specs.map(([term, value]) => (
                  <div key={term} className="grid flex-1 content-center gap-1 border-b border-[#e1d9cb] py-4 last:border-0 sm:grid-cols-[1fr_1.75fr] sm:gap-4">
                    <dt className="font-semibold">{term}</dt><dd><bdi>{value}</bdi></dd>
                  </div>
                ))}
              </dl>
              {note && <p className="border-t border-[#e1d9cb] py-4 text-sm leading-relaxed" style={{ color: MUTED }}>{note}</p>}
            </div>
            <a href={diagram} target="_blank" rel="noopener noreferrer" className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e1d9cb] bg-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2">
              <span className="flex flex-1 items-center justify-center p-2 md:min-h-[400px]">
                <img src={diagram} alt={`${model.name} · ${labels.dimensions}`} width={807} height={1155} loading="lazy" decoding="async" className="h-auto w-full max-w-[380px] object-contain md:h-[384px] md:w-auto" />
              </span>
              <span className="flex items-center gap-2 border-t border-[#e1d9cb] p-4 text-sm font-semibold text-[#765726]"><Maximize2 size={16} aria-hidden />{labels.diagram}</span>
            </a>
          </div>
        </section>
        {isS80 && <figure className="mt-14 max-w-xl overflow-hidden rounded-2xl border border-[#e1d9cb] bg-white">
          <img src={`${BASE}images/catalog-2026/s80/s80-x70-shunliu-installed.webp`} alt={labels.installed} width={1192} height={1380} loading="lazy" decoding="async" className="h-auto max-h-[440px] w-full object-contain p-4" />
          <figcaption className="px-5 pb-5 text-sm" style={{ color: MUTED }}>{labels.installed}</figcaption>
        </figure>}
        <section className="mt-14">
          <h2 className="text-2xl font-medium">{translation?.labels.related ?? `Models in the ${category.id} Series`}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">{siblings.map((item) => <li key={item.slug}><Link to={lockPath(item.slug)} className="block rounded-full border border-[#d8c9ad] bg-white px-4 py-2 hover:border-[#896832]">{item.name}</Link></li>)}</ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
