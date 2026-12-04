/* AzPrep cinematic intro: a leather hardcover opens, pages turn, a fountain pen writes the welcome in EN/RU/AZ,
   pages turn back, the book closes and dissolves into light, revealing the site. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, PlaneGeometry, BufferGeometry, BufferAttribute,
  MeshStandardMaterial, MeshPhysicalMaterial, CanvasTexture, SRGBColorSpace, RepeatWrapping,
  SpotLight, DirectionalLight, HemisphereLight, PointLight, PCFShadowMap, ACESFilmicToneMapping, PMREMGenerator,
  Vector3, Quaternion, Euler, Color, Fog, LatheGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, Vector2,
  Points, ShaderMaterial, AdditiveBlending, InstancedMesh, Object3D, DoubleSide, BackSide, FrontSide, Matrix4
} from '../three/Three.js';
import { RoomEnvironment } from './RoomEnvironment.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const io3 = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const io2 = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
const out3 = p => 1 - Math.pow(1 - p, 3);
const lerp = (a, b, p) => a + (b - a) * p;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.random() * a.length | 0];
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };

const HAND = '"Marck Script","Caveat","Segoe Print","Bradley Hand",cursive';
const NOTE = '"Caveat","Segoe Print","Bradley Hand",cursive';
const SERIF = '"Playfair Display","Cormorant Garamond",Georgia,"Times New Roman",serif';
const SANS = '"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif';

export async function run(host, opt = {}) {
  const lang = opt.lang || 'az';
  try { const smp = 'AZ PREP приветствует вас salamlayır ə Ü 0123'; await Promise.race([Promise.all(['400 64px "Marck Script"', '700 64px "Playfair Display"', 'italic 500 32px "Playfair Display"', '700 32px Caveat', '600 20px "Plus Jakarta Sans"'].map(f => document.fonts.load(f, smp))), new Promise(r => setTimeout(r, 2500))]) } catch (e) { }
  const W = 1, H = 1.4, BT = .02, OH = .034;
  const mobile = Math.min(innerWidth, innerHeight) < 620 || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const low = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
  const Q = {
    dpr: Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2) * (low ? .75 : 1), shadow: (mobile || low) ? 1024 : 2048,
    K: mobile ? 6 : 10, sx: mobile ? 18 : 28, sy: mobile ? 4 : 6, parts: low ? 3500 : mobile ? 7000 : 16000,
    frags: low ? 90 : mobile ? 150 : 320, page: mobile ? 1024 : 1536, leaf: mobile ? 384 : 512, ghosts: low ? 0 : 3
  };
  const K = Q.K, LT = .0013, TB = .06, h0 = BT + TB + K * LT, TL = h0 - BT;

  /* ---------- renderer / scene ---------- */
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Q.dpr); renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const cvs = renderer.domElement; cvs.className = 'i3-canvas'; host.appendChild(cvs);
  const ANI = renderer.capabilities.getMaxAnisotropy();
  const scene = new Scene();
  const BG = new Color('#0b0806'); scene.background = BG; scene.fog = new Fog(BG, 4.2, 10);
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environment = env; scene.environmentIntensity = .32;
  const camera = new PerspectiveCamera(32, innerWidth / innerHeight, .05, 40);

  const tex = (c, o = {}) => { const t = new CanvasTexture(c); if (o.srgb !== false) t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(8, ANI);
    if (o.rep) { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(o.rep[0], o.rep[1]) } return t };

  /* ---------- procedural textures ---------- */
  const noiseLayer = (ctx, w, h, cells, alpha, light) => { // smooth value noise by scaling a tiny random canvas
    const s = cnv(cells, cells), x = s.getContext('2d'), id = x.createImageData(cells, cells);
    for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255 }
    x.putImageData(id, 0, 0); ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = light || 'overlay'; ctx.imageSmoothingEnabled = true; ctx.drawImage(s, 0, 0, w, h); ctx.restore() };
  const normalFrom = (hc, k) => { const w = hc.width, h = hc.height, s = hc.getContext('2d').getImageData(0, 0, w, h).data, o = cnv(w, h), ox = o.getContext('2d'), id = ox.createImageData(w, h), d = id.data;
    const at = (x, y) => s[(((y + h) % h) * w + ((x + w) % w)) * 4];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const nx = -(at(x + 1, y) - at(x - 1, y)) / 255 * k, ny = (at(x, y + 1) - at(x, y - 1)) / 255 * k, l = Math.hypot(nx, ny, 1), i = (y * w + x) * 4;
      d[i] = (nx / l * .5 + .5) * 255; d[i + 1] = (ny / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255 }
    ox.putImageData(id, 0, 0); return o };
  // leather: colour, height (pebble grain), roughness
  const LS = mobile ? 256 : 512;
  const leatherSet = (base, LW = LS, LH = LS) => {
    const c = cnv(LW, LH), x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, LW, LH);
    noiseLayer(x, LW, LH, 5, .16); noiseLayer(x, LW, LH, 22, .08); noiseLayer(x, LW, LH, Math.round(LW / 3), .1);
    const hc = cnv(LW, LH), hx = hc.getContext('2d'); hx.fillStyle = '#808080'; hx.fillRect(0, 0, LW, LH);
    noiseLayer(hx, LW, LH, 16, .3, 'source-over');
    for (let i = 0; i < LW * LH / 22; i++) { const px = Math.random() * LW, py = Math.random() * LH, r = rnd(1.2, 3.2) * LS / 512; const g = hx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); hx.fillStyle = g; hx.fillRect(px - r, py - r, r * 2, r * 2) }
    for (let i = 0; i < 40 * LW * LH / (LS * LS); i++) { hx.strokeStyle = 'rgba(0,0,0,.14)'; hx.lineWidth = rnd(.5, 1.2); hx.beginPath(); let px = Math.random() * LW, py = Math.random() * LH; hx.moveTo(px, py);
      for (let j = 0; j < 6; j++) { px += rnd(-14, 14); py += rnd(-14, 14); hx.lineTo(px, py) } hx.stroke() } // creases
    const rc = cnv(LW, LH), rx = rc.getContext('2d'); rx.fillStyle = 'rgb(0,150,0)'; rx.fillRect(0, 0, LW, LH); noiseLayer(rx, LW, LH, 20, .3, 'source-over');
    rx.globalCompositeOperation = 'multiply'; rx.fillStyle = 'rgb(255,255,0)'; rx.fillRect(0, 0, LW, LH); // R ignored, G roughness, B metal 0
    return { c, n: normalFrom(hc, mobile ? 2.2 : 3), r: rc, hc } };
  const LEA = leatherSet('#0f2649');
  const leatherMat = (rep = [2, 2]) => new MeshPhysicalMaterial({ map: tex(LEA.c, { rep }), normalMap: tex(LEA.n, { srgb: false, rep }), normalScale: new Vector2(.6, .6),
    roughnessMap: tex(LEA.r, { srgb: false, rep }), roughness: 1, metalness: 0, sheen: .25, sheenColor: new Color('#3b5d96'), sheenRoughness: .6, clearcoat: .15, clearcoatRoughness: .55 });

  // cover artwork (front board top face)
  const CW = mobile ? 768 : 1024, CH = Math.round(CW * (H + 2 * OH) / (W + OH));
  const cover = (() => {
    const c = cnv(CW, CH), x = c.getContext('2d'), hc = cnv(CW, CH), hx = hc.getContext('2d'), mc = cnv(CW, CH), mx = mc.getContext('2d');
    const CL = leatherSet('#0f2649', CW, CH); x.drawImage(CL.c, 0, 0); hx.drawImage(CL.hc, 0, 0);
    const vg = x.createRadialGradient(CW * .35, CH * .3, 0, CW * .5, CH * .5, CH * .8); vg.addColorStop(0, 'rgba(255,255,255,.06)'); vg.addColorStop(1, 'rgba(0,0,0,.28)'); x.fillStyle = vg; x.fillRect(0, 0, CW, CH);
    // spine-side hinge groove
    x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(CW * .055, 0, CW * .008, CH); hx.fillStyle = 'rgba(0,0,0,.6)'; hx.fillRect(CW * .055, 0, CW * .008, CH);
    mx.drawImage(CL.r, 0, 0);
    const gold = (ctx) => { const g = ctx.createLinearGradient(0, CH * .25, CW, CH * .75); g.addColorStop(0, '#8a6a2a'); g.addColorStop(.35, '#e8cc84'); g.addColorStop(.5, '#b8913f'); g.addColorStop(.7, '#f3dc9a'); g.addColorStop(1, '#9c7a33'); return g };
    const paint = (fn) => { // draw same shape: gold into colour, raise in height, metal/smooth in ORM
      x.save(); x.fillStyle = x.strokeStyle = gold(x); fn(x); x.restore();
      hx.save(); hx.filter = `blur(${CW / 700}px)`; hx.fillStyle = hx.strokeStyle = '#fff'; fn(hx); hx.restore();
      mx.save(); mx.fillStyle = mx.strokeStyle = 'rgb(0,70,255)'; fn(mx); mx.restore() };
    const fx = CW * .085, fy = CH * .06;
    paint(c2 => { c2.lineWidth = CW * .004; c2.strokeRect(fx, fy, CW - fx * 1.7, CH - fy * 2); c2.lineWidth = CW * .0015; c2.strokeRect(fx + CW * .018, fy + CW * .018, CW - fx * 1.7 - CW * .036, CH - fy * 2 - CW * .036) });
    // corner ornaments
    paint(c2 => { const r = CW * .028; for (const [px, py] of [[fx + CW * .018, fy + CW * .018], [CW - fx * .7 - CW * .018, fy + CW * .018], [fx + CW * .018, CH - fy - CW * .018], [CW - fx * .7 - CW * .018, CH - fy - CW * .018]]) {
      c2.save(); c2.translate(px, py); c2.rotate(Math.PI / 4); c2.fillRect(-r / 2, -r / 2, r, r); c2.restore() } });
    const cxm = CW * .53;
    paint(c2 => { c2.textAlign = 'center'; c2.textBaseline = 'alphabetic'; c2.font = `700 ${CW * .15}px ${SERIF}`; if ('letterSpacing' in c2) c2.letterSpacing = `${CW * .012}px`; c2.fillText('AZ PREP', cxm, CH * .47) });
    paint(c2 => { c2.fillRect(cxm - CW * .16, CH * .505, CW * .32, CW * .003); c2.save(); c2.translate(cxm, CH * .507); c2.rotate(Math.PI / 4); c2.fillRect(-CW * .009, -CW * .009, CW * .018, CW * .018); c2.restore() });
    paint(c2 => { c2.textAlign = 'center'; c2.font = `600 ${CW * .028}px ${SANS}`; if ('letterSpacing' in c2) c2.letterSpacing = `${CW * .012}px`; c2.fillText('ACADEMIC STUDY COMPANION', cxm, CH * .565) });
    // crest: circle with the three national bands (in colour, inlaid) + gold ring
    const cr = CW * .085, cy = CH * .27;
    x.save(); x.beginPath(); x.arc(cxm, cy, cr, 0, 7); x.clip(); x.fillStyle = '#0a8fb5'; x.fillRect(cxm - cr, cy - cr, cr * 2, cr * .67); x.fillStyle = '#c62a36'; x.fillRect(cxm - cr, cy - cr * .33, cr * 2, cr * .67); x.fillStyle = '#3f7f2a'; x.fillRect(cxm - cr, cy + cr * .34, cr * 2, cr * .7);
    x.fillStyle = '#f4ead2'; x.beginPath(); x.arc(cxm - cr * .06, cy, cr * .22, 0, 7); x.fill(); x.fillStyle = '#c62a36'; x.beginPath(); x.arc(cxm + cr * .02, cy, cr * .18, 0, 7); x.fill();
    x.fillStyle = '#f4ead2'; x.save(); x.translate(cxm + cr * .22, cy); for (let k = 0; k < 2; k++) { x.rotate(Math.PI / 4); x.fillRect(-cr * .07, -cr * .07, cr * .14, cr * .14) } x.restore(); x.restore();
    hx.save(); hx.fillStyle = 'rgba(255,255,255,.45)'; hx.beginPath(); hx.arc(cxm, cy, cr, 0, 7); hx.fill(); hx.restore();
    mx.save(); mx.fillStyle = 'rgb(0,60,0)'; mx.beginPath(); mx.arc(cxm, cy, cr, 0, 7); mx.fill(); mx.restore();
    paint(c2 => { c2.lineWidth = CW * .007; c2.beginPath(); c2.arc(cxm, cy, cr + CW * .006, 0, 7); c2.stroke(); c2.lineWidth = CW * .0015; c2.beginPath(); c2.arc(cxm, cy, cr + CW * .02, 0, 7); c2.stroke() });
    paint(c2 => { c2.textAlign = 'center'; c2.font = `500 ${CW * .022}px ${SANS}`; if ('letterSpacing' in c2) c2.letterSpacing = `${CW * .01}px`; c2.fillText('EST. 2026  ·  BAKU', cxm, CH * .9) });
    // wear: slightly lighter rubbed edges
    const ed = x.createLinearGradient(0, 0, CW, 0); ed.addColorStop(0, 'rgba(0,0,0,0)'); ed.addColorStop(.97, 'rgba(0,0,0,0)'); ed.addColorStop(1, 'rgba(160,180,220,.18)'); x.fillStyle = ed; x.fillRect(0, 0, CW, CH);
    return { map: tex(c), n: tex(normalFrom(hc, mobile ? 3 : 4.5), { srgb: false }), orm: tex(mc, { srgb: false }) } })();
  const coverMat = new MeshPhysicalMaterial({ map: cover.map, normalMap: cover.n, normalScale: new Vector2(.9, .9), roughnessMap: cover.orm, metalnessMap: cover.orm, roughness: 1, metalness: 1,
    sheen: .25, sheenColor: new Color('#3b5d96'), sheenRoughness: .6, clearcoat: .12, clearcoatRoughness: .5 });

  // page edges: individual paper layers
  const edgeTex = (() => { const c = cnv(8, 512), x = c.getContext('2d'); for (let i = 0; i < 512; i++) { const v = 236 - Math.random() * 38 - (i % 3 === 0 ? 14 : 0); x.fillStyle = `rgb(${v},${v - 6},${v - 22})`; x.fillRect(0, i, 8, 1) } return c })();
  const edgeMat = new MeshStandardMaterial({ map: tex(edgeTex), roughness: .95, color: '#f2ead8' });
  const paperGrain = (() => { const s = 256, hc = cnv(s, s), hx = hc.getContext('2d'); hx.fillStyle = '#808080'; hx.fillRect(0, 0, s, s); noiseLayer(hx, s, s, 128, .5, 'source-over'); noiseLayer(hx, s, s, 32, .25, 'source-over');
    for (let i = 0; i < 300; i++) { hx.strokeStyle = `rgba(${Math.random() < .5 ? 255 : 0},${0},0,.08)`; hx.lineWidth = .6; hx.beginPath(); const px = Math.random() * s, py = Math.random() * s, a = Math.random() * 7; hx.moveTo(px, py); hx.lineTo(px + Math.cos(a) * 9, py + Math.sin(a) * 9); hx.stroke() }
    return tex(normalFrom(hc, 1.4), { srgb: false, rep: [3, 4] }) })();

  /* ---------- page content ---------- */
  const paperBase = (x, w, h, side, ruled = true) => {
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#fbf6ea'); g.addColorStop(1, '#f1e8d3'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    noiseLayer(x, w, h, 64, .05); noiseLayer(x, w, h, 12, .05);
    if (ruled) { const lh = h * .0345; x.fillStyle = 'rgba(90,140,200,.30)'; for (let y = h * .145; y < h * .955; y += lh) x.fillRect(w * .04, y, w * .92, Math.max(1, w / 700));
      x.fillStyle = 'rgba(215,70,80,.45)'; const mxp = side === 'l' ? w * .86 : w * .14; x.fillRect(mxp, 0, Math.max(1, w / 520), h) }
    const sp = side === 'l' ? x.createLinearGradient(w, 0, w * .82, 0) : x.createLinearGradient(0, 0, w * .18, 0);
    sp.addColorStop(0, 'rgba(70,50,20,.22)'); sp.addColorStop(.25, 'rgba(70,50,20,.07)'); sp.addColorStop(1, 'rgba(70,50,20,0)'); x.fillStyle = sp; x.fillRect(0, 0, w, h) };
  const NOTES = [
    ['Calculus', ['f′(x) = lim Δy/Δx', '(x²)′ = 2x', '∫ x dx = x²/2 + C'], 0, 'star'], ['Химия', ['H₂O, NaCl, CO₂', 'pH < 7 → кислота', 'n = m / M'], 1, 'cube'],
    ['Physics', ['F = m · a', 'E = mc²', 'v = s / t'], 1, 'arrow'], ['Tarix', ['1918 — Xalq Cümhuriyyəti', '28 May — Müstəqillik', 'M. Ə. Rəsulzadə'], 0, 'check'],
    ['Biology', ['cell → tissue → organ', 'DNA → RNA → protein', 'mitosis vs meiosis'], 2, 'heart'], ['Ədəbiyyat', ['Nizami — «Xəmsə»', 'Füzuli — «Leyli və Məcnun»'], -1, 'star'],
    ['Coğrafiya', ['Xəzər dənizi', 'Şahdağ — 4243 m', 'Kür və Araz'], 1, 'arrow'], ['English', ['Present Perfect', 'I have studied', 'She has finished'], 0, 'check'],
    ['Информатика', ['for i in range(10):', '    print(i)', 'O(n log n)'], -1, 'cube'], ['IELTS', ['Writing Task 2', 'skim → scan', 'Band 7.5'], 2, 'heart'],
    ['Economics', ['GDP = C + I + G + NX', 'Supply ↑ → Price ↓'], 0, 'cube'], ['Физика', ['I = U / R', 'P = U · I'], 0, 'star'],
    ['Hüquq', ['Konstitusiya — 1995', 'Maddə 1'], -1, 'arrow'], ['Medicine', ['Heart — 4 chambers', 'Systemic + pulmonary'], 1, 'heart'],
    ['Мат. анализ', ['lim (1 + 1/n)ⁿ = e', 'sin²x + cos²x = 1'], 0, 'star'], ['Plan', ['20 kart təkrar', '1 sınaq testi', '25 dəq fokus'], 2, 'check'],
    ['Kimya', ['Na — 11, Cl — 17', 'Mendeleyev cədvəli'], -1, 'check'], ['Statistics', ['μ = Σx / n', 'σ² = Σ(x − μ)² / n'], 1, 'arrow'],
    ['Philosophy', ['cogito, ergo sum', 'a priori / a posteriori'], 0, 'star'], ['Tibb', ['Ürək — 4 kamera', 'Qan dövranı: 2 dairə'], 1, 'heart']];
  const doodle = (x, kind, cx, cy, s) => { x.save(); x.translate(cx, cy); x.lineWidth = s * .05; x.lineJoin = x.lineCap = 'round';
    if (kind === 'star') { x.strokeStyle = 'rgba(90,90,90,.7)'; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .2 : s * .48, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r) } x.closePath(); x.stroke() }
    else if (kind === 'heart') { x.strokeStyle = 'rgba(190,50,50,.75)'; x.beginPath(); x.moveTo(0, s * .38); x.bezierCurveTo(-s * .6, 0, -s * .4, -s * .45, 0, -s * .15); x.bezierCurveTo(s * .4, -s * .45, s * .6, 0, 0, s * .38); x.stroke() }
    else if (kind === 'arrow') { x.strokeStyle = 'rgba(30,60,140,.75)'; x.beginPath(); x.moveTo(-s * .45, s * .3); x.quadraticCurveTo(-s * .1, -s * .35, s * .45, -s * .2); x.moveTo(s * .25, -s * .38); x.lineTo(s * .45, -s * .2); x.lineTo(s * .28, -s * .02); x.stroke() }
    else if (kind === 'check') { x.strokeStyle = 'rgba(40,110,40,.8)'; x.beginPath(); x.arc(0, 0, s * .4, 0, 7); x.moveTo(-s * .18, 0); x.lineTo(-s * .03, s * .15); x.lineTo(s * .22, -s * .16); x.stroke() }
    else { x.strokeStyle = 'rgba(70,70,70,.7)'; x.beginPath(); x.moveTo(-s * .35, -s * .15); x.lineTo(0, -s * .35); x.lineTo(s * .35, -s * .15); x.lineTo(s * .35, s * .25); x.lineTo(0, s * .45); x.lineTo(-s * .35, s * .25); x.closePath(); x.moveTo(-s * .35, -s * .15); x.lineTo(0, s * .05); x.lineTo(s * .35, -s * .15); x.moveTo(0, s * .05); x.lineTo(0, s * .45); x.stroke() }
    x.restore() };
  const notePage = (n, side, num, w) => { const h = Math.round(w * 1.4), c = cnv(w, h), x = c.getContext('2d'); paperBase(x, w, h, side);
    const lh = h * .0345, L0 = side === 'l' ? w * .08 : w * .18;
    x.save(); x.translate(L0, h * .135); x.rotate(-.02); x.fillStyle = '#a82130'; x.font = `700 ${lh * 1.35}px ${NOTE}`; x.fillText(n[0], 0, 0); const tw = x.measureText(n[0]).width; x.fillRect(0, lh * .22, tw * 1.05, Math.max(1.5, w / 400)); x.restore();
    if (n[2] >= 0) { x.fillStyle = 'rgba(255,226,60,.42)'; x.save(); x.translate(L0 - w * .01, h * .145 + lh * (n[2] + 1.25)); x.rotate(-.01); x.fillRect(0, 0, w * rnd(.36, .6), lh * .7); x.restore() }
    x.fillStyle = '#1b3a8c'; x.font = `700 ${lh * .95}px ${NOTE}`;
    n[1].forEach((t, j) => { x.save(); x.translate(L0, h * .145 + lh * (j + 2) - lh * .15); x.rotate(rnd(-.012, .008)); x.globalAlpha = .9; x.fillText(t, 0, 0); x.restore() });
    doodle(x, n[3], side === 'l' ? w * .22 : w * .8, h * .8, w * .16);
    x.fillStyle = '#9a8c70'; x.font = `600 ${w * .03}px ${SANS}`; x.textAlign = side === 'l' ? 'left' : 'right'; x.fillText(String(num), side === 'l' ? w * .06 : w * .94, h * .965);
    return c };
  const logoPage = (w) => { const h = Math.round(w * 1.4), c = cnv(w, h), x = c.getContext('2d'); paperBase(x, w, h, 'l', false); x.textAlign = 'center';
    const cx = w * .46; const g = x.createLinearGradient(cx - w * .1, 0, cx + w * .1, 0); g.addColorStop(0, '#8a6a2a'); g.addColorStop(.5, '#d9b866'); g.addColorStop(1, '#8a6a2a');
    x.strokeStyle = g; x.lineWidth = w * .003; x.strokeRect(w * .1, h * .1, w * .72, h * .8);
    x.fillStyle = '#0d2448'; x.font = `700 ${w * .11}px ${SERIF}`; if ('letterSpacing' in x) x.letterSpacing = `${w * .008}px`; x.fillText('AZ PREP', cx, h * .44);
    x.fillStyle = g; x.fillRect(cx - w * .13, h * .47, w * .26, w * .004);
    if ('letterSpacing' in x) x.letterSpacing = `${w * .006}px`; x.fillStyle = '#5a6b85'; x.font = `600 ${w * .026}px ${SANS}`;
    x.fillText('OXU · УЧЁБА · STUDY', cx, h * .52); x.font = `italic 500 ${w * .036}px ${SERIF}`; if ('letterSpacing' in x) x.letterSpacing = '0px'; x.fillStyle = '#7a6a50'; x.fillText('Volume I', cx, h * .79);
    return c };
  const platePage = (w) => { const h = Math.round(w * 1.4), c = cnv(w, h), x = c.getContext('2d'); paperBase(x, w, h, 'l', false);
    // marbled endpaper look on the inside of the cover is hidden by the first page; this is the first free page
    x.textAlign = 'center'; x.fillStyle = '#0d2448'; x.font = `italic 600 ${w * .05}px ${SERIF}`;
    x.fillText({ az: 'Bu kitabın sahibi', ru: 'Эта книга принадлежит', en: 'This book belongs to' }[lang] || 'Bu kitabın sahibi', w * .46, h * .42);
    x.fillStyle = 'rgba(13,36,72,.35)'; x.fillRect(w * .2, h * .5, w * .52, Math.max(1, w / 500)); return c };
  const writePage = (w) => { const h = Math.round(w * 1.4), c = cnv(w, h), x = c.getContext('2d'); paperBase(x, w, h, 'r');
    const d = new Date(); x.fillStyle = '#7d6e52'; x.font = `700 ${h * .03}px ${NOTE}`; x.textAlign = 'right';
    x.fillText(String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear(), w * .93, h * .105); return c };

  /* ---------- book ---------- */
  const book = new Group(); scene.add(book);
  const sh = m => { m.castShadow = m.receiveShadow = true; return m };
  const lea = leatherMat([1.2, 1.6]);
  const paperMat = (c, flip) => { const t = tex(c); if (flip) { t.wrapS = t.wrapT = RepeatWrapping; if (flip.u) { t.repeat.x = -1; t.offset.x = 1 } if (flip.v) { t.repeat.y = -1; t.offset.y = 1 } }
    return new MeshStandardMaterial({ map: t, roughness: .92, metalness: 0, normalMap: paperGrain, normalScale: new Vector2(.18, .18), envMapIntensity: .6 }) };
  const plainPaper = new MeshStandardMaterial({ color: '#f3ecdb', roughness: .95 });
  // back board + right page block + writing page
  const back = sh(new Mesh(new BoxGeometry(W + OH, BT, H + 2 * OH), lea)); back.position.set((W + OH) / 2, BT / 2, 0); book.add(back);
  const rblock = sh(new Mesh(new BoxGeometry(W - .006, TB, H), [edgeMat, plainPaper, plainPaper, plainPaper, edgeMat, edgeMat])); rblock.position.set(W / 2 - .003 + .006, BT + TB / 2, 0); book.add(rblock);
  const PRES = Q.page, PW = PRES, PHc = Math.round(PRES * 1.4);
  const wpC = writePage(PW);
  const wpage = sh(new Mesh(new PlaneGeometry(W - .006, H).rotateX(-Math.PI / 2), paperMat(wpC))); wpage.position.set(W / 2 + .003, BT + TB + .0004, 0); book.add(wpage);
  // hinge pivot for cover chunk and leaves
  const pivot = new Group(); pivot.position.set(0, h0, 0); book.add(pivot);
  const coverG = new Group(); pivot.add(coverG);
  const lblock = sh(new Mesh(new BoxGeometry(W - .006, TL, H), [edgeMat, plainPaper, plainPaper, plainPaper, edgeMat, edgeMat])); lblock.position.set(W / 2 + .003, TL / 2, 0); coverG.add(lblock);
  const lpage = sh(new Mesh(new PlaneGeometry(W - .006, H).rotateX(Math.PI / 2), paperMat(platePage(Q.leaf * 2), { u: 1, v: 1 }))); lpage.position.set(W / 2 + .003, -.0004, 0); coverG.add(lpage);
  const board = sh(new Mesh(new BoxGeometry(W + OH, BT, H + 2 * OH), [lea, lea, coverMat, lea, lea, lea])); board.position.set((W + OH) / 2, TL + BT / 2, 0); coverG.add(board);
  // spine: flexible leather ribbon between the two boards
  const SN = 20, spineGeo = new BufferGeometry(), sp = new Float32Array(SN * 2 * 3), su = new Float32Array(SN * 2 * 2), sidx = [];
  for (let i = 0; i < SN; i++) { su.set([i / (SN - 1) * 2, 0, i / (SN - 1) * 2, 1.6], i * 4); if (i < SN - 1) { const a = i * 2; sidx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } }
  spineGeo.setAttribute('position', new BufferAttribute(sp, 3)); spineGeo.setAttribute('uv', new BufferAttribute(su, 2)); spineGeo.setIndex(sidx);
  const spineMat = leatherMat([1, 1]); spineMat.side = DoubleSide;
  const spine = sh(new Mesh(spineGeo, spineMat)); book.add(spine);
  const HZ = H / 2 + OH;
  function updSpine(th) {
    const ax = -.001, ay = BT / 2, r = TL + BT / 2, bx = -r * Math.sin(th), by = h0 + r * Math.cos(th);
    const mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy), bulge = len * .42 + .004;
    const cx = mx + (-dy / (len || 1)) * bulge, cy = my + (dx / (len || 1)) * bulge;
    for (let i = 0; i < SN; i++) { const t = i / (SN - 1), k = 1 - t, X = k * k * ax + 2 * k * t * cx + t * t * bx, Y = k * k * ay + 2 * k * t * cy + t * t * by;
      sp.set([X, Y, -HZ, X, Y, HZ], i * 6) }
    spineGeo.attributes.position.needsUpdate = true; spineGeo.computeVertexNormals(); spineGeo.computeBoundingSphere() }

  // leaves: bendable sheets that turn around the spine
  const leaves = [];
  for (let i = 0; i < K; i++) {
    const nx = Q.sx, ny = Q.sy, g = new BufferGeometry(), pos = new Float32Array((nx + 1) * (ny + 1) * 3), uv = new Float32Array((nx + 1) * (ny + 1) * 2), idx = [];
    for (let j = 0; j <= ny; j++) for (let k = 0; k <= nx; k++) { const p = j * (nx + 1) + k; uv[p * 2] = k / nx; uv[p * 2 + 1] = 1 - j / ny }
    for (let j = 0; j < ny; j++) for (let k = 0; k < nx; k++) { const a = j * (nx + 1) + k, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d) }
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setIndex(idx);
    const fr = notePage(NOTES[(i * 2) % NOTES.length], 'r', 2 * i + 3, Q.leaf), bkC = i === K - 1 ? logoPage(Q.leaf * 2) : notePage(NOTES[(i * 2 + 1) % NOTES.length], 'l', 2 * i + 4, Q.leaf);
    const mf = paperMat(fr); mf.side = FrontSide; const mb = paperMat(bkC, { u: 1 }); mb.side = BackSide;
    const a = sh(new Mesh(g, mf)), b = sh(new Mesh(g, mb)); pivot.add(a, b);
    const L = { g, pos, nx, ny, d: (i + .5) * LT, p: 0, dirty: true, a, b }; leaves.push(L); poseLeaf(L, 0, 0, 0, 1) }
  function poseLeaf(L, As, Ae, curl, dir) {
    const { nx, ny, pos, d } = L, ds = (W - .006) / nx;
    for (let j = 0; j <= ny; j++) { const zn = j / ny, z = (zn - .5) * H; let x = d * Math.sin(As), y = -d * Math.cos(As);
      for (let k = 0; k <= nx; k++) { const u = k / nx, p = (j * (nx + 1) + k) * 3; pos[p] = x; pos[p + 1] = y; pos[p + 2] = z;
        const a = As + (Ae - As) * Math.pow(u, 1.6) + dir * curl * u * u * zn; x += ds * Math.cos(a); y += ds * Math.sin(a) } }
    L.g.attributes.position.needsUpdate = true; L.g.computeVertexNormals(); L.g.computeBoundingSphere() }
  function leafAt(L, q, dir) { // q: 0..1 progress of this turn
    const e = io3(q), pos = dir > 0 ? e : 1 - e, lead = .2 * Math.sin(2 * Math.PI * q), pe = clamp(pos + dir * lead);
    poseLeaf(L, Math.PI * pos, Math.PI * pe, .55 * Math.sin(Math.PI * q), dir) }

  /* ---------- writing ink ---------- */
  const inkLines = ['AZ PREP welcomes you', 'AZ PREP приветствует вас', 'AZ PREP sizi salamlayır!'];
  const LX0 = .16, LW = .78, lineTop = i => .27 + i * .145;
  const inks = inkLines.map((text, i) => {
    const lw = Math.round(PW * LW), lh = Math.round(PW * .14); let fs = PW * .085;
    const m = cnv(8, 8).getContext('2d'); const meas = () => { m.font = `400 ${fs}px ${HAND}`; return m.measureText(text).width };
    while (meas() > lw * .94 && fs > 20) fs *= .95;
    const full = cnv(lw, lh), fx = full.getContext('2d'), base = lh * .66;
    const draw = (blur) => { let x = lw * .01; fx.font = `400 ${fs}px ${HAND}`;
      for (const ch of text) { const w = fx.measureText(ch).width; fx.save(); fx.translate(x, base + rnd(-fs * .015, fs * .015)); fx.rotate(rnd(-.012, .012));
        const s = rnd(.97, 1.03); fx.scale(s, s); fx.globalAlpha = blur ? .22 : rnd(.86, 1); fx.fillStyle = fx.strokeStyle = blur ? '#2a3d78' : '#0e1d4a';
        if (blur) fx.filter = `blur(${Math.max(1, fs * .025)}px)`; fx.fillText(ch, 0, 0); if (!blur) { fx.lineWidth = fs * rnd(.006, .022); fx.strokeText(ch, 0, 0) } fx.restore(); x += w * rnd(.99, 1.02) } };
    draw(true); draw(false);
    const vis = cnv(lw, lh), vx = vis.getContext('2d'), t = tex(vis);
    const data = fx.getImageData(0, 0, lw, lh).data, top = new Float32Array(lw), bot = new Float32Array(lw); let last = 0;
    for (let x = 0; x < lw; x++) { top[x] = -1; for (let y = 0; y < lh; y++) if (data[(y * lw + x) * 4 + 3] > 90) { if (top[x] < 0) top[x] = y; bot[x] = y } if (top[x] >= 0) last = x }
    const cum = new Float32Array(lw + 1); for (let x = 0; x < lw; x++) cum[x + 1] = cum[x] + (top[x] >= 0 ? 1 : .28);
    const mat = new MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: .55, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const pw = (W - .006) * lw / PW, ph = H * lh / PHc;
    const mesh = new Mesh(new PlaneGeometry(pw, ph).rotateX(-Math.PI / 2), mat); mesh.receiveShadow = true;
    const x0 = PW * LX0, y0 = PHc * lineTop(i);
    mesh.position.set(.003 + (x0 + lw / 2) / PW * (W - .006), BT + TB + .0009, -H / 2 + (y0 + lh / 2) / PHc * H); book.add(mesh);
    return { full, vx, t, lw, lh, top, bot, last: last + 3, cum, x0, y0, shown: 0, base } });
  const pageToBook = (px, py) => new Vector3(.003 + px / PW * (W - .006), BT + TB + .001, -H / 2 + py / PHc * H);
  function inkTo(I, x) { x = Math.min(I.last, Math.round(x)); if (x <= I.shown) return; I.vx.drawImage(I.full, I.shown, 0, x - I.shown, I.lh, I.shown, 0, x - I.shown, I.lh); I.shown = x; I.t.needsUpdate = true }
  function xAt(I, p) { const target = I.cum[I.last] * p; let lo = 0, hi = I.last; while (lo < hi) { const m = (lo + hi) >> 1; if (I.cum[m] < target) lo = m + 1; else hi = m } return lo }

  /* ---------- fountain pen ---------- */
  const pen = new Group(), penBody = new Group(); pen.add(penBody); scene.add(pen);
  const lacq = new MeshPhysicalMaterial({ color: '#0c2350', metalness: .25, roughness: .28, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: 1.6 });
  const black = new MeshPhysicalMaterial({ color: '#0b0b10', metalness: .1, roughness: .35, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: 1.2 });
  const goldM = new MeshPhysicalMaterial({ color: '#e2bd62', metalness: 1, roughness: .22, envMapIntensity: 2.2 });
  const steel = new MeshPhysicalMaterial({ color: '#d8d2c4', metalness: 1, roughness: .18, envMapIntensity: 2.2 });
  const lathe = (pts, mat, seg = 40) => sh(new Mesh(new LatheGeometry(pts.map(p => new Vector2(p[0], p[1])), seg), mat));
  const PL = .82; // pen length (book width = 1)
  { // nib: two-tone, flattened, with slit and breather hole
    const nib = lathe([[0, 0], [.0025, .004], [.009, .02], [.016, .045], [.02, .075], [.021, .092], [0, .092]], goldM, 32); nib.scale.set(1, 1, .42); penBody.add(nib);
    const inlay = lathe([[0, .012], [.004, .02], [.008, .036], [.0, .036]], steel, 24); inlay.scale.set(1, 1, .46); inlay.position.z = .001; penBody.add(inlay);
    const slit = new Mesh(new BoxGeometry(.0009, .045, .012), new MeshStandardMaterial({ color: '#1b140a', roughness: .6 })); slit.position.set(0, .024, 0); penBody.add(slit);
    const hole = new Mesh(new SphereGeometry(.0028, 12, 8), new MeshStandardMaterial({ color: '#1b140a' })); hole.scale.set(1, 1, 2.6); hole.position.set(0, .047, 0); penBody.add(hole);
    const feed = lathe([[0, .03], [.006, .05], [.012, .092], [0, .092]], black, 20); feed.scale.set(1, 1, .5); feed.position.z = -.005; penBody.add(feed);
    penBody.add(lathe([[0, .088], [.019, .09], [.021, .1], [.022, .17], [.0255, .2], [0, .2]], black)); // grip section
    penBody.add(lathe([[0, .2], [.0275, .2], [.0285, .205], [.0285, .214], [.0275, .218], [0, .218]], goldM)); // gold ring
    penBody.add(lathe([[0, .218], [.029, .218], [.031, .26], [.0315, .5], [.0305, .56], [0, .56]], lacq, 48)); // barrel
    penBody.add(lathe([[0, .53], [.0335, .53], [.0345, .55], [.0345, .565], [.0335, .57], [0, .57]], goldM)); // cap band
    penBody.add(lathe([[0, .57], [.0335, .57], [.034, .7], [.0325, .78], [.026, .81], [.014, .822], [0, .826]], lacq, 48)); // posted cap
    penBody.add(lathe([[0, .806], [.016, .806], [.017, .814], [.011, .823], [0, .826]], goldM)); // finial
    const clip = sh(new Mesh(new BoxGeometry(.008, .2, .004), goldM)); clip.position.set(0, .69, .036); penBody.add(clip);
    const ball = sh(new Mesh(new SphereGeometry(.0065, 16, 12), goldM)); ball.position.set(0, .595, .037); penBody.add(ball);
  }
  pen.visible = false;
  const ghosts = []; for (let i = 0; i < Q.ghosts; i++) { const gg = penBody.clone(); gg.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .14; o.material.depthWrite = false; o.castShadow = false } });
    const gr = new Group(); gr.add(gg); gr.visible = false; scene.add(gr); ghosts.push(gr) }
  const hist = [];
  const UP = new Vector3(0, 1, 0), penDir = new Vector3(.4, .82, .42).normalize(), qBase = new Quaternion().setFromUnitVectors(UP, penDir);
  const qTmp = new Quaternion(), eTmp = new Euler();
  function placePen(p, wob = 0, spin = 0, tiltX = 0) { pen.position.copy(p); eTmp.set(tiltX + wob * .6, spin, wob); qTmp.setFromEuler(eTmp); pen.quaternion.copy(qBase).premultiply(qTmp) }

  /* ---------- desk, lights, atmosphere ---------- */
  const deskTex = (() => { const s = mobile ? 512 : 1024, c = cnv(s, s), x = c.getContext('2d'); x.fillStyle = '#24160d'; x.fillRect(0, 0, s, s);
    const st = cnv(3, 160), sx = st.getContext('2d'); for (let i = 0; i < 160; i++) { const v = Math.random(); sx.fillStyle = `rgba(${v < .5 ? 0 : 120},${v < .5 ? 0 : 70},${v < .5 ? 0 : 35},${Math.abs(v - .5) * .5})`; sx.fillRect(0, i, 3, 1) }
    x.imageSmoothingEnabled = true; x.drawImage(st, 0, 0, s, s); noiseLayer(x, s, s, 8, .25); x.globalAlpha = .4; for (let i = 0; i < 26; i++) { x.strokeStyle = 'rgba(10,5,2,.5)'; x.lineWidth = rnd(.5, 2); x.beginPath(); const y = Math.random() * s; x.moveTo(0, y); x.bezierCurveTo(s * .3, y + rnd(-20, 20), s * .7, y + rnd(-20, 20), s, y + rnd(-8, 8)); x.stroke() }
    return tex(c, { rep: [3, 3] }) })();
  const desk = new Mesh(new PlaneGeometry(16, 16).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), new MeshPhysicalMaterial({ map: deskTex, color: '#8a6a55', roughness: .62, clearcoat: .35, clearcoatRoughness: .3, envMapIntensity: .25 }));
  desk.receiveShadow = true; scene.add(desk);
  const key = new SpotLight('#ffdcae', 0, 0, .62, .75, 1.4); key.position.set(-1.5, 3.4, 2.0); key.castShadow = true;
  key.shadow.mapSize.set(Q.shadow, Q.shadow); key.shadow.bias = -.0002; key.shadow.normalBias = .012; key.shadow.radius = 5; key.shadow.camera.near = 1.2; key.shadow.camera.far = 7;
  scene.add(key, key.target);
  const hemi = new HemisphereLight('#b9cdf5', '#2a1a10', 0); scene.add(hemi);
  const rim = new DirectionalLight('#a7c6ff', 0); rim.position.set(2.2, 1.6, -2.6); scene.add(rim);
  const warm = new PointLight('#ffb870', 0, 4, 2); scene.add(warm);
  // dust motes in the lamp beam
  const dustN = mobile ? 140 : 260, dpos = new Float32Array(dustN * 3), dseed = new Float32Array(dustN);
  for (let i = 0; i < dustN; i++) { dpos.set([rnd(-1.6, 1.6), rnd(.1, 2.2), rnd(-1.4, 1.2)], i * 3); dseed[i] = Math.random() }
  const dg = new BufferGeometry(); dg.setAttribute('position', new BufferAttribute(dpos, 3)); dg.setAttribute('aSeed', new BufferAttribute(dseed, 1));
  const dustMat = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uT: { value: 0 }, uPR: { value: renderer.getPixelRatio() }, uA: { value: 0 } },
    vertexShader: `attribute float aSeed;uniform float uT,uPR;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.13+aSeed*40.)*.15;p.y+=sin(uT*.09+aSeed*17.)*.12;p.z+=cos(uT*.11+aSeed*23.)*.15;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(1.5+aSeed*2.5)*uPR*(2.2/-mv.z);vA=.35+.65*sin(uT*.7+aSeed*30.)*.5+.5;}`,
    fragmentShader: `uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vec3(1.,.86,.66)*a*vA*uA*.55,1.);}` });
  scene.add(new Points(dg, dustMat));

  /* ---------- explosion ---------- */
  let burst = null;
  function makeBurst() {
    book.updateMatrixWorld(true);
    const N = Q.parts, p0 = new Float32Array(N * 3), vel = new Float32Array(N * 3), seed = new Float32Array(N), col = new Float32Array(N * 3), v = new Vector3(), c = new Vector3();
    const closed = coverG.rotation.z < .5, hx = closed ? W + OH : 2 * (W + OH), x0 = closed ? 0 : -(W + OH), top = closed ? h0 + TL + BT : h0 + .02;
    const center = book.localToWorld(new Vector3(x0 + hx / 2, top / 2, 0));
    const PAL = [[1, .8, .45], [1, .9, .72], [1, .72, .35], [1, .95, .85], [.35, .78, 1], [1, .42, .42], [.5, .88, .5]], PW8 = [30, 30, 18, 14, 3, 2.5, 2.5];
    const tot = PW8.reduce((a, b) => a + b);
    for (let i = 0; i < N; i++) { v.set(x0 + Math.random() * hx, Math.random() * top, (Math.random() - .5) * (H + 2 * OH)); book.localToWorld(v); p0.set([v.x, v.y, v.z], i * 3);
      c.copy(v).sub(center); c.y += rnd(.02, .12); c.normalize(); const dust = Math.random() < .35, sp = dust ? rnd(.15, .6) : rnd(.6, 2.4);
      vel.set([c.x * sp + rnd(-.25, .25), c.y * sp + rnd(.1, .6), c.z * sp + rnd(-.25, .25)], i * 3); seed[i] = Math.random();
      let r = Math.random() * tot, k = 0; while ((r -= PW8[k]) > 0) k++; col.set(PAL[k], i * 3) }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p0, 3)); g.setAttribute('aV', new BufferAttribute(vel, 3)); g.setAttribute('aSeed', new BufferAttribute(seed, 1)); g.setAttribute('aCol', new BufferAttribute(col, 3));
    const mk = (lag, alpha) => new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uT: { value: 0 }, uPR: { value: renderer.getPixelRatio() }, uLag: { value: lag }, uA: { value: alpha }, uH: { value: innerHeight } },
      vertexShader: `attribute vec3 aV,aCol;attribute float aSeed;uniform float uT,uPR,uLag,uH;varying vec3 vC;varying float vA;
        void main(){float t=max(uT-uLag,0.);float life=clamp(t/(1.4+aSeed*1.6),0.,1.);float k=1.6;vec3 p=position+aV*(1.-exp(-k*t))/k;
        p.y-=.05*t*t;p.x+=sin(t*1.7+aSeed*31.)*.06*t;p.z+=cos(t*1.3+aSeed*17.)*.06*t;p.y+=sin(t*2.1+aSeed*9.)*.03*t;
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float sz=(.6+aSeed*1.6)*(1.+2.*exp(-t*3.));
        gl_PointSize=sz*uPR*uH*.0042/-mv.z;vC=aCol;vA=pow(1.-life,1.4)*smoothstep(0.,.04,t);}`,
      fragmentShader: `uniform float uA;varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float core=exp(-d*d*40.);float halo=exp(-d*d*9.)*.35;
        gl_FragColor=vec4(vC*(core+halo)*vA*uA,1.);}` });
    const pts = new Points(g, mk(0, 1)), trail = new Points(g, mk(.045, .4)), trail2 = new Points(g, mk(.09, .18)); pts.frustumCulled = trail.frustumCulled = trail2.frustumCulled = false; scene.add(pts, trail, trail2);
    // paper fragments + a few leather flakes
    const F = Q.frags, fragMat = new MeshStandardMaterial({ map: tex(notePage(NOTES[0], 'r', 1, 256)), side: DoubleSide, roughness: .9 });
    const im = new InstancedMesh(new PlaneGeometry(1, 1), fragMat, F); im.castShadow = true; im.frustumCulled = false;
    const fr = []; const ob = new Object3D(); const navy = new Color('#24427a'), wh = new Color('#ffffff'), cream = new Color('#efe4cc');
    for (let i = 0; i < F; i++) { v.set(x0 + Math.random() * hx, Math.random() * top, (Math.random() - .5) * H); book.localToWorld(v); c.copy(v).sub(center); c.y += .1; c.normalize();
      const s = rnd(.9, 2.6), leather = Math.random() < .12;
      fr.push({ p: v.clone(), v: new Vector3(c.x * s + rnd(-.3, .3), c.y * s + rnd(.2, .9), c.z * s + rnd(-.3, .3)), r: new Euler(rnd(0, 6), rnd(0, 6), rnd(0, 6)), w: new Vector3(rnd(-6, 6), rnd(-6, 6), rnd(-6, 6)), sx: rnd(.02, .075), sy: rnd(.015, .055), ph: rnd(0, 6) });
      im.setColorAt(i, leather ? navy : Math.random() < .5 ? wh : cream) }
    scene.add(im);
    burst = { t0: null, mats: [pts.material, trail.material, trail2.material], im, fr, ob, center, objs: [pts, trail, trail2, im] } }
  function updBurst(t, dt) {
    for (const m of burst.mats) m.uniforms.uT.value = t;
    const { fr, ob, im } = burst;
    for (let i = 0; i < fr.length; i++) { const f = fr[i]; f.v.multiplyScalar(Math.exp(-1.5 * dt)); f.v.y -= .6 * dt; f.v.x += Math.sin(t * 3 + f.ph) * .4 * dt; f.p.addScaledVector(f.v, dt);
      f.r.x += f.w.x * dt; f.r.y += f.w.y * dt; f.r.z += f.w.z * dt; const k = clamp(1 - (t - 1.2) / 1.2);
      ob.position.copy(f.p); ob.rotation.copy(f.r); ob.scale.set(f.sx * k + 1e-4, f.sy * k + 1e-4, 1); ob.updateMatrix(); im.setMatrixAt(i, ob.matrix) }
    im.instanceMatrix.needsUpdate = true }

  /* ---------- camera rig ---------- */
  const tgt = new Vector3(), camPos = new Vector3();
  const fitDist = (w, h) => { const vf = camera.fov * Math.PI / 180, a = camera.aspect; return Math.max((h / 2) / Math.tan(vf / 2), (w / 2) / (Math.tan(vf / 2) * a)) };
  function setCam(az, el, dist, tx, ty, tz) { tgt.set(tx, ty, tz); camPos.set(tx + dist * Math.cos(el) * Math.sin(az), ty + dist * Math.sin(el), tz + dist * Math.cos(el) * Math.cos(az)); camera.position.copy(camPos); camera.lookAt(tgt) }

  /* ---------- timeline ---------- */
  const portrait = innerWidth / innerHeight < .9;
  const T = { open: 2.0, openE: 3.6, leaf0: 2.85, write0: 5.45, back0: 9.75, close0: 0, boom: 0 };
  const stag = K > 6 ? .13 : .2, ldur = .78;
  // writing schedule
  const WL = [];
  { let t = T.write0; for (let i = 0; i < 3; i++) { const dur = Math.min(1.25, Math.max(.85, inks[i].cum[inks[i].last] / PW * 1.25)); WL.push({ a: t, b: t + dur }); t += dur + .42 } T.penOut = t - .42 + .12; }
  T.back0 = Math.max(T.back0, T.penOut + .5);
  const bstag = K > 6 ? .1 : .16, bdur = .72; T.close0 = T.back0 + (K - 1) * bstag + bdur - .05; T.boom = T.close0 + 1.05;
  T.reveal = T.boom + .85; T.end = T.boom + 2.6;
  let skipAt = null, revealed = false, done = false, resolveDone;
  const finished = new Promise(r => resolveDone = r);

  function bookState(t) {
    // floating
    const bob = Math.sin(t * 1.1) * .006;
    book.position.y = .055 + bob + (1 - out3(seg(t, 0, 1.8))) * .12;
    book.rotation.y = lerp(-.18, 0, io2(seg(t, 0, T.openE))) + lerp(0, .06, io2(seg(t, T.close0, T.boom)));
    // cover
    let th = 0;
    if (t < T.close0) { const p = seg(t, T.open, T.openE); th = Math.PI * io3(p); if (p >= 1) th = Math.PI - Math.sin(seg(t, T.openE, T.openE + .35) * Math.PI) * .025 }
    else { const p = seg(t, T.close0, T.boom - .05); th = Math.PI * (1 - io3(p)) }
    coverG.rotation.z = th; updSpine(th);
    const openAmt = Math.sin(th / 2) ** 2; book.position.x = lerp(-W / 2, 0, openAmt);
    // leaves
    leaves.forEach((L, i) => { const fa = T.leaf0 + i * stag, ba = T.back0 + (K - 1 - i) * bstag; let q, dir;
      if (t < ba) { q = seg(t, fa, fa + ldur - i * .012); dir = 1 } else { q = seg(t, ba, ba + bdur); dir = -1 }
      const key2 = dir + ':' + q.toFixed(4); if (key2 === L.k) return; L.k = key2;
      if ((q <= 0 && dir > 0) || (q >= 1 && dir < 0)) { if (L.p !== 0) { poseLeaf(L, 0, 0, 0, 1); L.p = 0 } return }
      if (q >= 1 && dir > 0) { if (L.p !== 1) { poseLeaf(L, Math.PI, Math.PI, 0, 1); L.p = 1 } return }
      L.p = .5; leafAt(L, q, dir) });
    return th }

  function penState(t) {
    const W0 = WL[0], last = WL[2];
    if (t < W0.a - .62 || t > T.penOut + .65 || skipAt !== null) { pen.visible = false; ghosts.forEach(g => g.visible = false); return }
    pen.visible = true; book.updateMatrixWorld(true);
    const startOf = i => { const I = inks[i]; let x = 0; while (x < I.lw && I.top[x] < 0) x++; return book.localToWorld(pageToBook(I.x0 + x, I.y0 + (I.top[x] + I.bot[x]) / 2)) };
    let p, wob = 0, spin = 0, tilt = 0;
    if (t < W0.a) { // fly in from outside the frame
      const q = io2(seg(t, W0.a - .62, W0.a)), end = startOf(0), from = end.clone().add(new Vector3(1.9, 1.5, 1.1)), ctl = end.clone().add(new Vector3(.9, .9, -.2));
      p = new Vector3().copy(from).multiplyScalar((1 - q) ** 2).addScaledVector(ctl, 2 * q * (1 - q)).addScaledVector(end, q * q).add(new Vector3(0, .004 * (1 - q), 0));
      spin = (1 - q) * 1.4; tilt = (1 - q) * -.5 }
    else if (t > T.penOut) { // lift and leave
      inks.forEach(I2 => inkTo(I2, I2.last)); const I = inks[2], q = seg(t, T.penOut, T.penOut + .65), l = io2(seg(q, 0, .3)), f = io2(seg(q, .2, 1));
      const st = book.localToWorld(pageToBook(I.x0 + I.last, I.y0 + I.lh * .5)); p = st.clone().add(new Vector3(0, l * .06, 0)).add(new Vector3(2.2, 1.6, .5).multiplyScalar(f * f));
      spin = -f * 1.2; tilt = f * .4 }
    else {
      let i = WL.findIndex(w => t < w.b); if (i < 0) i = 2;
      for (let j = 0; j < i; j++) inkTo(inks[j], inks[j].last);
      const w = WL[i], I = inks[i];
      if (t < w.a) { // hop from previous line end to this line start
        const pw = WL[i - 1], q = seg(t, pw.b, w.a), A = book.localToWorld(pageToBook(inks[i - 1].x0 + inks[i - 1].last, inks[i - 1].y0 + inks[i - 1].lh * .5)), B = startOf(i);
        p = A.clone().lerp(B, io2(q)); p.y += Math.sin(Math.PI * q) * .05; wob = Math.sin(q * Math.PI) * .05 }
      else { const q = seg(t, w.a, w.b), x = xAt(I, io2(q) * .96 + q * .04); inkTo(I, x);
        const cx2 = Math.min(x, I.lw - 1); let tp = I.top[cx2], bt = I.bot[cx2]; if (tp < 0) { tp = I.base - 8; bt = I.base }
        const ph = x * .32, ty = tp + (bt - tp) * (.5 + .5 * Math.sin(ph)); I.py = I.py === undefined ? ty : lerp(I.py, ty, .45);
        p = book.localToWorld(pageToBook(I.x0 + x, I.y0 + I.py)); wob = Math.sin(ph) * .035;
        if (q >= 1) inkTo(I, I.last) } }
    placePen(p, wob, spin, tilt);
    hist.unshift(pen.position.clone(), pen.quaternion.clone()); if (hist.length > 12) hist.length = 12;
    const speed = hist.length > 2 ? hist[0].distanceTo(hist[2]) : 0;
    ghosts.forEach((g, k) => { const hp = hist[(k + 1) * 2], hq = hist[(k + 1) * 2 + 1]; if (!hp || speed < .012) { g.visible = false; return } g.visible = true; g.position.copy(hp); g.quaternion.copy(hq);
      g.children[0].traverse(o => { if (o.isMesh) o.material.opacity = Math.min(.18, speed * 2.2) * (1 - k / Q.ghosts) }) }) }

  function camState(t, th) {
    const openAmt = Math.sin(th / 2) ** 2;
    const dClosed = fitDist((W + OH) * 1.45, (H + 2 * OH) * 1.05), dOpen = fitDist(2 * (W + OH) * 1.12, H * 1.0), dWrite = portrait ? fitDist((W + OH) * 1.18, H * .9) : dOpen * .86;
    let az = lerp(.62, .3, io2(seg(t, 0, 2))), el = lerp(.5, .78, io2(seg(t, 0, 2))), dist = lerp(dClosed * 1.75, dClosed, io2(seg(t, 0, 2.2)));
    let tx = 0, ty = .08, tz = .04;
    const o = io2(seg(t, T.open, T.write0));
    az = lerp(az, -.03, o) + Math.sin(seg(t, T.open, T.write0) * Math.PI) * -.22; el = lerp(el, portrait ? 1.18 : 1.08, o); dist = lerp(dist, dWrite, o);
    tx = lerp(tx, portrait ? W * .5 : W * .14, o); tz = lerp(tz, -.02, o);
    const c = io2(seg(t, T.penOut, T.boom)); az = lerp(az, .28, c); el = lerp(el, .72, c); dist = lerp(dist, lerp(dOpen, dClosed, .5) * 1.05, c); tx = lerp(tx, 0, c); tz = lerp(tz, .03, c);
    if (t > T.boom) { const r = io2(seg(t, T.boom + .1, T.boom + 1.9)); dist *= 1 - .72 * r; el = lerp(el, .55, r); camera.fov = lerp(32, 52, r); camera.updateProjectionMatrix() }
    az += Math.sin(t * .35) * .015; el += Math.sin(t * .27) * .008;
    setCam(az, el, dist, tx, ty + book.position.y - .055, tz) }

  function lightState(t) {
    const a = out3(seg(t, 0, 1.6)); key.intensity = 38 * a; hemi.intensity = .45 * a; rim.intensity = 1.4 * a; dustMat.uniforms.uA.value = a; scene.environmentIntensity = .32 * a;
    key.target.position.set(book.position.x * .3 + .2, 0, 0) }

  /* ---------- skip ---------- */
  function skip() { if (skipAt !== null || done) return; const now = clock(); if (now >= T.boom) return; skipAt = now }
  host.querySelector('.i3-skip')?.addEventListener('click', e => { e.stopPropagation(); skip() });
  const onKey = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip() }; addEventListener('keydown', onKey);
  const onResize = () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); if (burst) burst.mats.forEach(m => m.uniforms.uH.value = innerHeight) };
  addEventListener('resize', onResize);

  /* ---------- main loop ---------- */
  let start = null, prev = 0, frames = 0, slow = 0, tScale = 1, bt0 = null;
  const clock = () => prev;
  function frame(now) {
    if (done) return; requestAnimationFrame(frame); now = opt.now ? opt.now() : performance.now();
    if (start === null) start = now; let t = (now - start) / 1000; const dt = Math.min(.05, Math.max(0, t - prev)); prev = t;
    // adapt quality on slow devices
    if (frames++ > 20 && frames < 120) { if (dt > .034) slow++; if (slow > 25 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); slow = 0 } else if (slow > 25) { key.shadow.mapSize.set(1024, 1024); slow = -999 } }
    let tt = t;
    if (skipAt !== null) { if (bt0 === null) { bt0 = t; T.boom = t + .05; T.reveal = T.boom + .55; T.end = T.boom + 1.9 } }
    const th = (skipAt !== null && !burst) ? coverG.rotation.z : bookState(tt);
    if (skipAt === null) penState(tt); else { pen.visible = false; ghosts.forEach(g => g.visible = false) }
    if (tt >= T.boom && !burst) { makeBurst(); book.visible = false; host.classList.add('i3-flash') }
    if (burst) { const bt = tt - T.boom; updBurst(bt, dt); warm.position.copy(burst.center); warm.intensity = 60 * Math.exp(-bt * 5) * (bt > 0 ? 1 : 0) + 6 * Math.exp(-bt * 1.2); }
    camState(tt, th); lightState(tt); dustMat.uniforms.uT.value = tt;
    if (tt >= T.reveal && !revealed) { revealed = true; host.classList.add('i3-out'); opt.onReveal && opt.onReveal() }
    renderer.render(scene, camera);
    if (tt >= T.end) finish() }
  function finish() { if (done) return; done = true; removeEventListener('keydown', onKey); removeEventListener('resize', onResize);
    if (!revealed) { revealed = true; opt.onReveal && opt.onReveal() }
    setTimeout(() => { try { renderer.dispose(); renderer.forceContextLoss() } catch (e) { } host.remove(); resolveDone() }, 350) }
  updSpine(0); onResize();
  requestAnimationFrame(frame);
  return finished;
}
