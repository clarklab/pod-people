const people = [
  { name: 'clark', couple: 1, source: 'source/photo-clark.jpeg', hedcut: 'reference/hedcut-clark.png', pixel: 'reference/pixel-clark.webp', memoji: 'reference/memoji-clark.png', picasso: 'reference/picasso-clark.png', kiddo: 'reference/kiddo-clark.png', miitomo: 'reference/miitomo-clark.png' },
  { name: 'angie', couple: 1, source: 'source/photo-angie.png', hedcut: 'reference/hedcut-angie.png', pixel: 'reference/pixel-angie.png', memoji: 'reference/memoji-angie.png', picasso: 'reference/picasso-angie.png', kiddo: 'reference/kiddo-angie.png', miitomo: 'reference/miitomo-angie.png' },
  { name: 'brandon', couple: 2, source: 'source/photo-brandon.png', hedcut: 'reference/hecut-brandon.png', pixel: 'reference/pixel-brandon.png', memoji: 'reference/memoji-brandon.png', picasso: 'reference/picasso-brandon.png', kiddo: 'reference/kiddo-brandon.png', miitomo: 'reference/miitomo-brandon.png' },
  { name: 'melissa', couple: 2, source: 'source/photo-melissa.jpeg', hedcut: 'reference/hedcut-melissa.png', pixel: 'reference/pixel-melissa.png', memoji: 'reference/memoji-melissa.png', picasso: 'reference/picasso-melissa.png', kiddo: 'reference/kiddo-melissa.png', miitomo: 'reference/miitomo-melissa.png' },
  { name: 'pierre', couple: 3, source: 'source/photo-pierre.jpg', hedcut: 'reference/hedcut-pierre.png', pixel: 'reference/pixel-pierre.png', memoji: 'reference/memoji-pierre.png', picasso: 'reference/picasso-pierre.png', kiddo: 'reference/kiddo-pierre.png', miitomo: 'reference/miitomo-pierre.png' },
  { name: 'anne', couple: 3, source: 'source/photo-anne.png', hedcut: 'reference/hedcut-anne.png', pixel: 'reference/pixel-anne.png', memoji: 'reference/memoji-anne.png', picasso: 'reference/picasso-anne.png', kiddo: 'reference/kiddo-anne.png', miitomo: 'reference/miitomo-anne.png' },
  { name: 'matt', couple: 4, source: 'source/photo-matt.png', hedcut: 'reference/hedcut-matt.png', pixel: 'reference/pixel-matt.webp', memoji: 'reference/memoji-matt.png', picasso: 'reference/picasso-matt.png', kiddo: 'reference/kiddo-matt.png', miitomo: 'reference/miitomo-matt.png' },
  { name: 'sophia', couple: 4, source: 'source/photo-sophia.jpeg', hedcut: 'reference/headcut-sophia.png', pixel: 'reference/pixel-steph.png', memoji: 'reference/memoji-sophia.png', picasso: 'reference/picasso-sophia.png', kiddo: 'reference/kiddo-sophia.png', miitomo: 'reference/miitomo-sophia.png' },
  { name: 'claire', couple: 5, source: 'source/photo-claire.jpg', hedcut: 'reference/headcut-claire.png', pixel: 'reference/pixel-claire.png', memoji: 'reference/memoji-claire.png', picasso: 'reference/picasso-claire.png', kiddo: 'reference/kiddo-claire.png', miitomo: 'reference/miitomo-claire.png' },
  { name: 'mike', couple: 5, source: 'source/photo-mike.png', hedcut: 'reference/hedcut-mike.png', pixel: 'reference/pixel-mike.png', memoji: 'reference/memoji-mike.png', picasso: 'reference/picasso-mike.png', kiddo: 'reference/kiddo-mike.png', miitomo: 'reference/miitomo-mike.png' },
  { name: 'kiira', couple: 6, source: 'source/photo-kiira.png', hedcut: 'reference/hedcut-kiira.png', pixel: 'reference/pixel-kiira.png', memoji: 'reference/memoji-kiira.png', picasso: 'reference/picasso-kiira.png', kiddo: 'reference/kiddo-kiira.png', miitomo: 'reference/miitomo-kiira.png' },
  { name: 'david', couple: 6, source: 'source/photo-david.png', hedcut: 'reference/hedcut-david.png', pixel: 'reference/pixel-david.png', memoji: 'reference/memoji-david.png', picasso: 'reference/picasso-david.png', kiddo: 'reference/kiddo-david.png', miitomo: 'reference/miitomo-david.png' },
  { name: 'vic', couple: 7, source: 'source/photo-vic.png', hedcut: 'reference/hedcut-vic.png', pixel: 'reference/pixel-vic.png', memoji: 'reference/memoji-vic.png', picasso: 'reference/picasso-vic.png', kiddo: 'reference/kiddo-vic.png', miitomo: 'reference/miitomo-vic.png' },
  { name: 'nathalie', couple: 7, source: 'source/photo-nathalie.png', hedcut: 'reference/hedcut-nathalie.png', pixel: 'reference/pixel-nathalie.png', memoji: 'reference/memoji-nathalie.png', picasso: 'reference/picasso-nathalie.png', kiddo: 'reference/kiddo-nathalie.png', miitomo: 'reference/miitomo-nathalie.png' },
  { name: 'tom', couple: 8, source: 'source/photo-tom.png', hedcut: 'reference/hedcut-tom.png', pixel: 'reference/pixel-tom.png', memoji: 'reference/memoji-tom.png', picasso: 'reference/picasso-tom.png', kiddo: 'reference/kiddo-tom.png', miitomo: 'reference/miitomo-tom.png' },
  { name: 'steph', couple: 8, source: 'source/photo-steph.png', hedcut: 'reference/headcut-steph.png', pixel: 'reference/pixel-sophia.png', memoji: 'reference/memoji-steph.png', picasso: 'reference/picasso-steph.png', kiddo: 'reference/kiddo-steph.png', miitomo: 'reference/miitomo-steph.png' },
  { name: 'aly', couple: null, source: 'source/photo-aly.png', hedcut: 'reference/hedcut-aly.png', pixel: 'reference/pixel-aly.png', memoji: 'reference/memoji-aly.png', picasso: 'reference/picasso-aly.png', kiddo: 'reference/kiddo-aly.png', miitomo: 'reference/miitomo-aly.png' },
];

