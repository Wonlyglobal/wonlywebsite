import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { homeSectionText, type HomeCopy } from "@/lib/home-locales";
import type { Locale } from "@/lib/i18n";

const MEDIA = `${import.meta.env.BASE_URL}videos/home-factory-banner-hd`;
const MOBILE = "(max-width: 767px)";

function getVideoSource() {
  if (typeof window === "undefined") return "";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isEditor = new URLSearchParams(window.location.search).get("cms_canvas") === "1";
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (reducedMotion || isEditor || connection?.saveData) return "";
  return `${MEDIA}-${window.matchMedia(MOBILE).matches ? "mobile" : "desktop"}.mp4`;
}

export function HomeVideoHero({ copy, locale }: { copy: HomeCopy["hero"]; locale: Locale }) {
  const video = useRef<HTMLVideoElement | null>(null);
  const videoSlot = useRef<HTMLDivElement>(null);
  const [source, setSource] = useState(getVideoSource);
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(false);
  const t = (value: string) => homeSectionText(locale, value);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMedia = () => setSource(getVideoSource());
    mobile.addEventListener("change", updateMedia);
    reduced.addEventListener("change", updateMedia);
    return () => {
      mobile.removeEventListener("change", updateMedia);
      reduced.removeEventListener("change", updateMedia);
    };
  }, []);

  useEffect(() => {
    const slot = videoSlot.current;
    const earlyPlayer = document.querySelector<HTMLVideoElement>("#home-banner-early-video");
    const matchesSource = source && earlyPlayer?.src === new URL(source, document.baseURI).href;
    const reusablePlayer = matchesSource && earlyPlayer && !earlyPlayer.error ? earlyPlayer : null;
    if (earlyPlayer && (!slot || !reusablePlayer)) {
      earlyPlayer.pause();
      earlyPlayer.removeAttribute("src");
      earlyPlayer.load();
      earlyPlayer.remove();
    }
    if (!slot || !source) return;

    const player = reusablePlayer ?? document.createElement("video");
    player.muted = true;
    player.defaultMuted = true;
    player.autoplay = true;
    player.loop = true;
    player.playsInline = true;
    player.preload = "auto";
    player.className = "block h-full w-full object-cover";
    player.setAttribute("aria-hidden", "true");
    let frameRequest: number | undefined;
    let paintRequest: number | undefined;
    let hasShownFrame = false;
    function revealVideo() {
      hasShownFrame = true;
      setShowVideo(true);
    }
    const onPlaying = () => {
      setPlaying(true);
      if (hasShownFrame || frameRequest !== undefined || paintRequest !== undefined) return;
      if (typeof player.requestVideoFrameCallback === "function") {
        frameRequest = player.requestVideoFrameCallback(revealVideo);
      } else {
        paintRequest = requestAnimationFrame(() => {
          paintRequest = requestAnimationFrame(revealVideo);
        });
      }
    };
    const onPause = () => setPlaying(false);
    const onError = () => { setSource(""); setPlaying(false); setShowVideo(false); };
    player.addEventListener("playing", onPlaying);
    player.addEventListener("pause", onPause);
    player.addEventListener("error", onError);
    if (!reusablePlayer) player.src = source;
    const moveBefore = (slot as HTMLDivElement & {
      moveBefore?: (node: HTMLElement, reference: HTMLElement | null) => void;
    }).moveBefore;
    if (reusablePlayer && moveBefore) moveBefore.call(slot, player, null);
    else slot.append(player);
    player.removeAttribute("id");
    video.current = player;
    if (!player.paused && player.readyState >= player.HAVE_CURRENT_DATA) onPlaying();
    else void player.play().catch(() => { if (player.error) onError(); });

    return () => {
      if (frameRequest !== undefined) player.cancelVideoFrameCallback(frameRequest);
      if (paintRequest !== undefined) cancelAnimationFrame(paintRequest);
      player.removeEventListener("playing", onPlaying);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("error", onError);
      player.pause();
      player.remove();
      video.current = null;
      setPlaying(false);
      setShowVideo(false);
    };
  }, [source]);

  function followHeroLink(event: MouseEvent<HTMLAnchorElement>, label: string, section: string) {
    trackEvent("cta_click", { cta_name: label, source_section: "homepage_hero", destination: `homepage_${section}` });
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = document.getElementById(section);
    if (!destination) return;
    event.preventDefault();
    if (window.location.hash !== `#${section}`) window.history.pushState(null, "", `#${section}`);
    destination.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
  }

  const mediaControl = t(playing ? "Pause background video" : "Play background video");

  return (
    <section id="top" aria-labelledby="home-hero-title" className="home-banner-hero relative isolate flex min-h-[88svh] w-full flex-col items-center overflow-hidden bg-[#14161a] px-4 pb-[4.5rem] pt-32 text-center text-white sm:min-h-[94svh] sm:px-8 md:pb-9">
      <div ref={videoSlot} className="pointer-events-none absolute inset-0 -z-20" />
      <picture className={`pointer-events-none absolute inset-0 -z-20 ${showVideo ? "opacity-0" : ""}`}>
        <source media={MOBILE} srcSet={`${MEDIA}-mobile.webp`} />
        <img src={`${MEDIA}-desktop.webp`} alt="" fetchPriority="high" className="h-full w-full object-cover" />
      </picture>
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse at center, rgba(10,12,15,.72), rgba(10,12,15,.35) 78%), linear-gradient(0deg, rgba(10,12,15,.55), transparent 43%, rgba(10,12,15,.36))" }}
      />
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col items-center justify-center pb-8 pt-4 md:pb-10">
        <p dir="ltr" className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#e4c58d] sm:mb-5 sm:text-sm">SSE 605268</p>
        <h1 id="home-hero-title" className="whitespace-pre-line text-balance text-[clamp(2.15rem,5vw,4rem)] font-light leading-[1.08] tracking-[-0.035em] [text-shadow:0_2px_20px_#0008]">
          {copy.title}
        </h1>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
          <a href="#products" onClick={(event) => followHeroLink(event, "Explore Products", "products")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#bfa06a] px-5 py-2.5 text-sm font-semibold text-[#221f20] transition-colors hover:bg-[#d4b781] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6">
            {t("Explore Products")} <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
          </a>
          <a href="#contact" onClick={(event) => followHeroLink(event, "Get a Quote", "contact")} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/75 bg-black/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black/50 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6">
            {t("Get a Quote")}
          </a>
        </div>
      </div>
      <dl className="mx-auto grid w-full max-w-[42rem] grid-cols-3 divide-x divide-white/25 border-t border-white/25 pt-3 rtl:divide-x-reverse sm:pt-5">
        {[
          { label: "Manufacturing Base", value: "1M+", unit: "m²" },
          { label: "Doors per Year", value: "6M" },
          { label: "Countries & Regions", value: "60+" },
        ].map(({ label, value, unit }) => (
          <div key={label} className="flex flex-col gap-1 px-1.5 sm:gap-2 sm:px-4">
            <dt className="text-[11px] leading-tight text-white sm:text-sm">{t(label)}</dt>
            <dd dir="ltr" className="order-first whitespace-nowrap text-[clamp(1.25rem,5vw,2.5rem)] font-medium leading-none tabular-nums text-[#e4c58d]">
              {value}{unit && <> <span className="text-[.62em]">{unit}</span></>}
            </dd>
          </div>
        ))}
      </dl>
      {source && (
        <button
          type="button"
          aria-label={mediaControl}
          title={mediaControl}
          className="absolute bottom-5 end-5 grid size-11 place-items-center rounded-full border border-white/55 bg-black/45 text-white hover:bg-black/70 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-7 sm:end-8"
          onClick={() => {
            const player = video.current;
            if (!player) return;
            if (player.paused) void player.play().catch(() => setPlaying(false));
            else player.pause();
          }}
        >
          {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}
