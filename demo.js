// Product Gallery v2.1 beta demo script.
// Requires the widget library (https://product-gallery-v2.cloudinary.com/2.1.0-beta.1/all.js) to be loaded first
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
  // Translations for the widget's own labels. English is the default, so it needs none:
  // an empty texts object puts every label back.
  const texts = {
    pl: {
      nextAsset: 'Następny element',
      previousAsset: 'Poprzedni element',
      thumbnailsForward: 'Przewiń miniatury do przodu',
      thumbnailsBack: 'Przewiń miniatury do tyłu',
      thumbnails: 'Miniatury',
      showAsset: 'Pokaż: {name}',
      showAssetAt: 'Pokaż element {position} z {total}',
      close: 'Zamknij',
      zoomIn: 'Powiększ',
      zoomOut: 'Pomniejsz',
      gallery: 'Galeria zdjęć',
      model3d: 'Model 3D',
      spinView: 'Widok 360 stopni',
      rotateSpin: 'Obróć widok 360°',
      rotateLeft: 'Obróć w lewo',
      rotateRight: 'Obróć w prawo',
      video: 'wideo',
      mediaError: 'Nie udało się załadować multimediów',
      loading: 'Ładowanie',
      linkCopied: 'Skopiowano link',
      zoomLevel: 'Poziom powiększenia {level} z {total}',
      zoomReset: 'Zresetowano powiększenie',
      zoomPanHint: 'Powiększono. Użyj klawiszy strzałek, aby przesuwać obraz, a klawisza Escape, aby pomniejszyć.',
      zoomLevelPanHint: 'Poziom powiększenia {step} z {steps}. Użyj klawiszy strzałek, aby przesuwać obraz.',
      arQrModal: 'Zobacz w rzeczywistości rozszerzonej',
      closeQrModal: 'Zamknij okno z kodem QR',
      carousel: 'karuzela',
      slide: 'slajd',
      slidePosition: '{position} z {total}',
      zoom: 'Powiększenie',
      zoomAsset: 'Powiększ: {name}',
      indicators: 'Elementy galerii',
      goToAsset: 'Przejdź do elementu {index} z {total}',
      rotateModel: 'Obróć model 3D',
      rotateUp: 'Obróć w górę',
      rotateDown: 'Obróć w dół',
      pauseRotation: 'Wstrzymaj obracanie',
      startRotation: 'Rozpocznij obracanie',
      model3dKeyboardHint: 'Użyj klawiszy strzałek, aby obracać, oraz plusa i minusa, aby powiększać',
      model3dKeyboardHintButtons: 'Użyj przycisków obrotu lub klawiszy strzałek, aby obracać, oraz plusa i minusa, aby powiększać',
      arQrCode: 'Kod QR do otwarcia tego modelu w rzeczywistości rozszerzonej',
      arScanQrCode: 'Zeskanuj ten kod QR:',
      copyArLink: 'Kopiuj link AR',
      linkCopyFailed: 'Nie udało się skopiować. Zaznacz link poniżej.',
      arLink: 'Link AR',
      arInstructions: 'Instrukcje AR',
      play: 'Odtwórz',
      pause: 'Wstrzymaj',
      playAsset: 'Odtwórz: {name}',
      pauseAsset: 'Wstrzymaj: {name}',
      galleryAsset: 'Element galerii {position} z {total}',
      assetWithMediaType: '{name}, {mediaType}',
      slideAnnouncement: '{position}: {name}',
      noMediaAssets: 'Brak multimediów do podglądu',
      viewInAr: 'Zobacz w AR',
      arIntro: '{emphasis} w rzeczywistości rozszerzonej',
      arIntroEmphasis: 'Zobacz u siebie w domu',
      poweredByCloudinary: 'Technologia Cloudinary'
    },
    fr: {
      nextAsset: 'Élément suivant',
      previousAsset: 'Élément précédent',
      thumbnailsForward: 'Faire défiler les miniatures vers l’avant',
      thumbnailsBack: 'Faire défiler les miniatures vers l’arrière',
      thumbnails: 'Miniatures',
      showAsset: 'Afficher {name}',
      showAssetAt: 'Afficher l’élément {position} sur {total}',
      close: 'Fermer',
      zoomIn: 'Zoom avant',
      zoomOut: 'Zoom arrière',
      gallery: 'Galerie d’images',
      model3d: 'Modèle 3D',
      spinView: 'Vue à 360 degrés',
      rotateSpin: 'Faire pivoter la vue à 360°',
      rotateLeft: 'Pivoter à gauche',
      rotateRight: 'Pivoter à droite',
      video: 'vidéo',
      mediaError: 'Échec du chargement du média',
      loading: 'Chargement',
      linkCopied: 'Lien copié',
      zoomLevel: 'Niveau de zoom {level} sur {total}',
      zoomReset: 'Zoom réinitialisé',
      zoomPanHint: 'Zoom activé. Utilisez les touches fléchées pour vous déplacer, Échap pour dézoomer.',
      zoomLevelPanHint: 'Niveau de zoom {step} sur {steps}. Utilisez les touches fléchées pour vous déplacer.',
      arQrModal: 'Voir en réalité augmentée',
      closeQrModal: 'Fermer la fenêtre du QR code',
      carousel: 'carrousel',
      slide: 'diapositive',
      slidePosition: '{position} sur {total}',
      zoom: 'Zoom',
      zoomAsset: 'Zoom : {name}',
      indicators: 'Éléments de la galerie',
      goToAsset: 'Aller à l’élément {index} sur {total}',
      rotateModel: 'Faire pivoter le modèle 3D',
      rotateUp: 'Pivoter vers le haut',
      rotateDown: 'Pivoter vers le bas',
      pauseRotation: 'Mettre la rotation en pause',
      startRotation: 'Démarrer la rotation',
      model3dKeyboardHint: 'Utilisez les touches fléchées pour faire pivoter, plus et moins pour zoomer',
      model3dKeyboardHintButtons: 'Utilisez les boutons de rotation ou les touches fléchées pour faire pivoter, plus et moins pour zoomer',
      arQrCode: 'QR code pour ouvrir ce modèle en réalité augmentée',
      arScanQrCode: 'Scannez ce QR code :',
      copyArLink: 'Copier le lien de réalité augmentée',
      linkCopyFailed: 'Copie impossible. Sélectionnez le lien ci-dessous.',
      arLink: 'Lien de réalité augmentée',
      arInstructions: 'Instructions de réalité augmentée',
      play: 'Lecture',
      pause: 'Pause',
      playAsset: 'Lecture : {name}',
      pauseAsset: 'Pause : {name}',
      galleryAsset: 'Élément de la galerie {position} sur {total}',
      assetWithMediaType: '{name}, {mediaType}',
      slideAnnouncement: '{position} : {name}',
      noMediaAssets: 'Aucun média disponible pour l’aperçu',
      viewInAr: 'Voir en réalité augmentée',
      arIntro: '{emphasis} en réalité augmentée',
      arIntroEmphasis: 'Découvrez-le chez vous',
      poweredByCloudinary: 'Propulsé par Cloudinary'
    }
  };
  // The hints on the spin viewer and the zoom viewer are options, not part of accessibilityProps.texts,
  // so they are translated here and passed in spinProps and zoomProps.
  const tips = {
    en: { spin: 'Drag to rotate', spinTouch: 'Swipe to rotate', zoom: 'Click to zoom', zoomTouch: 'Tap to zoom' },
    fr: { spin: 'Faites glisser pour faire pivoter', spinTouch: 'Balayez pour faire pivoter', zoom: 'Cliquez pour zoomer', zoomTouch: 'Touchez pour zoomer' },
    pl: { spin: 'Przeciągnij, aby obrócić', spinTouch: 'Przesuń palcem, aby obrócić', zoom: 'Kliknij, aby powiększyć', zoomTouch: 'Dotknij, aby powiększyć' }
  };
  // Single source of truth for everything the controls can change.
  const state = {
    mode: 'classic', columns: 2, firstItemSpan: false, carouselStyle: 'thumbnails', carouselLocation: 'left', aspectRatio: '1:1',
    transition: 'slide', loop: false, navigation: 'mouseover',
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
      displayProps: { mode: s.mode, spacing: 12, columns: s.columns, firstItemSpan: s.firstItemSpan ? 'all' : 'none' },
      carouselStyle: s.carouselStyle,
      carouselLocation: s.carouselLocation,
      aspectRatio: s.aspectRatio,
      transition: s.transition,
      carouselLoop: s.loop ? 'jump' : false,
      navigation: s.navigation,
      radius: s.radius,
      borderWidth: s.radius ? 2 : 0,
      borderColor: s.radius ? '#9aa5b5' : 'transparent',
      themeProps: { active: s.active },
      zoomProps: {
        type: s.zoomType, trigger: s.zoomTrigger,
        steps: s.zoomType === 'popup' ? 3 : 0, stepLimit: true, level: 1.5,
        tipText: tips[s.lang].zoom, tipTouchText: tips[s.lang].zoomTouch
      },
      videoProps: { playerType: s.player, controls: 'all', autoplay: false, sound: false, bigPlayButton: true, preferAudioDescription: s.audioDesc },
      spinProps: { showRotateButtons: s.rotate, animate: 'none', tipText: tips[s.lang].spin, tipTouchText: tips[s.lang].spinTouch },
      ar3dProps: { showAR: true, autoRotate: s.autoRotate, showRotateButtons: s.rotate, showZoomButtons: true },
      accessibilityProps: { language: s.lang, texts: texts[s.lang] || {} },
      viewportBreakpoints: [{ breakpoint: 520, carouselStyle: 'indicators', carouselLocation: 'bottom', navigation: 'always' }]
    };
  }
  let gallery;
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
  const EVENTS = ['thumbclick', 'thumbnext', 'thumbprev', 'viewernext', 'viewerprev', 'indicatorclick', 'zoomin', 'zoomout',
    'videostart', 'videopause', 'videoprogress', 'spinclick', '3dmodelloaded', 'onQrReady'];
  function create() {
    gallery = cloudinary.galleryWidget({
      container: '#pgwb-gallery',
      cloudName: 'demo',
      mediaAssets,
      ...options()
    });
    gallery.render();
    EVENTS.forEach((evt) => gallery.on(evt, (d) => write(evt, d)));
    window.pgwbGallery = gallery; // handy for poking around in the console
  }
  create();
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
  bind('pgwb-columns', 'columns', (el) => Number(el.value));
  bind('pgwb-firstspan', 'firstItemSpan', (el) => el.checked);
  bind('pgwb-loop', 'loop', (el) => el.checked);
  bind('pgwb-transition', 'transition');
  bind('pgwb-nav', 'navigation');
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
})();