const styles = {
  all: {
    label: 'Whole library', number: 'ALL', title: 'Every version, at a glance.',
    description: 'A full matrix of the archive: original source portraits at the top, then each matching avatar treatment below.',
  },
  source: {
    label: 'Source portraits', number: '01', title: 'The real thing.',
    description: 'Source photos are face-centered into a square crop when the gallery loads. Add the remaining photos to complete this source set.',
    placeholder: 'Photo needed',
  },
  hedcut: {
    label: 'Editorial ink', number: '02', title: 'In the papers.',
    description: 'Fine cross-hatching, visible paper grain, and a quiet cream field. The existing examples define the house illustration treatment.',
    placeholder: 'Ready to render',
  },
  pixel: {
    label: 'Pixel portrait', number: '03', title: 'In perfect squares.',
    description: 'Strict monochrome pixel portraits with one unbroken white silhouette stroke. Built to read crisply at both favicon and poster scale.',
    placeholder: 'Ready to render',
  },
  memoji: {
    label: 'Memoji mood', number: '04', title: 'Big feelings, tiny heads.',
    description: 'Friendly 3D profile avatars with clear likeness, playful proportions, bright expressions, and a clean sky-blue studio field.',
    placeholder: 'Photo needed',
  },
  picasso: {
    label: 'Podcasso', number: '05', title: 'In bold planes.',
    description: 'Expressive cubist portraits with fractured facial planes, hand-drawn outlines, and rich painted color.',
    placeholder: 'Photo needed',
  },
  kiddo: {
    label: 'Kiddo', number: '06', title: 'Drawn by hand.',
    description: 'Naïve, childlike ink portraits with off-kilter proportions, playful line weight, tiny restrained color accents, and a soft paper field.',
    placeholder: 'Ready to render',
  },
  miitomo: {
    label: 'Miitomo', number: '07', title: 'Small smiles.',
    description: 'Simple 3D game avatars with bright expressions, round forms, and clear, friendly likenesses.',
    placeholder: 'Ready to render',
  }
};

