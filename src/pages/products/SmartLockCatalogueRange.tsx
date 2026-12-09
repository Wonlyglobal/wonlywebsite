import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocale } from "@/lib/i18n";
import { GOLD, MUTED, h2cls } from "@/lib/site-ui";
import { catalogueRangeCopy, lockCatalogue, lockImage, lockPath, lockSceneFeatures } from "@/lib/smart-lock-catalogue";
import { SmartLockScene } from "./SmartLockScene";

const ADDITIONAL_MODELS = [["s80-max", "S80 Max"], ["s922-max", "S922 Max"]];
const DEFAULT_GENERATION = lockCatalogue.generations[0].id;

export function SmartLockCatalogueRange() {
  const { locale, language } = useLocale();
  const copy = catalogueRangeCopy(locale);
  const { hash } = useLocation();
  const linkedGeneration = lockCatalogue.generations.find((group) => hash === `#generation-${group.id}`)?.id;
  const [generation, setGeneration] = useState(linkedGeneration ?? DEFAULT_GENERATION);

  useEffect(() => {
    setGeneration(linkedGeneration ?? DEFAULT_GENERATION);
  }, [linkedGeneration]);

  return (
    <section id="series" aria-labelledby="smart-lock-range-title" className="scroll-mt-24 px-[6vw] py-12 md:py-16" style={{ background: "#fff" }}>
      <div id="catalogue-generations" className="mx-auto max-w-[1450px] scroll-mt-24">
        <h2 id="smart-lock-range-title" className={h2cls + " max-w-4xl"}>{copy.title}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed" style={{ color: MUTED }}>{copy.intro}</p>
        <Tabs value={generation} onValueChange={setGeneration} dir={language.dir} className="relative mt-5">
          {lockCatalogue.generations.map((group) => (
            <span key={group.id} id={`generation-${group.id}`} aria-hidden="true" className="pointer-events-none absolute top-0 scroll-mt-24" />
          ))}
          <TabsList aria-label={copy.title} className="grid h-auto w-full max-w-lg grid-cols-4 gap-1 rounded-full bg-[#f4f0e9] p-1">
            {lockCatalogue.generations.map((group, index) => (
              <TabsTrigger
                key={group.id}
                value={group.id}
                aria-label={`${group.id} · ${copy.groups[index]}`}
                style={{ borderColor: generation === group.id ? GOLD : "transparent" }}
                className="min-h-11 min-w-0 rounded-full border-2 px-2 py-2 text-base font-semibold text-[#4a4237] hover:bg-white hover:text-[#211f20] focus-visible:ring-[#896832] data-[state=active]:bg-[#211f20] data-[state=active]:text-white"
              >
                <bdi>{group.id}</bdi>
              </TabsTrigger>
            ))}
          </TabsList>
          {lockCatalogue.generations.map((group, groupIndex) => (
            <TabsContent key={group.id} value={group.id} className="mt-6 md:mt-7">
              <h3 className="text-2xl font-medium md:text-3xl"><bdi>{group.id}</bdi> · {copy.groups[groupIndex]}</h3>
              {locale === "en" && <p className="mt-2 text-sm leading-relaxed" style={{ color: MUTED }}>{group.description}</p>}
              <div className="mt-4 grid gap-3 sm:gap-4 lg:grid-cols-2">
                {lockCatalogue.models.map((model, index) => {
                  if (model.generation !== group.id) return null;
                  const features = lockSceneFeatures(model.slug, locale);

                  return (
                    <Link to={lockPath(model.slug)} key={model.slug} className={`group h-full overflow-hidden rounded-2xl border border-[#e6ded0] bg-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#896832] ${features ? "grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" : "flex flex-col"}`}>
                      {features ? (
                        <SmartLockScene slug={model.slug} name={model.name} />
                      ) : (
                        <div className="flex h-52 items-center justify-center bg-[#f4f0e9] p-5">
                          <img src={lockImage(model.imageSlug ?? model.slug)} alt={`WONLY ${model.name}`} loading="lazy" decoding="async" className="h-full w-full max-h-40 object-contain" />
                        </div>
                      )}
                      <div className={features ? "flex flex-col p-4 md:p-5" : "flex flex-1 flex-col p-5"}>
                        <h4 className="text-xl font-medium"><bdi>{model.name}</bdi></h4>
                        <p className={features ? "mt-1.5 text-sm leading-relaxed" : "mb-5 mt-2 text-sm leading-relaxed"} style={{ color: MUTED }}>{copy.leads[index]}</p>
                        {features && (
                          <ul className="mt-3 list-disc space-y-1 ps-4 text-[13px] leading-snug marker:text-[#a5844a]">
                            {features.map((feature) => <li key={feature}>{feature}</li>)}
                          </ul>
                        )}
                        <span className={`mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#755722] ${features ? "pt-3" : ""}`}>{copy.action} <ArrowRight size={15} aria-hidden className="shrink-0 rtl:rotate-180" /></span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-[#e6ded0] pt-4 text-sm">
          <h3 className="font-medium">{copy.additionalModels}</h3>
          {ADDITIONAL_MODELS.map(([slug, name]) => (
            <Link key={slug} to={lockPath(slug)} className="font-semibold text-[#755722] hover:underline"><bdi>{name}</bdi></Link>
          ))}
          <Link to="/smart-lock-oem-odm" className="inline-flex items-center gap-2 font-semibold text-[#755722] hover:underline">
            {copy.oem} <ArrowRight size={15} aria-hidden className="rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
