(() => {
  // Keep these keys stable: printed QR codes use them.
  const guides = new Map([
    ['door-installation', { title: '门体安装', videoUrl: '' }],
    ['handle-installation', { title: '拉手安装', videoUrl: '' }],
    ['network-setup', { title: '联网安装', videoUrl: '' }],
  ]);
  const guide = guides.get(new URLSearchParams(window.location.search).get('guide'));
  if (!guide) return;

  const page = document.querySelector('#x70-guide');
  const heading = document.querySelector('#x70-guide-title');
  document.querySelector('#x70-support').hidden = true;
  page.hidden = false;
  page.lang = 'zh-CN';
  heading.textContent = guide.title;
  document.title = `${guide.title} | WONLY X70`;

  if (guide.videoUrl) {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.className = 'video-player';
    video.setAttribute('aria-label', guide.title);
    video.src = guide.videoUrl;
    document.querySelector('#x70-guide-player').replaceChildren(video);
  }
})();
