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
    // English is spelled out in full too: update() keeps any label you leave out, so an empty set wouldn't undo a translation
    en: {
      nextAsset: 'Next asset',
      previousAsset: 'Previous asset',
      thumbnailsForward: 'Scroll thumbnails forward',
      thumbnailsBack: 'Scroll thumbnails back',
      thumbnails: 'Thumbnails',
      showAsset: 'Show {name}',
      showAssetAt: 'Show asset {position} of {total}',
      close: 'Close',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      gallery: 'Image gallery',
      model3d: '3D model',
      spinView: '360 degree view',
      rotateSpin: 'Rotate 360 view',
      rotateLeft: 'Rotate left',
      rotateRight: 'Rotate right',
      video: 'video',
      mediaError: 'Failed to load media',
      loading: 'Loading',
      linkCopied: 'Link copied',
      zoomLevel: 'Zoom level {level} of {total}',
      zoomReset: 'Zoom reset',
      zoomPanHint: 'Zoomed in. Use the arrow keys to pan, Escape to zoom out.',
      zoomLevelPanHint: 'Zoom level {step} of {steps}. Use the arrow keys to pan.',
      arQrModal: 'View in AR',
      closeQrModal: 'Close QR modal',
      carousel: 'carousel',
      slide: 'slide',
      slidePosition: '{position} of {total}',
      zoom: 'Zoom',
      zoomAsset: 'Zoom: {name}',
      indicators: 'Gallery assets',
      goToAsset: 'Go to asset {index} of {total}',
      rotateModel: 'Rotate 3D model',
      rotateUp: 'Rotate up',
      rotateDown: 'Rotate down',
      pauseRotation: 'Pause rotation',
      startRotation: 'Start rotation',
      model3dKeyboardHint: 'Use the arrow keys to rotate, plus and minus to zoom',
      model3dKeyboardHintButtons: 'Use the rotate buttons or the arrow keys to rotate, plus and minus to zoom',
      arQrCode: 'QR code to open this model in AR',
      arScanQrCode: 'Scan this QR code:',
      copyArLink: 'Copy AR link',
      linkCopyFailed: "Couldn't copy. Select the link below.",
      arLink: 'AR link',
      arInstructions: 'AR instructions',
      play: 'Play',
      pause: 'Pause',
      playAsset: 'Play: {name}',
      pauseAsset: 'Pause: {name}',
      galleryAsset: 'Gallery asset {position} of {total}',
      assetWithMediaType: '{name}, {mediaType}',
      slideAnnouncement: '{position}: {name}',
      noMediaAssets: 'No media assets available for preview',
      viewInAr: 'View in AR',
      arIntro: '{emphasis} in augmented reality',
      arIntroEmphasis: 'View in your own space',
      poweredByCloudinary: 'Powered by Cloudinary'
    },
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
  // Single source of truth for everything the controls can change.
  const state = {
    mode: 'classic', carouselStyle: 'thumbnails', carouselLocation: 'left', aspectRatio: '1:1',
    transition: 'slide', navigation: 'mouseover',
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
  function create(startIndex) {
    gallery = cloudinary.galleryWidget({
      container: '#pgwb-gallery',
      cloudName: 'demo',
      mediaAssets,
      startIndex,
      ...options()
    });
    gallery.render();
    EVENTS.forEach((evt) => gallery.on(evt, (d) => write(evt, d)));
    window.pgwbGallery = gallery; // handy for poking around in the console
  }
  create(0);
  // Controls: each one changes state, then calls update() with the affected options.
  function bind(id, key, parse) {
    $(id).addEventListener('change', (e) => {
      const el = e.target;
      state[key] = parse ? parse(el) : el.value;
      if (state.mode === 'expanded' && (state.carouselLocation === 'top' || state.carouselLocation === 'bottom')) {
        state.carouselLocation = 'left'; $('pgwb-location').value = 'left';
      }
      if (key === 'transition') {
        // update() doesn't re-lay out the slides when the transition changes, so recreate the gallery instead
        const index = gallery.getActiveIndex();
        gallery.destroy();
        $('pgwb-gallery').innerHTML = '';
        create(index);
        write(`transition = ${state[key]}: recreated the gallery`);
        return;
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
