import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { GOLD, GOLD_DEEP, CHAMP, SILVER, CHAMP_BG, DARK, MUTED, eyebrow, h2cls, Reveal, SiteHeader, SiteFooter, CtaBand, useQuoteStore } from "@/lib/site-ui";
import { RelatedInsights } from "@/lib/related-insights";

export type Feature = { icon: LucideIcon; t: string; d: string };
export type Series = { id?: string; name: string; tag?: string; d: string; img: string; path?: string };
export type ProductPageData = {
  seo: { title: string; description: string; path: string };
  hero: { eyebrow: string; title: React.ReactNode; sub: string; img: string; mode: "render" | "scene"; fullBleed?: boolean; hideLearnMore?: boolean; sideBySide?: boolean; srcSet?: string; mobileSrcSet?: string };
  highlights?: string[];
  seriesEyebrow?: string;
  seriesTitle?: string;
  series?: Series[];
  clickableSeriesCards?: boolean;
  seriesImageFit?: "contain";
  featuresEyebrow: string;
  featuresTitle: string;
  features: Feature[];
  band?: { img: string; secondImg?: string; eyebrow: string; title: string; sideBySide?: boolean; dimensions?: { width: number; height: number }; alt?: string };
  ecosystem?: { eyebrow: string; title: string; items: { img: string; name: string }[] };
  virtualExperience?: { eyebrow: string; title: string; sub: string; cta: string; href: string; img: string };
  specs?: [string, string][];
  cta: { eyebrow?: string; title: string; sub: string };
};