const ASSET_VERSION = '20260821-11';

// Add a key here when a new render is archived. Include v1 and every later path,
// for example: 'clark:kiddo': ['reference/versions/kiddo/clark/v1.png', 'reference/versions/kiddo/clark/v2.png'].
// v1 is inferred for every existing rendered avatar and lives in reference/versions/.
const VERSION_PATHS = {};

let activeStyle = 'all';
let shuffledPeople = shufflePairOrder();
const selected = new Set();
const grid = document.querySelector('#avatarGrid');
const tabs = document.querySelector('#styleTabs');
const tray = document.querySelector('#selectionTray');
const selectionCount = document.querySelector('#selectionCount');
const selectionLabel = document.querySelector('#selectionLabel');
const toast = document.querySelector('#toast');
const lightbox = document.querySelector('#lightbox');
const versionPicker = document.querySelector('#versionPicker');
let toastTimer;
let previewKey = null;
let previewTouchStart = null;

function assetKey(person, style) { return `${person.name}:${style}`; }
function imageUrl(path) { return `${path}?v=${ASSET_VERSION}`; }
function versionPaths(person, style) {
  const originalPath = person[style];
  if (!originalPath) return [];
  if (style === 'source') return [originalPath];
  const configuredPaths = VERSION_PATHS[assetKey(person, style)];
  if (configuredPaths) return configuredPaths;
  const extension = originalPath.slice(originalPath.lastIndexOf('.'));
  return [`reference/versions/${style}/${person.name}/v1${extension}`];
}
function latestVersion(person, style) { return versionPaths(person, style).length; }
function versionedAssetPath(person, style, version = latestVersion(person, style)) {
  return versionPaths(person, style)[version - 1] || null;
}
function currentAssetPath(person, style) { return versionedAssetPath(person, style); }
const concreteStyles = () => Object.keys(styles).filter(style => style !== 'all');
function availableKeys(style = activeStyle) {
  const styleList = style === 'all' ? concreteStyles() : [style];
  return styleList.flatMap(currentStyle => shuffledPeople
    .filter(person => person[currentStyle])
    .map(person => assetKey(person, currentStyle)));
}

function renderTabs() {
  if (!tabs) return;
  tabs.innerHTML = Object.entries(styles).map(([key, style]) => `
    <button class="style-tab ${key === activeStyle ? 'active' : ''}" type="button" role="tab" aria-selected="${key === activeStyle}" data-style="${key}">${style.label}</button>
  `).join('');
}

function avatarCard(person, styleKey) {
  const style = styles[styleKey];
  const src = currentAssetPath(person, styleKey);
  if (!src) {
    return `<div class="avatar-card placeholder-card" aria-label="${person.name}: ${style.placeholder}">
      <span class="placeholder-ellipsis" aria-hidden="true">…</span>
    </div>`;
  }
  const id = assetKey(person, styleKey);
  return `<div class="avatar-card ${selected.has(id) ? 'selected' : ''}" data-name="${person.name}" data-style="${styleKey}" data-source="${src}">
    <button class="preview-button" type="button" data-preview aria-label="View ${person.name}, ${style.label}">
      <img class="avatar-image" src="${imageUrl(src)}" alt="" loading="lazy" data-source-photo="${styleKey === 'source'}" />
      <span class="card-name">${person.name}</span>
    </button>
    ${person.couple ? `<span class="couple-index" aria-hidden="true">${person.couple}</span>` : ''}
    <button class="select-indicator" type="button" data-select aria-pressed="${selected.has(id)}" aria-label="${selected.has(id) ? 'Remove' : 'Select'} ${person.name}, ${style.label} for download"></button>
  </div>`;
}

