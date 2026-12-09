const modelName = document.body.dataset.model;
const heroHeading = document.querySelector('#model');
const heroProduct = document.querySelector('.hero .product');
const [smartWord, lockWord] = document.querySelectorAll('.hero-word');

function fitHeroWords() {
  const heading = heroHeading.getBoundingClientRect();
  const product = heroProduct.getBoundingClientRect();
  const gap = Math.min(12, heading.width * .02);
  const wordWidth = Math.max(1, (heading.width - product.width) / 2 - gap);
  smartWord.style.setProperty('--word-scale', String(Math.min(1, wordWidth / smartWord.offsetWidth)));
  lockWord.style.setProperty('--word-scale', String(Math.min(1, wordWidth / lockWord.offsetWidth)));
}

const heroObserver = new ResizeObserver(fitHeroWords);
heroObserver.observe(heroHeading);
heroObserver.observe(heroProduct);
document.fonts.ready.then(fitHeroWords);

const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(selected) {
  if (selected.id !== 'video-tab') {
    document.querySelector('#video-player').replaceChildren();
    document.querySelector('.video-card').hidden = false;
    document.querySelector('.video-pending').textContent = '';
  }
  const center = (tabs.indexOf(selected) + 0.5) * 100 / tabs.length;
  selected.parentElement.style.setProperty("--active-position", `${center}%`);
  tabs.forEach(tab => {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    const targets = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    const next = tabs[targets[event.key]];
    if (!next) return;
    event.preventDefault();
    activateTab(next);
    next.focus();
  });
});
const manual = document.querySelector('.manual-card');
const manualUrl = manual.dataset.manualUrl;
if (manualUrl) {
  const dialog = document.querySelector('#manual-dialog');
  const page = document.querySelector('#manual-page');
  const download = document.querySelector('#download-manual');
  download.href = manualUrl;
  dialog.querySelector('.dialog-link').href = manualUrl;
  manual.querySelector('.actions').hidden = false;
  manual.querySelector('.manual-pending').hidden = true;
  document.querySelector('#preview-manual').addEventListener('click', () => {
    const coverUrl = manual.dataset.previewPage;
    const viewer = document.createElement(coverUrl ? 'img' : 'iframe');
    viewer.src = coverUrl || manualUrl;
    if (coverUrl) {
      viewer.className = 'pdf-page';
      viewer.alt = modelName + ' PDF cover';
    } else {
      viewer.title = modelName + ' user manual PDF';
    }
    page.replaceChildren(viewer);
    dialog.showModal();
  });
  dialog.addEventListener('close', () => page.replaceChildren());
}
const videoCard = document.querySelector('.video-card');
const videoStatus = document.querySelector('.video-pending');
const videoTitle = document.querySelector('#video-title');
const playerMount = document.querySelector('#video-player');
const playVideo = document.querySelector('#play-video');
const videoList = document.querySelector('#video-list');
const videoItems = [...videoList.querySelectorAll('.video-item')];
let selectedVideo = videoItems[0];
videoItems.forEach(item => item.addEventListener('click', () => {
  selectedVideo = item;
  videoItems.forEach(option => option.setAttribute('aria-pressed', String(option === item)));
  videoTitle.textContent = item.querySelector('strong').textContent;
  playVideo.setAttribute('aria-label', 'Play ' + modelName + ' ' + videoTitle.textContent.toLowerCase());
  playerMount.replaceChildren();
  videoCard.hidden = false;
  videoStatus.textContent = '';
}));
playVideo.addEventListener('click', () => {
  const videoUrl = selectedVideo.dataset.videoUrl;
  if (!videoUrl) {
    videoStatus.textContent = 'This video is not available yet.';
    return;
  }
  const embed = selectedVideo.dataset.videoType === 'embed';
  const player = document.createElement(embed ? 'iframe' : 'video');
  const source = new URL(videoUrl, document.baseURI);
  if (embed) {
    source.searchParams.set('autoplay', '1');
    player.title = modelName + ' ' + videoTitle.textContent.toLowerCase();
    player.allowFullscreen = true;
    player.allow = 'autoplay; encrypted-media; picture-in-picture';
  } else {
    player.controls = true;
    player.playsInline = true;
    player.autoplay = true;
  }
  player.className = 'video-player';
  player.src = source.href;
  playerMount.replaceChildren(player);
  videoStatus.textContent = '';
  videoCard.hidden = true;
  player.focus({ preventScroll: true });
});
