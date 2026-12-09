const assetTag = /^[ \t]*<(?:script type="module" crossorigin src="[^"]+"><\/script>|link rel="(?:modulepreload|stylesheet)" crossorigin href="[^"]+">)[ \t]*$/gm;

function scheduleApplication() {
  const template = document.getElementById("home-app-assets");
  let started = false;

  function start() {
    if (started) return;
    started = true;
    const entry = template.content.querySelector("script");
    const styles = [...template.content.querySelectorAll('link[rel="stylesheet"]')];
    const preloads = [...template.content.querySelectorAll('link[rel="modulepreload"]')];
    const entryPreload = document.createElement("link");
    entryPreload.rel = "modulepreload";
    entryPreload.href = entry.src;
    entryPreload.crossOrigin = entry.crossOrigin;
    document.head.append(entryPreload, ...preloads);

    const stylesReady = styles.map(link => new Promise(resolve => {
      link.addEventListener("load", resolve, { once: true });
      link.addEventListener("error", resolve, { once: true });
      document.head.append(link);
    }));
    void Promise.all(stylesReady).then(() => {
      const script = document.createElement("script");
      script.type = "module";
      script.src = entry.src;
      script.crossOrigin = entry.crossOrigin;
      document.head.append(script);
    });
  }

  if (location.pathname === "/" && document.documentElement.dataset.homeBannerEarlySource) {
    document.documentElement.setAttribute("data-home-video-first", "");
    window.wonlyStartHomeApp = start;
  } else {
    start();
  }
}

function startVisibleVideo() {
  const startApp = window.wonlyStartHomeApp;
  if (!startApp) return;

  const stage = document.querySelector("#static-fallback > main");
  if (!stage) {
    startApp();
    return;
  }
  const video = document.createElement("video");
  video.id = "home-banner-early-video";
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.setAttribute("aria-hidden", "true");
  stage.prepend(video);
  video.src = document.documentElement.dataset.homeBannerEarlySource;

  const deadline = setTimeout(startApp, 420);
  function showFirstFrame() {
    clearTimeout(deadline);
    video.setAttribute("data-first-frame", "");
    startApp();
  }
  if (typeof video.requestVideoFrameCallback === "function") {
    video.requestVideoFrameCallback(showFirstFrame);
  } else {
    video.addEventListener("playing", () => requestAnimationFrame(showFirstFrame), { once: true });
  }
  void video.play().catch(startApp);
}

const fastHeroStyles = `
  [data-home-video-first] #static-fallback > main {
    position: relative;
    isolation: isolate;
    overflow: hidden;
  }
  [data-home-video-first] #static-fallback[hidden] { display: none !important; }
  [data-home-video-first] #home-banner-early-video {
    position: absolute;
    z-index: -2;
    opacity: 0;
  }
  [data-home-video-first] #home-banner-early-video[data-first-frame] { opacity: 1; }
  [data-home-video-first] #static-fallback > main:has(#home-banner-early-video[data-first-frame])::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: #14161a80;
    pointer-events: none;
  }
`;

export function optimizeHomeEntry(html) {
  const homeShellMarker = "<!-- WONLY home shell -->";
  const tags = html.match(assetTag) ?? [];
  if (!tags.some(tag => tag.includes('type="module"')) || !html.includes(homeShellMarker)) {
    throw new Error("postbuild: required home video entry markup is missing");
  }

  const assets = `<template id="home-app-assets">\n${tags.join("\n")}\n</template>`;
  return html.replace(assetTag, "").replace("</head>", `
    <style>${fastHeroStyles}</style>
    ${assets}
    <script>(${scheduleApplication.toString()})();</script>
  </head>`).replace(homeShellMarker, `<script>(${startVisibleVideo.toString()})();</script>`);
}