function renderGrid() {
  grid.classList.toggle('matrix-mode', activeStyle === 'all');
  grid.innerHTML = activeStyle === 'all'
    ? `<div class="matrix-shell"><div class="matrix-name-header"><div class="matrix-name-scroll"><div class="matrix-name-grid"><div class="matrix-type-heading">Type</div>${shuffledPeople.map(person => `<div class="matrix-name">${person.name}</div>`).join('')}</div></div></div><div class="matrix-scroll"><div class="matrix-stage">${concreteStyles().map(styleKey => `<section class="matrix-row"><div class="matrix-label"><span>${styles[styleKey].number}</span><strong>${styles[styleKey].label}</strong></div><div class="matrix-row-grid">${shuffledPeople.map(person => avatarCard(person, styleKey)).join('')}</div></section>`).join('')}</div></div></div>`
    : shuffledPeople.map(person => avatarCard(person, activeStyle)).join('');
  grid.querySelectorAll('[data-source-photo="true"]').forEach(image => {
    if (image.complete) normalizeFaceCrop(image);
    else image.addEventListener('load', () => normalizeFaceCrop(image), { once: true });
  });
  synchronizeMatrixHeader();
}

function synchronizeMatrixHeader() {
  const scroller = grid.querySelector('.matrix-scroll');
  const header = grid.querySelector('.matrix-name-scroll');
  if (!scroller || !header) return;
  scroller.addEventListener('scroll', () => { header.scrollLeft = scroller.scrollLeft; }, { passive: true });
}

async function normalizeFaceCrop(image) {
  // The browser FaceDetector API is used here as a zero-install face-detection pass.
  // It keeps the source photo crop static after it determines a useful object-position.
  if (!('FaceDetector' in window)) return;
  try {
    const detector = new FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
    const faces = await detector.detect(image);
    if (!faces.length) return;
    const face = faces[0].boundingBox;
    const x = Math.min(74, Math.max(26, ((face.x + face.width / 2) / image.naturalWidth) * 100));
    const y = Math.min(52, Math.max(22, ((face.y + face.height * .43) / image.naturalHeight) * 100));
    image.style.objectPosition = `${x}% ${y}%`;
  } catch (_) {
    // A centered crop remains the graceful fallback for browsers without detection support.
  }
}

function renderSelection() {
  const count = selected.size;
  tray.classList.toggle('show', count > 0);
  selectionCount.textContent = count;
  selectionLabel.textContent = `${count === 1 ? 'image' : 'images'} selected`;
  document.querySelector('#downloadButtonText').textContent = count === 1 ? 'Download image' : 'Download .zip';
  const keys = availableKeys();
  const selectAllButton = document.querySelector('#selectAllButton');
  if (selectAllButton) selectAllButton.textContent = count === keys.length && count ? 'Clear selection' : 'Select all available';
}

function changeStyle(style) {
  activeStyle = style;
  document.startViewTransition ? document.startViewTransition(() => { renderTabs(); renderGrid(); }) : (renderTabs(), renderGrid());
  renderSelection();
}

function shufflePairOrder() {
  const groupsByCouple = new Map();
  const groups = [];
  people.forEach(person => {
    if (!person.couple) {
      groups.push([person]);
      return;
    }
    if (!groupsByCouple.has(person.couple)) {
      const group = [];
      groupsByCouple.set(person.couple, group);
      groups.push(group);
    }
    groupsByCouple.get(person.couple).push(person);
  });
  for (let i = groups.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [groups[i], groups[j]] = [groups[j], groups[i]];
  }
  return groups.flat();
}

