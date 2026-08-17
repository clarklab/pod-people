const people = [
  { name: 'clark', couple: 1, source: 'source/photo-clark.jpeg', hedcut: null, pixel: 'reference/pixel-clark.webp', pixar: 'reference/pixar-clark.png', memoji: 'reference/memoji-clark.png' },
  { name: 'angie', couple: 1, source: null, hedcut: null, pixel: null },
  { name: 'brandon', couple: 2, source: 'source/photo-brandon.png', hedcut: 'reference/hecut-brandon.png', pixel: 'reference/pixel-brandon.png', pixar: 'reference/pixar-brandon.png', memoji: 'reference/memoji-brandon.png' },
  { name: 'melissa', couple: 2, source: 'source/photo-melissa.jpeg', hedcut: 'reference/hedcut-melissa.png', pixel: 'reference/pixel-melissa.png', pixar: 'reference/pixar-melissa.png', memoji: 'reference/memoji-melissa.png' },
  { name: 'pierre', couple: 3, source: null, hedcut: null, pixel: null },
  { name: 'anne', couple: 3, source: null, hedcut: null, pixel: null },
  { name: 'matt', couple: 4, source: null, hedcut: null, pixel: 'reference/pixel-matt.webp' },
  { name: 'sophia', couple: 4, source: 'source/photo-sophia.jpeg', hedcut: 'reference/headcut-sophia.png', pixel: 'reference/pixel-steph.png', pixar: 'reference/pixar-sophia.png', memoji: 'reference/memoji-sophia.png' },
  { name: 'claire', couple: 5, source: 'source/photo-claire.jpg', hedcut: 'reference/headcut-claire.png', pixel: 'reference/pixel-claire.png', pixar: 'reference/pixar-claire.png', memoji: 'reference/memoji-claire.png' },
  { name: 'mike', couple: 5, source: null, hedcut: null, pixel: null },
  { name: 'kiira', couple: 6, source: null, hedcut: null, pixel: null },
  { name: 'david', couple: 6, source: null, hedcut: null, pixel: null },
  { name: 'vic', couple: 7, source: null, hedcut: null, pixel: null },
  { name: 'nathalie', couple: 7, source: null, hedcut: null, pixel: null },
  { name: 'tom', couple: 8, source: 'source/photo-tom.png', hedcut: 'reference/hedcut-tom.png', pixel: 'reference/pixel-tom.png', pixar: 'reference/pixar-tom.png', memoji: 'reference/memoji-tom.png' },
  { name: 'steph', couple: 8, source: 'source/photo-steph.png', hedcut: 'reference/headcut-steph.png', pixel: 'reference/pixel-sophia.png', pixar: 'reference/pixar-steph.png', memoji: 'reference/memoji-steph.png' },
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
  pixar: {
    label: 'Pixar watercolor', number: '04', title: 'A little sunlit.',
    description: 'Warm, watercolor-like 3D characters with sunlit Mediterranean color, softly sculpted forms, and an expressive human finish.',
    placeholder: 'Photo needed',
  },
  memoji: {
    label: 'Memoji mood', number: '05', title: 'Big feelings, tiny heads.',
    description: 'Friendly 3D profile avatars with clear likeness, playful proportions, bright expressions, and a clean sky-blue studio field.',
    placeholder: 'Photo needed',
  }
};

const recipes = [
  { title: 'Crop & identity', text: 'Square canvas, shoulders included, eyes near the upper third. Preserve likeness, hair shape, glasses, and expression—do not beautify or change age.' },
  { title: 'Editorial ink', text: 'Single-subject newspaper hedcut illustration. Fine black ink crosshatching, hand-engraved linework, warm ivory paper, centered head and shoulders. No text, no border.' },
  { title: 'Pixel portrait', text: 'Strict black-and-white pixel-art bust on transparent background. High contrast, 1-bit palette, crisp 90° pixel edges, a continuous white outline around the entire figure.' },
  { title: 'Pixar watercolor', text: 'A sunlit, stylized 3D watercolor character portrait; soft gouache brush texture, rounded forms, gentle expression, Mediterranean color and light, no photorealism, square composition.' },
  { title: 'Memoji mood', text: 'A friendly expressive 3D profile avatar with smooth rounded features, large expressive eyes, a clear happy emotion, a clean sky-blue background, and a square head-and-shoulders composition.' },
];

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
const styleSheet = document.querySelector('#styleSheet');
let toastTimer;