export function ProductPage({ data, afterSeries }: { data: ProductPageData; afterSeries?: ReactNode }) {
  useSeo({ title: data.seo.title, description: data.seo.description, path: data.seo.path, type: "product" });
  const { hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  const openQuote = useQuoteStore((s) => s.openQuote);
  const seriesImageClassName = `h-full w-full ${data.seriesImageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-105`;
  return (
    <div className="w-full font-sans antialiased overflow-x-hidden" style={{ background: CHAMP_BG, color: DARK }}>
      <SiteHeader />

      {data.hero.mode === "render" || data.hero.sideBySide ? (
        <section className={`relative flex w-full items-center overflow-hidden ${data.hero.fullBleed ? "min-h-[100svh] bg-[#0d0d0d]" : "min-h-[90vh]"}`} style={data.hero.fullBleed ? undefined : { background: "radial-gradient(120% 90% at 80% 22%, #2a2627 0%, #0d0d0d 70%)" }}>
          {data.hero.fullBleed && (
            <>
              <picture className="absolute inset-0">
                {data.hero.mobileSrcSet && <source media="(max-width: 767px)" srcSet={data.hero.mobileSrcSet} sizes="100vw" />}
                <img
                  src={data.hero.img}
                  srcSet={data.hero.srcSet}
                  sizes={data.hero.srcSet ? "100vw" : undefined}
                  alt=""
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[65%_58%] md:object-[center_60%]"
                />
              </picture>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/15 rtl:bg-gradient-to-l" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30" />
            </>
          )}
          <div className={`relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-[7vw] pb-16 pt-24 ${data.hero.fullBleed ? "" : "md:grid-cols-2"}`}>
            <div>
              <div className={eyebrow + " mb-6"} style={{ color: CHAMP }}>{data.hero.eyebrow}</div>
              <h1 className="font-light uppercase text-white leading-[1.07] tracking-[0.05em] text-[38px] md:text-[62px]">{data.hero.title}</h1>
              <p className="mt-7 max-w-md text-base md:text-lg font-normal leading-relaxed" style={{ color: "#efe9dd" }}>{data.hero.sub}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => openQuote()} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-transform hover:scale-[1.03]" style={{ background: GOLD, color: DARK }}>Get a Quote <ArrowRight size={15} /></button>
                {!data.hero.hideLearnMore && <a href="#features" className="inline-flex items-center px-7 py-3.5 rounded-full text-sm font-medium border transition-colors hover:bg-white/5" style={{ borderColor: "rgba(255,255,255,0.25)", color: "#fff" }}>Learn More</a>}
                {data.virtualExperience && (
                  <a
                    href={data.virtualExperience.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    style={{ borderColor: GOLD, color: CHAMP }}
                  >
                    {data.virtualExperience.cta} <ArrowRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
            {!data.hero.fullBleed && <Reveal className="relative">
              <div className={`relative mx-auto w-full overflow-hidden rounded-3xl ${data.hero.sideBySide ? "max-w-[576px] aspect-[576/395]" : "max-w-[420px] aspect-[3/4]"}`} style={{ background: "linear-gradient(160deg, rgba(212,196,160,0.14), rgba(255,255,255,0.02))", border: "1px solid rgba(255,255,255,0.1)" }}>
                <img src={data.hero.img} alt="" className={`absolute inset-0 h-full w-full object-contain ${data.hero.sideBySide ? "" : "p-8"}`} />
              </div>
            </Reveal>}
          </div>
        </section>
      ) : (
        <section className="relative h-[82vh] min-h-[520px] w-full overflow-hidden flex items-center" style={{ background: "#0d0d0d" }}>
          <img src={data.hero.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.5) 60%, rgba(13,13,13,0.25) 100%)" }} />
          <div className="relative z-10 px-[7vw] max-w-3xl">
            <div className={eyebrow + " mb-6"} style={{ color: CHAMP }}>{data.hero.eyebrow}</div>
            <h1 className="font-light uppercase text-white leading-[1.08] tracking-[0.05em] text-[40px] md:text-[70px]">{data.hero.title}</h1>
            <p className="mt-7 max-w-lg text-base md:text-lg font-normal leading-relaxed" style={{ color: "#efe9dd" }}>{data.hero.sub}</p>
            <button onClick={() => openQuote()} className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-transform hover:scale-[1.03]" style={{ background: GOLD, color: DARK }}>Get a Quote <ArrowRight size={15} /></button>
          </div>
        </section>
      )}

      {data.highlights && (
        <section className="px-[7vw] py-16 md:py-20" style={{ background: "#fff" }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            {data.highlights.map((h, i) => (
              <Reveal key={h} delay={i * 80}>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: `${GOLD}1f` }}><Check size={14} style={{ color: GOLD }} /></span>
                  <span className="text-base font-normal leading-relaxed" style={{ color: DARK }}>{h}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {data.series && (
        <section id="series" className="px-[7vw] py-24 md:py-32" style={{ background: CHAMP_BG }}>
          <Reveal className="max-w-3xl">
            <div className={eyebrow} style={{ color: GOLD_DEEP }}>{data.seriesEyebrow ?? "Product Series"}</div>
            <h2 className={h2cls + " mt-5"} style={{ color: DARK }}>{data.seriesTitle ?? "Explore The Full Range"}</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.series.map((s, i) => (
              <Reveal key={s.name} id={s.id} className={s.id ? "scroll-mt-28" : undefined} delay={(i % 3) * 80}>
                {data.clickableSeriesCards && s.path ? (
                  <Link to={s.path} aria-label={`View ${s.name} details`} className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b99a5b]">
                    <div className="h-full flex flex-col rounded-2xl overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(34,31,32,0.28)]" style={{ borderColor: `${SILVER}66` }}>
                      <div className="relative h-[220px] overflow-hidden shrink-0" style={{ background: CHAMP_BG }}>
                        <img src={s.img} alt={s.name} loading="lazy" className={seriesImageClassName} />
                        {s.tag && <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-medium" style={{ background: GOLD, color: DARK }}>{s.tag}</span>}
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-lg font-medium" style={{ color: DARK }}>{s.name}</h3>
                        <p className="mt-2 text-sm font-normal leading-relaxed flex-1" style={{ color: MUTED }}>{s.d}</p>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium" style={{ color: GOLD }}>View details <ArrowRight size={15} /></span>
                      </div>
                    </div>
                  </Link>
                ) : <div className="group h-full flex flex-col rounded-2xl overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(34,31,32,0.28)]" style={{ borderColor: `${SILVER}66` }}>
                  <div className="relative h-[220px] overflow-hidden shrink-0" style={{ background: CHAMP_BG }}>
                    <img src={s.img} alt={s.name} loading="lazy" className={seriesImageClassName} />
                    {s.tag && <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-medium" style={{ background: GOLD, color: DARK }}>{s.tag}</span>}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-medium" style={{ color: DARK }}>{s.name}</h3>
                    <p className="mt-2 text-sm font-normal leading-relaxed flex-1" style={{ color: MUTED }}>{s.d}</p>
                    {s.path && <Link to={s.path} className="mt-4 inline-flex items-center gap-2 text-sm font-medium" style={{ color: GOLD }}>View details <ArrowRight size={15} /></Link>}
                  </div>
                </div>}
              </Reveal>
            ))}
          </div>
        </section>
      )}
      {afterSeries}

      <section id="features" className="px-[7vw] py-24 md:py-32" style={{ background: data.series ? "#fff" : (data.highlights ? CHAMP_BG : "#fff") }}>
        <Reveal className="max-w-3xl">
          <div className={eyebrow} style={{ color: GOLD_DEEP }}>{data.featuresEyebrow}</div>
          <h2 className={h2cls + " mt-5"} style={{ color: DARK }}>{data.featuresTitle}</h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.features.map((f, i) => (
            <Reveal key={f.t} delay={(i % 3) * 80}>
              <div className="group h-full rounded-2xl p-7 border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(34,31,32,0.28)]" style={{ background: "#fff", borderColor: `${SILVER}66` }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110" style={{ background: GOLD }}>
                  <f.icon size={20} style={{ color: "#fff" }} />
                </div>
                <h3 className="mt-5 text-lg font-medium" style={{ color: DARK }}>{f.t}</h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed" style={{ color: MUTED }}>{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {data.band?.sideBySide ? (
        <section className="bg-[#221f20] px-[7vw] py-14 text-white md:py-20">
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-14">
            <Reveal>
              <div className={eyebrow + " mb-5"} style={{ color: CHAMP }}>{data.band.eyebrow}</div>
              <h2 className="text-[28px] font-light leading-tight md:text-[42px]">{data.band.title}</h2>
            </Reveal>
            <img src={data.band.img} alt={data.band.alt ?? ""} width={data.band.dimensions?.width} height={data.band.dimensions?.height} className="mx-auto h-auto w-full max-w-[440px] rounded-2xl" loading="lazy" />
          </div>
        </section>
      ) : data.band && (
        <section className="relative h-[54vh] min-h-[360px] w-full overflow-hidden flex items-center justify-center">
          {data.band.secondImg ? (
            <div className="absolute inset-0 grid grid-cols-2" aria-hidden="true">
              <img src={data.band.img} alt="" loading="lazy" className="h-full w-full min-w-0 object-cover object-[33%_62%] md:object-[left_68%]" />
              <img src={data.band.secondImg} alt="" loading="lazy" className="h-full w-full min-w-0 object-cover object-[64%_53%] md:object-[center_62%]" />
            </div>
          ) : (
            <img src={data.band.img} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          )}
          <div className="absolute inset-0" style={{ background: data.band.secondImg ? "linear-gradient(0deg, rgba(29,24,22,.38), rgba(29,24,22,.62), rgba(29,24,22,.24))" : "linear-gradient(rgba(34,31,32,0.5), rgba(34,31,32,0.72))" }} />
          <Reveal className="relative z-10 text-center px-6 max-w-4xl">
            <div className={eyebrow + " mb-5"} style={{ color: CHAMP }}>{data.band.eyebrow}</div>
            <h2 className="font-light text-white leading-[1.1] text-[28px] md:text-[50px]">{data.band.title}</h2>
          </Reveal>
        </section>
      )}

      {data.specs && (
        <section className="px-[7vw] py-24 md:py-32" style={{ background: data.band ? CHAMP_BG : "#fff" }}>
          <Reveal className="max-w-3xl">
            <div className={eyebrow} style={{ color: GOLD_DEEP }}>Specifications</div>
            <h2 className={h2cls + " mt-5"} style={{ color: DARK }}>The Details, In Full</h2>
          </Reveal>
          <div className="mt-12 max-w-4xl border-t" style={{ borderColor: `${SILVER}66` }}>
            {data.specs.map(([k, v]) => (
              <Reveal key={k}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8 py-5 border-b" style={{ borderColor: `${SILVER}44` }}>
                  <div className="text-[11px] tracking-[0.2em] uppercase font-medium" style={{ color: GOLD }}>{k}</div>
                  <div className="md:col-span-2 text-sm md:text-base font-normal" style={{ color: DARK }}>{v}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {data.ecosystem && (
        <section className="px-[7vw] py-24 md:py-32" style={{ background: data.specs ? "#fff" : CHAMP_BG }}>
          <Reveal>
            <div className={eyebrow} style={{ color: GOLD_DEEP }}>{data.ecosystem.eyebrow}</div>
            <h2 className={h2cls + " mt-5"} style={{ color: DARK }}>{data.ecosystem.title}</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {data.ecosystem.items.map((it, i) => (
              <Reveal key={it.name} delay={(i % 6) * 60}>
                <div className="rounded-2xl bg-white border p-4 text-center h-full" style={{ borderColor: `${SILVER}44` }}>
                  <div className="h-[130px] flex items-center justify-center">
                    <img src={it.img} alt={it.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="mt-3 text-[12px] font-medium tracking-[0.04em]" style={{ color: DARK }}>{it.name}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {data.virtualExperience && (
        <section id="virtual-experience" className="px-[7vw] py-16 md:py-24" style={{ background: CHAMP_BG }}>
          <div className="max-w-[1400px] mx-auto overflow-hidden rounded-3xl bg-[#1a1718] text-white grid grid-cols-1 lg:grid-cols-2">
            <div className="flex items-center bg-[#2d2521] p-2.5 md:p-4">
              <img src={data.virtualExperience.img} alt="" width={1251} height={553} loading="lazy" className="h-auto w-full rounded-xl" />
            </div>
            <div className="flex flex-col justify-center items-start p-8 md:p-12 lg:p-16">
              <div className={eyebrow} style={{ color: CHAMP }}>{data.virtualExperience.eyebrow}</div>
              <h2 className="mt-5 text-3xl md:text-4xl font-light leading-tight">{data.virtualExperience.title}</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed" style={{ color: "rgba(255,255,255,.72)" }}>{data.virtualExperience.sub}</p>
              <a href={data.virtualExperience.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-medium transition-transform hover:scale-[1.02]" style={{ background: GOLD, color: DARK }}>
                {data.virtualExperience.cta}<ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      )}

      <RelatedInsights />
      <CtaBand eyebrowText={data.cta.eyebrow} title={data.cta.title} sub={data.cta.sub} />
      <SiteFooter />
    </div>
  );
}