function shuffleCouples() {
  shuffledPeople = shufflePairOrder();
  document.startViewTransition ? document.startViewTransition(renderGrid) : renderGrid();
  showToast('People shuffled, couples intact.');
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function setPreview(key, direction = 0, requestedVersion = null) {
  const [name, style] = key.split(':');
  const person = people.find(item => item.name === name);
  if (!person?.[style]) return;
  const totalVersions = latestVersion(person, style);
  const version = style === 'source' ? 1 : Math.min(totalVersions, Math.max(1, requestedVersion || totalVersions));
  const src = versionedAssetPath(person, style, version);
  if (!src) return;
  const image = document.createElement('img');
  image.className = `lightbox-image ${direction ? (direction > 0 ? 'from-right' : 'from-left') : ''}`;
  image.src = imageUrl(src);
  image.alt = `${name} — ${styles[style].label}`;
  document.querySelector('#lightboxStage').querySelector('.lightbox-image')?.remove();
  document.querySelector('#lightboxStage').prepend(image);
  document.querySelector('#lightboxName').textContent = name;
  document.querySelector('#lightboxStyle').textContent = styles[style].label;
  versionPicker.hidden = style === 'source';
  versionPicker.innerHTML = style === 'source' ? '' : `<span>Version</span>${Array.from({ length: totalVersions }, (_, index) => {
    const itemVersion = index + 1;
    return `<button type="button" data-preview-version="${itemVersion}" aria-pressed="${itemVersion === version}">v${itemVersion}</button>`;
  }).join('')}`;
  previewKey = key;
  document.querySelector('#previousPreviewButton').disabled = availableKeys().length < 2;
  document.querySelector('#nextPreviewButton').disabled = availableKeys().length < 2;
}

function openPreview(card) {
  setPreview(`${card.dataset.name}:${card.dataset.style}`);
  if (!lightbox.open) lightbox.showModal();
}

function movePreview(direction) {
  const keys = availableKeys();
  if (keys.length < 2) return;
  const currentIndex = Math.max(0, keys.indexOf(previewKey));
  setPreview(keys[(currentIndex + direction + keys.length) % keys.length], direction);
}

function closePreview() {
  if (!lightbox.open || lightbox.dataset.closing) return;
  lightbox.dataset.closing = 'true';
  const finishClose = event => {
    if (event.target !== lightbox || event.animationName !== 'lightbox-out') return;
    lightbox.removeEventListener('animationend', finishClose);
    delete lightbox.dataset.closing;
    lightbox.close();
  };
  lightbox.addEventListener('animationend', finishClose);
}

grid.addEventListener('click', event => {
  const card = event.target.closest('.avatar-card[data-source]');
  if (!card) return;
  if (event.target.closest('[data-select]')) {
    const key = `${card.dataset.name}:${card.dataset.style}`;
    selected.has(key) ? selected.delete(key) : selected.add(key);
    renderGrid(); renderSelection();
    return;
  }
  if (!event.target.closest('[data-preview]')) return;
  openPreview(card);
});

document.querySelector('#previousPreviewButton').addEventListener('click', () => movePreview(-1));
document.querySelector('#nextPreviewButton').addEventListener('click', () => movePreview(1));
versionPicker.addEventListener('click', event => {
  const button = event.target.closest('[data-preview-version]');
  if (!button || !previewKey) return;
  setPreview(previewKey, 0, Number(button.dataset.previewVersion));
});
document.addEventListener('keydown', event => {
  if (!lightbox.open) return;
  if (event.key === 'ArrowLeft') { event.preventDefault(); movePreview(-1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); movePreview(1); }
});
document.querySelector('#lightboxStage').addEventListener('pointerdown', event => {
  previewTouchStart = { x: event.clientX, y: event.clientY };
});
document.querySelector('#lightboxStage').addEventListener('pointerup', event => {
  if (!previewTouchStart) return;
  const deltaX = event.clientX - previewTouchStart.x;
  const deltaY = event.clientY - previewTouchStart.y;
  previewTouchStart = null;
  if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) return;
  movePreview(deltaX < 0 ? 1 : -1);
});
document.querySelector('#lightboxStage').addEventListener('pointercancel', () => { previewTouchStart = null; });

