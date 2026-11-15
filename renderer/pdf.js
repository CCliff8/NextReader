/* PDF viewer: renders pages with pdf.js, lazily, with selectable text. Loaded after app.js. */
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('../node_modules/pdfjs-dist/build/pdf.worker.min.js', location.href).href;

const pdfScroll = () => $('#pdf-scroll');
let pdfObserver;

async function showPdf(t) {
  $$('#pdf-scroll > .pdf-doc').forEach(el => { el.hidden = true; });
  if (!t.pdfEl) {
    t.pdfEl = document.createElement('div'); t.pdfEl.className = 'pdf-doc';
    pdfScroll().appendChild(t.pdfEl);
    t.pdfEl.innerHTML = '<p class="pdf-msg">Loading…</p>';
    try {
      const bytes = await window.api.readBinary(t.path);
      t.pdfDoc = await pdfjsLib.getDocument({ data: bytes }).promise;
      const first = await t.pdfDoc.getPage(1);
      const w = first.getViewport({ scale: 1 }).width;
      t.scale = Math.min(1.6, Math.max(.5, (pdfScroll().clientWidth - 64) / w));
      await buildPdfPages(t);
    } catch (err) {
      t.pdfEl.innerHTML = '<p class="pdf-msg">Could not open this PDF.</p>';
    }
  }
  t.pdfEl.hidden = false;
  pdfScroll().classList.toggle('invert', !!settings.pdfInvert);
  $('#pdf-invert').classList.toggle('on', !!settings.pdfInvert);
  updatePdfBar(t);
}

async function buildPdfPages(t) {
  t.pdfEl.innerHTML = '';
  const first = await t.pdfDoc.getPage(1);
  const vp = first.getViewport({ scale: t.scale });
  pdfObserver && pdfObserver.disconnect();
  pdfObserver = new IntersectionObserver((entries) => entries.forEach(en => {
    if (en.isIntersecting) renderPdfPage(t, en.target);
  }), { root: pdfScroll(), rootMargin: '800px 0px' });
  for (let n = 1; n <= t.pdfDoc.numPages; n++) {
    const el = document.createElement('div');
    el.className = 'pdf-page'; el.dataset.n = n;
    el.style.width = vp.width + 'px'; el.style.height = vp.height + 'px';
    t.pdfEl.appendChild(el); pdfObserver.observe(el);
  }
  updatePdfBar(t);
}

async function renderPdfPage(t, el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const page = await t.pdfDoc.getPage(+el.dataset.n);
  const vp = page.getViewport({ scale: t.scale });
  const dpr = window.devicePixelRatio || 1;
  el.style.width = vp.width + 'px'; el.style.height = vp.height + 'px';
  el.style.setProperty('--scale-factor', t.scale);
  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(vp.width * dpr); canvas.height = Math.floor(vp.height * dpr);
  el.appendChild(canvas);
  await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp, transform: [dpr, 0, 0, dpr, 0, 0] }).promise;
  const text = document.createElement('div'); text.className = 'textLayer'; el.appendChild(text);
  pdfjsLib.renderTextLayer({ textContentSource: await page.getTextContent(), container: text, viewport: vp, textDivs: [] });
}

async function setPdfScale(t, scale) {
  if (!t.pdfDoc) return;
  const sc = pdfScroll(), ratio = sc.scrollTop / Math.max(1, sc.scrollHeight);
  t.scale = Math.min(4, Math.max(.3, scale));
  await buildPdfPages(t);
  sc.scrollTop = ratio * sc.scrollHeight;
}
const pdfZoom = (dir) => active && active.kind === 'pdf' && setPdfScale(active, active.scale * (dir > 0 ? 1.15 : 1 / 1.15));

async function pdfFit() {
  const t = active; if (!t || !t.pdfDoc) return;
  const w = (await t.pdfDoc.getPage(1)).getViewport({ scale: 1 }).width;
  setPdfScale(t, (pdfScroll().clientWidth - 64) / w);
}

function updatePdfBar(t) {
  if (!t || !t.pdfDoc) { $('#pdf-page').textContent = '–'; return; }
  $('#pdf-zoom').textContent = Math.round(t.scale * 100) + '%';
  const sc = pdfScroll(), mid = sc.getBoundingClientRect().top + sc.clientHeight / 3;
  let cur = 1;
  for (const el of t.pdfEl.children) { if (el.getBoundingClientRect().top <= mid) cur = +el.dataset.n; else break; }
  $('#pdf-page').textContent = `${cur} / ${t.pdfDoc.numPages}`;
}

function destroyPdf(t) {
  if (t.pdfDoc) t.pdfDoc.destroy();
  if (t.pdfEl) t.pdfEl.remove();
}

let pdfRaf;
pdfScroll().addEventListener('scroll', () => { cancelAnimationFrame(pdfRaf); pdfRaf = requestAnimationFrame(() => updatePdfBar(active)); });
$('#pdf-in').onclick = () => pdfZoom(1);
$('#pdf-out').onclick = () => pdfZoom(-1);
$('#pdf-fit').onclick = pdfFit;
$('#pdf-invert').onclick = () => setSetting('pdfInvert', !settings.pdfInvert);