function assetKey(person, style) { return `${person.name}:${style}`; }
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
  const src = person[styleKey];
  if (!src) {
    return `<div class="avatar-card placeholder-card" aria-label="${person.name}: ${style.placeholder}">
      <span class="placeholder-ellipsis" aria-hidden="true">…</span>
    </div>`;
  }
  const id = assetKey(person, styleKey);
  return `<button class="avatar-card ${selected.has(id) ? 'selected' : ''}" type="button" data-name="${person.name}" data-style="${styleKey}" data-source="${src}" aria-pressed="${selected.has(id)}" aria-label="Select ${person.name}, ${style.label}">
    <img class="avatar-image" src="${src}" alt="" loading="lazy" data-source-photo="${styleKey === 'source'}" />
    <span class="card-topline"><span class="couple-index">${person.couple}</span><span class="select-indicator"></span></span>
    <span class="card-name">${person.name}</span>
  </button>`;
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
  const pairs = [];
  for (let i = 0; i < people.length; i += 2) pairs.push(people.slice(i, i + 2));
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.flat();
}

function shuffleCouples() {
  shuffledPeople = shufflePairOrder();
  document.startViewTransition ? document.startViewTransition(renderGrid) : renderGrid();
  showToast('Couples shuffled, pairs intact.');
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function openPreview(button) {
  const image = document.createElement('img');
  image.src = button.dataset.source;
  image.alt = `${button.dataset.name} — ${styles[button.dataset.style].label}`;
  document.querySelector('#lightboxStage').replaceChildren(image);
  document.querySelector('#lightboxName').textContent = button.dataset.name;
  document.querySelector('#lightboxStyle').textContent = styles[button.dataset.style].label;
  lightbox.showModal();
}

grid.addEventListener('click', event => {
  const card = event.target.closest('[data-source]');
  if (!card) return;
  const key = `${card.dataset.name}:${card.dataset.style}`;
  if (event.shiftKey || event.metaKey || event.ctrlKey || card.classList.contains('selected')) {
    selected.has(key) ? selected.delete(key) : selected.add(key);
    renderGrid(); renderSelection();
  } else {
    selected.add(key);
    renderGrid(); renderSelection();
    openPreview(card);
  }
});

tabs?.addEventListener('click', event => { const tab = event.target.closest('[data-style]'); if (tab) changeStyle(tab.dataset.style); });
document.querySelector('#shuffleButton').addEventListener('click', shuffleCouples);
document.querySelector('#shuffleMobileButton')?.addEventListener('click', shuffleCouples);
document.querySelector('#styleSheetButton').addEventListener('click', () => styleSheet.showModal());
document.querySelector('#closeStyleSheetButton').addEventListener('click', () => styleSheet.close());
document.querySelector('#closeLightboxButton').addEventListener('click', () => lightbox.close());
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
    return { name, style, src: person?.[style] };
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
document.querySelector('#downloadAllButton').addEventListener('click', () => {
  availableKeys().forEach(key => selected.add(key));
  renderGrid(); renderSelection(); downloadSelection();
});
document.querySelector('#recipeGrid').innerHTML = recipes.map(recipe => `<article class="recipe-card"><h3>${recipe.title}</h3><p>${recipe.text}</p></article>`).join('');

// Tap a preview to select it, giving mobile users a quick browse → collect flow.
document.querySelector('#lightboxStage').addEventListener('click', () => {
  const name = document.querySelector('#lightboxName').textContent;
  const style = Object.entries(styles).find(([, value]) => value.label === document.querySelector('#lightboxStyle').textContent)?.[0];
  if (!name || !style) return;
  selected.add(`${name}:${style}`); renderGrid(); renderSelection(); lightbox.close(); showToast('Added to your selection.');
});

renderGrid(); renderSelection();
