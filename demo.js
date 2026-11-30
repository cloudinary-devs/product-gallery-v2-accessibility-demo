// Product Gallery v2.1 beta demo script.
// Requires the widget library (https://product-gallery-v2.cloudinary.com/2.1.0-beta.0/all.js) to be loaded first
// and the control panel markup from index.html to be on the page.
(function () {
  const $ = (id) => document.getElementById(id);
  if (!window.cloudinary || !$('pgwb-gallery')) return;
  // Caption and subtitle files are plain WebVTT files hosted as raw assets in Cloudinary.
  const TRACKS = 'https://res.cloudinary.com/demo/raw/upload/docs/pgw_blog/red_sneaker/video/red_sneaker_lifestyle';
  const FOLDER = 'docs/pgw_blog/red_sneaker/';
  const stills = [
    ['red_sneaker_1_three_quarter', 'Red running sneaker, three-quarter view'],
    ['red_sneaker_7_studio', 'Red running sneaker on a warm beige studio backdrop with soft lighting'],
    ['red_sneaker_2_side', 'Red running sneaker, side profile'],
    ['red_sneaker_3_front', 'Red running sneaker, front view'],
    ['red_sneaker_4_rear', 'Red running sneaker, rear view'],
    ['red_sneaker_5_top', 'Red running sneaker, view from above'],
    ['red_sneaker_6_detail', 'Close-up of the sneaker laces and tongue']
  ];
  const images = stills.map(([id, altText]) => ({ publicId: FOLDER + id, altText }));
  const texts = {
    en: {},
    pl: {
      nextAsset: 'Następny element', previousAsset: 'Poprzedni element', gallery: 'Galeria zdjęć',
      thumbnails: 'Miniatury', close: 'Zamknij', zoom: 'Powiększenie', zoomAsset: 'Powiększ: {name}',
      zoomIn: 'Powiększ', zoomOut: 'Pomniejsz', rotateLeft: 'Obróć w lewo', rotateRight: 'Obróć w prawo',
      play: 'Odtwórz', pause: 'Wstrzymaj', slidePosition: '{position} z {total}'
    },
    fr: {
      nextAsset: 'Élément suivant', previousAsset: 'Élément précédent', gallery: 'Galerie d’images',
      thumbnails: 'Miniatures', close: 'Fermer', zoom: 'Zoom', zoomAsset: 'Zoom : {name}',
      zoomIn: 'Zoom avant', zoomOut: 'Zoom arrière', rotateLeft: 'Pivoter à gauche', rotateRight: 'Pivoter à droite',
      play: 'Lecture', pause: 'Pause', slidePosition: '{position} sur {total}'
    }
  };
  // Single source of truth for everything the controls can change.
  const state = {
    mode: 'classic', carouselStyle: 'thumbnails', carouselLocation: 'left', aspectRatio: '1:1',
    transition: 'slide', navigation: 'mouseover', loop: false,
    zoomType: 'inline', zoomTrigger: 'click',
    active: '#0078ff', radius: 0,
    player: 'cloudinary', audioDesc: false, rotate: true, autoRotate: false, lang: 'en'
  };
  // The array order is the display order. Rich media goes near the front so it isn't missed
  // behind a long run of images.
  const video = {
    publicId: `${FOLDER}video/red_sneaker_lifestyle`,
    mediaType: 'video',
    altText: 'A runner in red sneakers striding along a riverside path at golden hour, with a spoken voiceover',
    textTracks: {
      captions: { url: `${TRACKS}.en.vtt`, label: 'English', language: 'en' },
      subtitles: [
        { url: `${TRACKS}.fr.vtt`, label: 'Français', language: 'fr' },
        { url: `${TRACKS}.pl.vtt`, label: 'Polski', language: 'pl' }
      ]
    },
    // The same clip with a narrator describing the action, mixed into the audio
    audioDescription: { publicId: `${FOLDER}video/red_sneaker_lifestyle_described` }
  };
  const spin = { tag: 'red_sneaker_360_pgw_demo', mediaType: 'spin' };
  const model = { publicId: 'docs/3d/red_sneaker', mediaType: '3d' };
  const mediaAssets = [images[0], video, spin, model, ...images.slice(1)];
  const IDX = { video: 1, spin: 2, model: 3 };
  function options() {
    const s = state;
    return {
      displayProps: { mode: s.mode, spacing: 12 },
      carouselStyle: s.carouselStyle,
      carouselLocation: s.carouselLocation,
      aspectRatio: s.aspectRatio,
      transition: s.transition,
      navigation: s.navigation,
      carouselLoop: s.loop ? 'jump' : undefined,
      radius: s.radius,
      borderWidth: s.radius ? 2 : 0,
      borderColor: s.radius ? '#9aa5b5' : 'transparent',
      themeProps: { active: s.active },
      zoomProps: {
        type: s.zoomType, trigger: s.zoomTrigger,
        steps: s.zoomType === 'popup' ? 3 : 0, stepLimit: true, level: 1.5
      },
      videoProps: { playerType: s.player, controls: 'all', autoplay: false, sound: false, bigPlayButton: true, preferAudioDescription: s.audioDesc },
      spinProps: { showRotateButtons: s.rotate, animate: 'none' },
      ar3dProps: { showAR: true, autoRotate: s.autoRotate, showRotateButtons: s.rotate, showZoomButtons: true },
      accessibilityProps: { language: s.lang, texts: texts[s.lang] },
      viewportBreakpoints: [{ breakpoint: 520, carouselStyle: 'indicators', carouselLocation: 'bottom', navigation: 'always' }]
    };
  }
  const gallery = cloudinary.galleryWidget({
    container: '#pgwb-gallery',
    cloudName: 'demo',
    mediaAssets,
    ...options()
  });
  gallery.render();
  // Event log
  const log = $('pgwb-log');
  function write(name, data) {
    const row = document.createElement('div');
    const time = new Date().toLocaleTimeString([], { hour12: false });
    const label = data && data.label ? ` (${String(data.label).split('/').pop()})` : '';
    row.innerHTML = `<span class="t">${time}</span> ${name}${label}`;
    log.appendChild(row);
    while (log.children.length > 60) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
  }
  write('Gallery events appear here. Interact with the gallery!');
  ['thumbclick', 'thumbnext', 'thumbprev', 'viewernext', 'viewerprev', 'indicatorclick', 'zoomin', 'zoomout',
   'videostart', 'videopause', 'videoprogress', 'spinclick', '3dmodelloaded', 'onQrReady'
  ].forEach((evt) => gallery.on(evt, (d) => write(evt, d)));
  // Controls: each one changes state, then calls update() with the affected options.
  function bind(id, key, parse) {
    $(id).addEventListener('change', (e) => {
      const el = e.target;
      state[key] = parse ? parse(el) : el.value;
      if (state.mode === 'expanded' && (state.carouselLocation === 'top' || state.carouselLocation === 'bottom')) {
        state.carouselLocation = 'left'; $('pgwb-location').value = 'left';
      }
      gallery.update(options());
      write(`update(): ${key} = ${state[key]}`);
    });
  }
  bind('pgwb-mode', 'mode');
  bind('pgwb-carousel', 'carouselStyle');
  bind('pgwb-location', 'carouselLocation');
  bind('pgwb-aspect', 'aspectRatio');
  bind('pgwb-transition', 'transition');
  bind('pgwb-nav', 'navigation');
  bind('pgwb-loop', 'loop', (el) => el.checked);
  bind('pgwb-zoomtype', 'zoomType');
  bind('pgwb-zoomtrigger', 'zoomTrigger');
  bind('pgwb-active', 'active');
  bind('pgwb-radius', 'radius', (el) => (el.checked ? 24 : 0));
  bind('pgwb-player', 'player');
  bind('pgwb-audiodesc', 'audioDesc', (el) => el.checked);
  bind('pgwb-rotate', 'rotate', (el) => el.checked);
  bind('pgwb-autorotate', 'autoRotate', (el) => el.checked);
  bind('pgwb-lang', 'lang');
  $('pgwb-prev').addEventListener('click', () => gallery.prevItem());
  $('pgwb-next').addEventListener('click', () => gallery.nextItem());
  $('pgwb-video').addEventListener('click', () => gallery.setItem(IDX.video));
  $('pgwb-spin').addEventListener('click', () => gallery.setItem(IDX.spin));
  $('pgwb-3d').addEventListener('click', () => gallery.setItem(IDX.model));
  window.pgwbGallery = gallery; // handy for poking around in the console
})();