tabs?.addEventListener('click', event => { const tab = event.target.closest('[data-style]'); if (tab) changeStyle(tab.dataset.style); });
document.querySelector('#shuffleButton').addEventListener('click', shuffleCouples);
document.querySelector('#shuffleMobileButton')?.addEventListener('click', shuffleCouples);
document.querySelector('#closeLightboxButton').addEventListener('click', closePreview);
lightbox.addEventListener('cancel', event => { event.preventDefault(); closePreview(); });
lightbox.addEventListener('click', event => { if (event.target === lightbox) closePreview(); });
document.querySelector('#clearSelectionButton').addEventListener('click', () => { selected.clear(); renderGrid(); renderSelection(); });
document.querySelector('#selectAllButton')?.addEventListener('click', () => {
  const assets = availableKeys();
  const allSelected = assets.length && assets.every(key => selected.has(key));
  assets.forEach(key => allSelected ? selected.delete(key) : selected.add(key));
  renderGrid(); renderSelection();
});

function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
  }
  return (crc ^ -1) >>> 0;
}

function zipStore(files) {
  const encoder = new TextEncoder();
  const parts = [], entries = [];
  let offset = 0;
  const push = data => { parts.push(data); offset += data.length; };
  for (const file of files) {
    const name = encoder.encode(file.name), data = file.data, crc = crc32(data), localOffset = offset;
    const header = new Uint8Array(30 + name.length); const view = new DataView(header.buffer);
    view.setUint32(0, 0x04034b50, true); view.setUint16(4, 20, true); view.setUint16(8, 0, true); view.setUint16(10, 0, true);
    view.setUint32(14, crc, true); view.setUint32(18, data.length, true); view.setUint32(22, data.length, true); view.setUint16(26, name.length, true);
    header.set(name, 30); push(header); push(data); entries.push({ name, crc, size: data.length, offset: localOffset });
  }
  const centralStart = offset;
  for (const entry of entries) {
    const header = new Uint8Array(46 + entry.name.length); const view = new DataView(header.buffer);
    view.setUint32(0, 0x02014b50, true); view.setUint16(4, 20, true); view.setUint16(6, 20, true); view.setUint16(10, 0, true);
    view.setUint32(16, entry.crc, true); view.setUint32(20, entry.size, true); view.setUint32(24, entry.size, true); view.setUint16(28, entry.name.length, true); view.setUint32(42, entry.offset, true);
    header.set(entry.name, 46); push(header);
  }
  const footer = new Uint8Array(22); const footerView = new DataView(footer.buffer);
  footerView.setUint32(0, 0x06054b50, true); footerView.setUint16(8, entries.length, true); footerView.setUint16(10, entries.length, true); footerView.setUint32(12, offset - centralStart, true); footerView.setUint32(16, centralStart, true);
  push(footer); return new Blob(parts, { type: 'application/zip' });
}

async function downloadSelection() {
  const assets = [...selected].map(key => {
    const [name, style] = key.split(':');
    const person = people.find(item => item.name === name);
    return { name, style, src: person ? currentAssetPath(person, style) : null };
  }).filter(asset => asset.src);
  if (!assets.length) return showToast('Choose at least one ready image first.');
  try {
    const files = await Promise.all(assets.map(async asset => {
      const response = await fetch(asset.src); const data = new Uint8Array(await response.arrayBuffer());
      const ext = asset.src.split('.').pop();
      return { name: `pod-people_${asset.style}_${asset.name}.${ext}`, data };
    }));
    const blob = files.length === 1 ? new Blob([files[0].data]) : zipStore(files);
    const name = files.length === 1 ? files[0].name : `pod-people_${activeStyle}_${files.length}-images.zip`;
    const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    link.click(); URL.revokeObjectURL(link.href);
    showToast(`${files.length} ${files.length === 1 ? 'image' : 'images'} ready to use.`);
  } catch (_) { showToast('Download could not start—try serving the folder locally.'); }
}

document.querySelector('#downloadSelectedButton').addEventListener('click', downloadSelection);
renderGrid(); renderSelection();
