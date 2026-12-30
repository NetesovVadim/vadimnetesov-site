/**
 * Real-time 3D Faceted Obsidian Crystal Engine (V6)
 * 1) Background crystal field (#crystal-canvas):
 *    - Restored balanced obsidian brightness between V4 and V5
 *    - Selected corner/far crystals remain subtly darker (yet clearer than V5) for spatial depth
 *    - Strictly ignores clicks on UI controls, cards, links, buttons, and text elements
 *    - Unified vertical parallax rate & silky scroll velocity
 * 2) Foreground Hero Depth Crystal (#hero-fg-crystal):
 *    - Interactive 3D cut obsidian gem in front of "Пилю дизайн" with heavier, higher-inertia impulse response
 */
(function () {
  'use strict';

  const canvas = document.getElementById('crystal-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  const fgCanvas = document.getElementById('hero-fg-crystal');
  const fgCtx = fgCanvas ? fgCanvas.getContext('2d', { alpha: true }) : null;

  const caseModalEl = document.getElementById('case-modal');
  const reviewModalEl = document.getElementById('review-modal');
  const contactsModalEl = document.getElementById('contacts-modal');

  function isAnyModalOpen() {
    return Boolean(
      (caseModalEl && caseModalEl.classList.contains('open')) ||
      (reviewModalEl && reviewModalEl.classList.contains('open')) ||
      (contactsModalEl && contactsModalEl.classList.contains('open'))
    );
  }

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let fgDpr = Math.min(window.devicePixelRatio || 1, 3);

  let fgWidth = 264;
  let fgHeight = 264;
  let fgRectLeft = 0;
  let fgRectTop = 0;

  const pointer = {
    x: width * 0.5,
    y: height * 0.4,
    nx: 0,
    ny: 0,
    targetNx: 0,
    targetNy: 0
  };

  let touchActive = false;
  let touchGlow = 0;
  let touchPendingTap = false;
  let touchDownX = 0;
  let touchDownY = 0;

  const scrollState = {
    smoothY: window.scrollY || 0,
    smoothVelocity: 0
  };

  const shockwave = {
    x: 0,
    y: 0,
    strength: 0
  };

  const GRAY_HEX = Array.from({ length: 256 }, (_, i) => {
    const h = i.toString(16).padStart(2, '0');
    return `#${h}${h}${h}`;
  });

  const bgGradCache = new Map();
  const fgGradCache = new Map();
  function getUnitGrad(targetCtx, cache, hi, lo) {
    const key = (hi << 8) | lo;
    let g = cache.get(key);
    if (!g) {
      if (cache.size > 4096) cache.clear();
      g = targetCtx.createLinearGradient(0, 0, 1, 0);
      g.addColorStop(0, GRAY_HEX[hi]);
      g.addColorStop(1, GRAY_HEX[lo]);
      cache.set(key, g);
    }
    return g;
  }

  let cachedScrollY = window.scrollY || 0;
  window.addEventListener('scroll', () => {
    cachedScrollY = window.scrollY || 0;
  }, { passive: true });

  const FRESNEL_LUT = new Float32Array(257);
  for (let i = 0; i <= 256; i++) {
    FRESNEL_LUT[i] = Math.pow(1 - i / 256, 2.4);
  }

  function createRadialSprite(size, innerRatio, stops) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const sCtx = c.getContext('2d');
    if (sCtx) {
      const half = size * 0.5;
      const g = sCtx.createRadialGradient(half, half, half * innerRatio, half, half, half);
      for (let i = 0; i < stops.length; i++) {
        g.addColorStop(stops[i][0], stops[i][1]);
      }
      sCtx.fillStyle = g;
      sCtx.fillRect(0, 0, size, size);
    }
    return c;
  }

  const auraSprite = createRadialSprite(128, 0.08 / 1.70, [
    [0, 'rgba(255, 255, 255, 1)'],
    [0.45, 'rgba(172, 172, 172, 0.30)'],
    [1, 'rgba(0, 0, 0, 0)']
  ]);

  const fgShadowSprite = createRadialSprite(128, 0.09, [
    [0, 'rgba(0, 0, 0, 0.72)'],
    [1, 'rgba(0, 0, 0, 0)']
  ]);

  let fgHasDrawn = false;

  function syncFgRect() {
    if (!fgCanvas || !fgCtx) return;
    const rect = fgCanvas.getBoundingClientRect();
    const nextFgW = Math.max(84, Math.round(rect.width || 264));
    const nextFgH = Math.max(84, Math.round(rect.height || 264));
    fgWidth = nextFgW;
    fgHeight = nextFgH;
    fgRectLeft = rect.left;
    fgRectTop = rect.top + (window.scrollY || 0) + (window.__heroLiftPx || 0);
    fgDpr = Math.min(window.devicePixelRatio || 1, 3);
    const targetFgPxW = Math.round(fgWidth * fgDpr);
    const targetFgPxH = Math.round(fgHeight * fgDpr);
    if (fgCanvas.width !== targetFgPxW || fgCanvas.height !== targetFgPxH) {
      fgCanvas.width = targetFgPxW;
      fgCanvas.height = targetFgPxH;
      fgHasDrawn = false;
    }
    fgCtx.setTransform(fgDpr, 0, 0, fgDpr, 0, 0);
    fgCtx.imageSmoothingEnabled = true;
    heroFgCrystal.lastScreenX = -9999;
    heroFgCrystal.lastScreenY = -9999;
  }

  function resize() {
    const nextW = window.innerWidth;
    if (nextW !== width) {
      canvas.style.height = '';
    }
    const canvasCssH = Math.round(canvas.getBoundingClientRect().height || 0);
    const nextH = nextW <= 820
      ? Math.max(window.innerHeight, canvasCssH, Math.round(window.innerHeight * 1.15))
      : window.innerHeight;
    const nextDpr = Math.min(window.devicePixelRatio || 1, nextW <= 820 ? 1.5 : 2);
    const targetPxW = Math.round(nextW * nextDpr);
    const targetPxH = Math.round(nextH * nextDpr);
    const sizeChanged = nextW !== width || nextH !== height || nextDpr !== dpr;

    width = nextW;
    height = nextH;
    dpr = nextDpr;

    if (canvas.width !== targetPxW || canvas.height !== targetPxH) {
      canvas.width = targetPxW;
      canvas.height = targetPxH;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      prevDirtyCount = 0;
      needsFullBgClear = true;
    } else if (sizeChanged) {
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      prevDirtyCount = 0;
      needsFullBgClear = true;
    }

    syncFgRect();

    for (let i = 0; i < crystals.length; i++) {
      crystals[i].lastScreenX = -9999;
      crystals[i].lastScreenY = -9999;
    }
  }

  function createCrystalGeometry(sides, elongation, crownRatio, irregularity, seed) {
    const vertices = [];
    const faces = [];

    let s = seed * 9301 + 49297;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };

    const topTipY = elongation;
    const botTipY = -elongation * (0.88 + rand() * 0.24);
    const upperRingY = elongation * crownRatio;
    const lowerRingY = -elongation * crownRatio * (0.85 + rand() * 0.25);

    vertices.push([
      (rand() - 0.5) * irregularity * 0.25,
      topTipY,
      (rand() - 0.5) * irregularity * 0.25
    ]);
    vertices.push([
      (rand() - 0.5) * irregularity * 0.25,
      botTipY,
      (rand() - 0.5) * irregularity * 0.25
    ]);

    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2 + (rand() - 0.5) * irregularity * 0.35;
      const r = 1.0 + (rand() - 0.5) * irregularity;
      vertices.push([
        Math.cos(angle) * r,
        upperRingY + (rand() - 0.5) * irregularity * 0.22,
        Math.sin(angle) * r
      ]);
    }

    const twist = (Math.PI / sides) * (0.45 + rand() * 0.35);
    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2 + twist + (rand() - 0.5) * irregularity * 0.35;
      const r = (0.92 + rand() * 0.18) * (1.0 + (rand() - 0.5) * irregularity);
      vertices.push([
        Math.cos(angle) * r,
        lowerRingY + (rand() - 0.5) * irregularity * 0.22,
        Math.sin(angle) * r
      ]);
    }

    const upperStart = 2;
    const lowerStart = 2 + sides;

    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      const u0 = upperStart + i;
      const u1 = upperStart + next;
      const l0 = lowerStart + i;
      const l1 = lowerStart + next;

      faces.push([0, u1, u0]);
      faces.push([u0, u1, l0]);
      faces.push([u1, l1, l0]);
      faces.push([1, l0, l1]);
    }

    for (let f = 0; f < faces.length; f++) {
      const [ia, ib, ic] = faces[f];
      const a = vertices[ia];
      const b = vertices[ib];
      const c = vertices[ic];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const cx = (a[0] + b[0] + c[0]) / 3;
      const cy = (a[1] + b[1] + c[1]) / 3;
      const cz = (a[2] + b[2] + c[2]) / 3;
      if (nx * cx + ny * cy + nz * cz < 0) {
        faces[f] = [ia, ic, ib];
      }
    }

    const transformed = Array.from({ length: vertices.length }, () => [0, 0, 0]);
    const projected = Array.from({ length: vertices.length }, () => [0, 0, 0]);
    const facePool = Array.from({ length: faces.length }, () => ({
      pa: null,
      pb: null,
      pc: null,
      nx: 0,
      ny: 0,
      nz: 0,
      avgZ: 0
    }));
    const visibleFaces = [];

    return { vertices, faces, transformed, projected, facePool, visibleFaces };
  }

  /**
   * 10 Balanced Non-Overlapping Crystals (V7 Brightness Tuning, Unchanged Geometry):
   * - Overall crystals slightly darker by a few percent across the field
   * - Center crystal between "Связаться со мной" & photo (ax:0.50, ay:0.48), top-right (ax:0.93, ay:0.23),
   *   and top-left (ax:0.07, ay:0.25) darkened further for calm Hero focus
   */
  const crystalConfigs = [
    // Right-side balanced lane (4 well-spaced crystals across the cycle: 0.05, 0.23, 0.56, 0.86)
    { ax: 0.77, ay: 0.05, size: 42, depth: 0.76, sides: 6, elong: 1.38, crown: 0.38, irreg: 0.20, rx: 0.6, ry: -0.7, rz: 0.30, srx: -0.0020, sry: 0.0023, opacity: 0.70, brightness: 0.75, mobile: true, mobileAx: 0.08, mobileAy: 0.17, mobileSize: 108, mobileBrightnessMul: 0.85 },
    { ax: 0.93, ay: 0.23, size: 84, depth: 1.24, sides: 7, elong: 1.36, crown: 0.38, irreg: 0.25, rx: 0.9, ry: -0.4, rz: 0.48, srx: -0.0017, sry: 0.0024, opacity: 0.62, brightness: 0.52, mobile: true, mobileAx: 0.94, mobileAy: 0.34 },
    { ax: 0.89, ay: 0.56, size: 58, depth: 0.98, sides: 5, elong: 1.62, crown: 0.44, irreg: 0.20, rx: 0.3, ry: 1.4, rz: -0.48, srx: -0.0021, sry: 0.0026, opacity: 0.77, brightness: 0.79 },
    { ax: 0.92, ay: 0.86, size: 74, depth: 1.16, sides: 6, elong: 1.46, crown: 0.40, irreg: 0.24, rx: -0.5, ry: 0.8, rz: -0.36, srx: 0.0018, sry: -0.0024, opacity: 0.65, brightness: 0.59, mobile: true, mobileAx: 0.93, mobileAy: 0.86 },

    // Left-side & center ambient lanes (6 well-spaced crystals)
    { ax: 0.07, ay: 0.25, size: 66, depth: 1.12, sides: 6, elong: 1.54, crown: 0.42, irreg: 0.24, rx: 0.5, ry: 0.8, rz: -0.35, srx: 0.0020, sry: 0.0029, opacity: 0.56, brightness: 0.46, mobile: true, mobileAx: 0.06, mobileAy: 0.48 },
    { ax: 0.27, ay: 0.56, size: 28, depth: 0.54, sides: 5, elong: 1.40, crown: 0.40, irreg: 0.18, rx: 0.7, ry: 0.2, rz: 0.90, srx: 0.0022, sry: 0.0018, opacity: 0.54, brightness: 0.60 },
    { ax: 0.50, ay: 0.61, size: 36, depth: 0.78, sides: 6, elong: 1.22, crown: 0.34, irreg: 0.22, rx: 1.1, ry: 0.3, rz: 0.20, srx: 0.0026, sry: -0.0023, opacity: 0.42, brightness: 0.34 },
    { ax: 0.12, ay: 0.68, size: 86, depth: 1.24, sides: 7, elong: 1.25, crown: 0.35, irreg: 0.28, rx: -0.4, ry: 0.9, rz: 0.65, srx: 0.0016, sry: 0.0021, opacity: 0.79, brightness: 0.81 },
    { ax: 0.62, ay: 0.74, size: 30, depth: 0.58, sides: 6, elong: 1.32, crown: 0.36, irreg: 0.20, rx: -0.7, ry: 0.5, rz: -0.30, srx: -0.0020, sry: -0.0022, opacity: 0.64, brightness: 0.74 },
    { ax: 0.08, ay: 0.95, size: 60, depth: 1.04, sides: 6, elong: 1.48, crown: 0.42, irreg: 0.24, rx: 0.4, ry: -0.5, rz: 0.40, srx: 0.0019, sry: -0.0025, opacity: 0.65, brightness: 0.58, mobile: true, mobileAx: 0.07, mobileAy: 0.78 }
  ];

  const crystals = crystalConfigs.map((cfg, idx) => ({
    ...cfg,
    mesh: createCrystalGeometry(cfg.sides, cfg.elong, cfg.crown, cfg.irreg, idx + 11),
    phase: idx * 1.47,
    impulseRx: 0,
    impulseRy: 0,
    offsetX: 0,
    offsetY: 0,
    lastScreenX: -9999,
    lastScreenY: -9999,
    hitRadius: 40
  }));

  const orderedCrystals = crystals.slice().sort((a, b) => a.depth - b.depth);

  // Dedicated Foreground Hero Gem (interactive floating 3D object with heavier mass & inertia)
  const heroFgCrystal = {
    mesh: createCrystalGeometry(7, 1.34, 0.38, 0.22, 77),
    rx: 0.65,
    ry: -0.45,
    rz: 0.38,
    impulseRx: 0,
    impulseRy: 0,
    offsetX: 0,
    offsetY: 0,
    lastScreenX: -9999,
    lastScreenY: -9999,
    hitRadius: 72
  };

  function normalize3Into(x, y, z, out) {
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    out[0] = x / len;
    out[1] = y / len;
    out[2] = z / len;
    return out;
  }

  const keyLightVec = [0, 0, 1];
  const rimLightVec = [0, 0, 1];
  const halfLightVec = [0, 0, 1];

  function drawCrystalMesh(targetCtx, mesh, screenX, screenY, radius, rx, ry, rz, opacity, nearGlow, keyLight, rimLight, brightnessScale, flatShade = false, ctxScale = 1) {
    const vertices = mesh.vertices;
    const transformed = mesh.transformed;
    const projected = mesh.projected;
    const fov = 520;

    const cx = Math.cos(rx), sx = Math.sin(rx);
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const cz = Math.cos(rz), sz = Math.sin(rz);

    for (let v = 0; v < vertices.length; v++) {
      const vert = vertices[v];
      const x = vert[0], y = vert[1], z = vert[2];
      const y1 = y * cx - z * sx;
      const z1 = y * sx + z * cx;
      const x2 = x * cy + z1 * sy;
      const z2 = -x * sy + z1 * cy;
      const x3 = x2 * cz - y1 * sz;
      const y3 = x2 * sz + y1 * cz;

      const tv = transformed[v];
      tv[0] = x3;
      tv[1] = y3;
      tv[2] = z2;

      const persp = fov / (fov - z2 * radius * 0.55);
      const pv = projected[v];
      pv[0] = screenX + x3 * radius * persp;
      pv[1] = screenY + y3 * radius * persp;
      pv[2] = z2;
    }

    const auraAlpha = (0.020 + nearGlow * 0.038) * opacity * brightnessScale;
    const auraR = radius * 1.70;
    targetCtx.globalAlpha = auraAlpha;
    targetCtx.drawImage(auraSprite, screenX - auraR, screenY - auraR, auraR * 2, auraR * 2);

    const faces = mesh.faces;
    const facePool = mesh.facePool;
    const visibleFaces = mesh.visibleFaces;
    visibleFaces.length = 0;

    for (let f = 0; f < faces.length; f++) {
      const faceIdx = faces[f];
      const ia = faceIdx[0], ib = faceIdx[1], ic = faceIdx[2];
      const pa = projected[ia], pb = projected[ib], pc = projected[ic];

      const cross2D = (pb[0] - pa[0]) * (pc[1] - pa[1]) - (pb[1] - pa[1]) * (pc[0] - pa[0]);
      if (cross2D <= 0) continue;

      const ta = transformed[ia], tb = transformed[ib], tc = transformed[ic];
      const ux = tb[0] - ta[0], uy = tb[1] - ta[1], uz = tb[2] - ta[2];
      const vx = tc[0] - ta[0], vy = tc[1] - ta[1], vz = tc[2] - ta[2];
      const rawNx = uy * vz - uz * vy;
      const rawNy = uz * vx - ux * vz;
      const rawNz = ux * vy - uy * vx;
      const invLen = 1 / (Math.sqrt(rawNx * rawNx + rawNy * rawNy + rawNz * rawNz) || 1);

      const slot = facePool[f];
      slot.pa = pa;
      slot.pb = pb;
      slot.pc = pc;
      slot.nx = rawNx * invLen;
      slot.ny = rawNy * invLen;
      slot.nz = rawNz * invLen;
      slot.avgZ = (ta[2] + tb[2] + tc[2]) / 3;
      visibleFaces.push(slot);
    }

    // In-place insertion sort (zero allocations on 10-14 nearly-sorted visible faces)
    const visLen = visibleFaces.length;
    for (let i = 1; i < visLen; i++) {
      const cur = visibleFaces[i];
      const curZ = cur.avgZ;
      let j = i - 1;
      while (j >= 0 && visibleFaces[j].avgZ > curZ) {
        visibleFaces[j + 1] = visibleFaces[j];
        j--;
      }
      visibleFaces[j + 1] = cur;
    }

    const hx = halfLightVec[0], hy = halfLightVec[1], hz = halfLightVec[2];
    targetCtx.strokeStyle = '#f4f4f4';
    targetCtx.lineWidth = radius > 60 ? 0.88 : 0.66;

    for (let f = 0; f < visLen; f++) {
      const face = visibleFaces[f];
      const nx = face.nx, ny = face.ny, nz = face.nz;

      const diffKey = Math.max(0, nx * keyLight[0] + ny * keyLight[1] + nz * keyLight[2]);
      const diffRim = Math.max(0, nx * rimLight[0] + ny * rimLight[1] + nz * rimLight[2]);

      const specAngle = Math.max(0, nx * hx + ny * hy + nz * hz);
      const s2 = specAngle * specAngle;
      const s4 = s2 * s2;
      const specBroad = s4 * s2;
      const s8 = s4 * s4;
      const specSharp = s8 * s8 * s8 * specAngle;

      const viewDot = Math.max(0, Math.min(1, nz));
      const fresnel = FRESNEL_LUT[(viewDot * 256 + 0.5) | 0];

      const baseLum = (5 + diffKey * 19 + diffRim * 15 + specBroad * 26 + fresnel * 24 + nearGlow * 10) * brightnessScale;
      const specBoost = specSharp * (126 + nearGlow * 40) * brightnessScale;
      const lum = Math.min(254, Math.round(baseLum + specBoost));

      targetCtx.beginPath();
      targetCtx.moveTo(face.pa[0], face.pa[1]);
      targetCtx.lineTo(face.pb[0], face.pb[1]);
      targetCtx.lineTo(face.pc[0], face.pc[1]);
      targetCtx.closePath();

      targetCtx.globalAlpha = opacity;
      if (flatShade) {
        targetCtx.fillStyle = GRAY_HEX[Math.max(4, Math.min(255, Math.round(lum * 0.72 + 5 * brightnessScale)))];
        targetCtx.fill();
      } else {
        const hi = Math.max(0, Math.min(255, Math.round(lum + 18 * brightnessScale)));
        const lo = Math.max(3, Math.min(255, Math.round(lum * 0.37)));
        const ex = face.pc[0] - face.pa[0];
        const ey = face.pc[1] - face.pa[1];
        targetCtx.fillStyle = getUnitGrad(targetCtx, targetCtx === ctx ? bgGradCache : fgGradCache, hi, lo);
        targetCtx.setTransform(ctxScale * ex, ctxScale * ey, -ctxScale * ey, ctxScale * ex, ctxScale * face.pa[0], ctxScale * face.pa[1]);
        targetCtx.fill();
        targetCtx.setTransform(ctxScale, 0, 0, ctxScale, 0, 0);
      }

      const edgeAlpha = Math.min(0.60, (0.075 + fresnel * 0.23 + specSharp * 0.42 + nearGlow * 0.10) * opacity * brightnessScale);
      targetCtx.globalAlpha = edgeAlpha;
      targetCtx.stroke();
    }
    targetCtx.globalAlpha = 1;
  }

  let lastTime = performance.now();
  let animTime = 0;
  let crystalRafId = null;
  let isExternallyPaused = false;
  let needsFullBgClear = true;
  const prevDirtyRects = new Float32Array(crystalConfigs.length * 4);
  const nextDirtyRects = new Float32Array(crystalConfigs.length * 4);
  let prevDirtyCount = 0;

  function stopCrystalLoop() {
    if (crystalRafId !== null) {
      cancelAnimationFrame(crystalRafId);
      crystalRafId = null;
    }
  }

  function startCrystalLoop() {
    if (crystalRafId !== null || document.hidden || isExternallyPaused || isAnyModalOpen()) {
      return;
    }
    lastTime = performance.now();
    crystalRafId = requestAnimationFrame(render);
  }

  function render(now) {
    if (document.hidden || isExternallyPaused || isAnyModalOpen()) {
      crystalRafId = null;
      return;
    }
    crystalRafId = requestAnimationFrame(render);

    // Native VSync frame delta (supports 60Hz, 90Hz, 120Hz, 144Hz, 165Hz, 240Hz+ seamlessly)
    const dt = Math.min(Math.max((now - lastTime) / 16.667, 0.02), 2.0);
    lastTime = now;
    animTime += dt * 16.667;

    if (needsFullBgClear) {
      ctx.clearRect(0, 0, width, height);
      needsFullBgClear = false;
      prevDirtyCount = 0;
    } else if (prevDirtyCount > 0) {
      for (let d = 0; d < prevDirtyCount; d++) {
        const base = d * 4;
        ctx.clearRect(
          prevDirtyRects[base],
          prevDirtyRects[base + 1],
          prevDirtyRects[base + 2],
          prevDirtyRects[base + 3]
        );
      }
    }
    let nextDirtyCount = 0;

    const isMobile = width <= 820;

    if (isMobile) {
      if (touchActive) {
        touchGlow += (1 - touchGlow) * (1 - Math.pow(1 - 0.18, dt));
      } else {
        const settle = 1 - Math.pow(1 - 0.025, dt);
        pointer.targetNx *= 1 - settle;
        pointer.targetNy *= 1 - settle;
        touchGlow *= Math.pow(0.93, dt);
      }
    }

    const ptrLerp = 1 - Math.pow(1 - 0.065, dt);
    pointer.nx += (pointer.targetNx - pointer.nx) * ptrLerp;
    pointer.ny += (pointer.targetNy - pointer.ny) * ptrLerp;

    const scaleFactor = isMobile
      ? Math.min(Math.max(width / 1512, 0.38), 0.56)
      : Math.min(Math.max(width / 1512, 0.72), 1.28);
    // +10% physical mass & inertia across all screen sizes and refresh rates
    const INV_MASS = 1 / 1.1;

    const rawScroll = cachedScrollY;
    const diffY = rawScroll - scrollState.smoothY;
    const maxStep = 26 * scaleFactor * dt;
    const scrollLerp = 1 - Math.pow(1 - 0.075, dt);
    const rawStep = diffY * scrollLerp;
    const clampedStep = Math.max(-maxStep, Math.min(maxStep, rawStep));
    scrollState.smoothY += clampedStep;
    const velLerp = 1 - Math.pow(1 - 0.12, dt);
    const instVel = clampedStep / Math.max(dt, 0.05);
    scrollState.smoothVelocity += (instVel - scrollState.smoothVelocity) * velLerp;
    const normScrollVel = scrollState.smoothVelocity / scaleFactor;

    shockwave.strength *= Math.pow(0.91, dt);

    const keyLight = normalize3Into(
      -0.48 + pointer.nx * 0.52,
      -0.62 + pointer.ny * 0.42,
      0.86,
      keyLightVec
    );
    const rimLight = normalize3Into(
      0.72 - pointer.nx * 0.32,
      -0.38 - pointer.ny * 0.24,
      0.52,
      rimLightVec
    );
    normalize3Into(keyLight[0], keyLight[1], keyLight[2] + 1.0, halfLightVec);

    const wrapMargin = 340 * scaleFactor;
    const cycleHeight = Math.max(height * 1.25, 960) + wrapMargin * 2;
    const unifiedScrollOffset = scrollState.smoothY * 0.36;

    const shockwaveRadius = isMobile ? Math.max(280, width * 0.78) : 400 * scaleFactor;
    const posScale = isMobile ? Math.max(scaleFactor, 0.72) : scaleFactor;
    // Mobile-only: uniform +25% mass & inertia across all background crystals
    const bgInvMass = isMobile ? INV_MASS / 1.25 : INV_MASS;
    const bgMassRatio = isMobile ? 1 / 1.25 : 1;
    const dampRot = Math.pow(isMobile ? 0.938 : 0.928, dt);
    const dampPos = Math.pow(isMobile ? 0.946 : 0.937, dt);

    for (let i = 0; i < orderedCrystals.length; i++) {
      const c = orderedCrystals[i];
      if (isMobile && !c.mobile) {
        c.lastScreenX = -9999;
        c.lastScreenY = -9999;
        continue;
      }

      const bgDepth = isMobile ? 1 : c.depth;
      const maxScrollSpin = 0.022 * bgInvMass;
      const scrollSpin = Math.max(-maxScrollSpin, Math.min(maxScrollSpin, normScrollVel * (0.0014 * bgInvMass) * bgDepth));
      c.rx += (c.srx * bgInvMass + scrollSpin + c.impulseRx) * dt;
      c.ry += (c.sry * bgInvMass + scrollSpin * 0.82 + c.impulseRy) * dt;
      c.rz += (Math.sin(animTime * 0.00042 + c.phase) * (0.0007 * bgInvMass) + scrollSpin * 0.32) * dt;

      c.impulseRx *= dampRot;
      c.impulseRy *= dampRot;
      c.offsetX *= dampPos;
      c.offsetY *= dampPos;

      const ax = isMobile ? c.mobileAx : c.ax;
      const ay = isMobile ? c.mobileAy : c.ay;
      const baseY = ay * cycleHeight;
      const wrappedY = ((baseY - unifiedScrollOffset) % cycleHeight + cycleHeight) % cycleHeight - wrapMargin;

      const floatX = Math.sin(animTime * 0.00072 + c.phase) * 10 * scaleFactor * bgDepth;
      const floatY = Math.cos(animTime * 0.00060 + c.phase * 1.3) * 12 * scaleFactor * bgDepth;
      const cursorShiftX = isMobile
        ? -pointer.nx * 14 * scaleFactor * bgDepth * bgMassRatio
        : -pointer.nx * 30 * scaleFactor * c.depth;
      const cursorShiftY = isMobile
        ? -pointer.ny * 10 * scaleFactor * bgDepth * bgMassRatio
        : -pointer.ny * 20 * scaleFactor * c.depth;
      const velocityDriftX = normScrollVel * (ax < 0.5 ? -0.24 : 0.24) * scaleFactor * bgDepth * bgMassRatio;

      const screenX = ax * width + floatX + cursorShiftX + velocityDriftX + c.offsetX;
      const screenY = wrappedY + floatY + cursorShiftY + c.offsetY;

      if (shockwave.strength > 0.02) {
        const dx = screenX - shockwave.x;
        const dy = screenY - shockwave.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < shockwaveRadius) {
          const factor = (1 - dist / shockwaveRadius) * shockwave.strength;
          const dirX = dist < 12 * scaleFactor ? 0.65 : dx / (dist + 24 * scaleFactor);
          const dirY = dist < 12 * scaleFactor ? -0.65 : dy / (dist + 24 * scaleFactor);
          c.impulseRx += dirY * factor * (0.062 * bgInvMass) * dt;
          c.impulseRy += dirX * factor * (0.062 * bgInvMass) * dt;
          c.offsetX += dirX * factor * (5.89 * bgInvMass) * posScale * dt;
          c.offsetY += dirY * factor * (5.89 * bgInvMass) * posScale * dt;
        }
      }

      const baseSize = isMobile && c.mobileSize ? c.mobileSize : c.size;
      const radius = baseSize * scaleFactor;
      if (screenY < -radius * 2.4 || screenY > height + radius * 2.4) {
        c.lastScreenX = -9999;
        c.lastScreenY = -9999;
        continue;
      }

      c.lastScreenX = screenX;
      c.lastScreenY = screenY;
      c.hitRadius = Math.max(radius * 1.45, 38);

      const dxPtr = (screenX - pointer.x) / Math.max(width, 1);
      const dyPtr = (screenY - pointer.y) / Math.max(height, 1);
      const distPtr = Math.sqrt(dxPtr * dxPtr + dyPtr * dyPtr);
      const nearGlow = isMobile
        ? Math.max(0, 1 - distPtr * 2.2) * touchGlow * 0.85
        : Math.max(0, 1 - distPtr * 2.6);

      // Record exact bounding box of this crystal (+ elongated tips + aura + stroke margin) for next frame dirty-rect clear
      const dirtyHalf = Math.ceil(radius * 2.4) + 8;
      const dBase = nextDirtyCount * 4;
      nextDirtyRects[dBase] = Math.floor(screenX - dirtyHalf);
      nextDirtyRects[dBase + 1] = Math.floor(screenY - dirtyHalf);
      nextDirtyRects[dBase + 2] = dirtyHalf * 2 + 2;
      nextDirtyRects[dBase + 3] = dirtyHalf * 2 + 2;
      nextDirtyCount++;

      drawCrystalMesh(
        ctx,
        c.mesh,
        screenX,
        screenY,
        radius,
        c.rx + (isMobile ? pointer.ny * 0.14 * bgDepth * bgMassRatio : pointer.ny * 0.18 * c.depth),
        c.ry + (isMobile ? pointer.nx * 0.18 * bgDepth * bgMassRatio : pointer.nx * 0.24 * c.depth),
        c.rz,
        isMobile ? c.opacity * 0.82 : c.opacity,
        nearGlow,
        keyLight,
        rimLight,
        (c.brightness || 0.54) * (isMobile ? 0.95 * (c.mobileBrightnessMul || 1) : 1),
        isMobile,
        dpr
      );
    }

    prevDirtyCount = nextDirtyCount;
    for (let d = 0; d < nextDirtyCount * 4; d++) {
      prevDirtyRects[d] = nextDirtyRects[d];
    }

    // Render Foreground Hero 3D Gem only when actually visible in viewport
    if (fgCtx) {
      const fgViewportTop = fgRectTop - rawScroll - (window.__heroLiftPx || 0);
      if (fgViewportTop + fgHeight < -20 || fgViewportTop > height + 20) {
        if (fgHasDrawn) {
          fgCtx.clearRect(0, 0, fgWidth, fgHeight);
          fgHasDrawn = false;
        }
        heroFgCrystal.lastScreenX = -9999;
        heroFgCrystal.lastScreenY = -9999;
      } else {
        fgHasDrawn = true;
        fgCtx.clearRect(0, 0, fgWidth, fgHeight);

        const maxFgScrollSpin = 0.018 * INV_MASS;
        heroFgCrystal.rx +=
          (0.0032 * INV_MASS +
          Math.max(-maxFgScrollSpin, Math.min(maxFgScrollSpin, normScrollVel * (0.0016 * INV_MASS))) +
          heroFgCrystal.impulseRx) * dt;
        heroFgCrystal.ry += (0.0044 * INV_MASS + heroFgCrystal.impulseRy) * dt;

        // Higher-inertia damping (+10% mass) so the headline gem feels noticeably heavier than background shards
        heroFgCrystal.impulseRx *= Math.pow(0.946, dt);
        heroFgCrystal.impulseRy *= Math.pow(0.946, dt);
        heroFgCrystal.offsetX *= Math.pow(0.95, dt);
        heroFgCrystal.offsetY *= Math.pow(0.95, dt);

        const fgBobX = (Math.sin(animTime * 0.0011) * 6 + pointer.nx * 14) * scaleFactor;
        const fgBobY = (Math.cos(animTime * 0.0009) * 7 + pointer.ny * 11) * scaleFactor;

        const localX = fgWidth * 0.5 + fgBobX + heroFgCrystal.offsetX;
        const localY = fgHeight * 0.5 + fgBobY + heroFgCrystal.offsetY;
        const fgScreenX = fgRectLeft + localX;
        const fgScreenY = fgViewportTop + localY;
        const fgRadius = Math.min(fgWidth, fgHeight) * 0.22;

        heroFgCrystal.lastScreenX = fgScreenX;
        heroFgCrystal.lastScreenY = fgScreenY;
        heroFgCrystal.hitRadius = isMobile ? Math.max(48, fgRadius * 1.9) : fgRadius * 1.45;

        if (shockwave.strength > 0.02) {
          const dx = fgScreenX - shockwave.x;
          const dy = fgScreenY - shockwave.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < shockwaveRadius) {
            const factor = (1 - dist / shockwaveRadius) * shockwave.strength;
            const dirX = dist < 16 * scaleFactor ? 0.58 : dx / (dist + 30 * scaleFactor);
            const dirY = dist < 16 * scaleFactor ? -0.58 : dy / (dist + 30 * scaleFactor);
            const maxFgOffset = (isMobile ? 16 : 18) * posScale;
            // +10% mass calibration, identical across all refresh rates & screen sizes
            heroFgCrystal.impulseRx += dirY * factor * (0.0335 * INV_MASS) * dt;
            heroFgCrystal.impulseRy += dirX * factor * (0.0335 * INV_MASS) * dt;
            heroFgCrystal.offsetX = Math.max(-maxFgOffset, Math.min(maxFgOffset, heroFgCrystal.offsetX + dirX * factor * (2.76 * INV_MASS) * posScale * dt));
            heroFgCrystal.offsetY = Math.max(-maxFgOffset, Math.min(maxFgOffset, heroFgCrystal.offsetY + dirY * factor * (2.76 * INV_MASS) * posScale * dt));
          }
        }

        const dxFgPtr = fgScreenX - pointer.x;
        const dyFgPtr = fgScreenY - pointer.y;
        const distToPtr = Math.sqrt(dxFgPtr * dxFgPtr + dyFgPtr * dyFgPtr);
        const fgNearGlow = 0.44 + Math.max(0, 1 - distToPtr / (260 * scaleFactor)) * 0.42;

        const fgShadowRadius = fgWidth * 0.25;
        const shX = localX + 8 * (fgWidth / 264);
        const shY = localY + fgHeight * 0.04 + 14 * (fgHeight / 264);
        fgCtx.globalAlpha = 1;
        fgCtx.drawImage(fgShadowSprite, shX - fgShadowRadius, shY - fgShadowRadius, fgShadowRadius * 2, fgShadowRadius * 2);

        drawCrystalMesh(
          fgCtx,
          heroFgCrystal.mesh,
          localX,
          localY,
          fgRadius,
          heroFgCrystal.rx + (isMobile ? pointer.ny * 0.24 : pointer.ny * 0.32),
          heroFgCrystal.ry + (isMobile ? pointer.nx * 0.28 : pointer.nx * 0.38),
          heroFgCrystal.rz + Math.sin(animTime * 0.0006) * 0.12,
          isMobile ? 0.91 : 0.94,
          isMobile ? (0.42 + Math.max(0, 1 - distToPtr / 220) * touchGlow * 0.40) : fgNearGlow,
          keyLight,
          rimLight,
          isMobile ? 1.02 : 1.06,
          false,
          fgDpr
        );
      }
    }
  }

  const coarsePointerMQ = window.matchMedia ? window.matchMedia('(pointer: coarse)') : null;
  let resizeRafId = null;
  window.addEventListener('resize', () => {
    const nextW = window.innerWidth;
    if ((nextW <= 820 || (coarsePointerMQ && coarsePointerMQ.matches)) && nextW === width) {
      // Mobile browser address-bar height resize during scroll (portrait & landscape): never reallocate GPU buffer or shift cycleHeight
      return;
    }
    if (resizeRafId) return;
    resizeRafId = requestAnimationFrame(() => {
      resizeRafId = null;
      resize();
    });
  }, { passive: true });

  let dprMediaQuery = null;
  function watchDprChange() {
    if (!window.matchMedia) return;
    if (dprMediaQuery && dprMediaQuery.removeEventListener) {
      dprMediaQuery.removeEventListener('change', onDprChange);
    }
    dprMediaQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    if (dprMediaQuery.addEventListener) {
      dprMediaQuery.addEventListener('change', onDprChange, { once: true });
    }
  }
  function onDprChange() {
    resize();
    watchDprChange();
  }
  watchDprChange();

  function resetTouchState() {
    touchActive = false;
    touchGlow = 0;
    touchPendingTap = false;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resetTouchState();
      stopCrystalLoop();
    } else {
      startCrystalLoop();
    }
  });

  window.addEventListener('blur', resetTouchState, { passive: true });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') {
      if (touchPendingTap && Math.hypot(e.clientX - touchDownX, e.clientY - touchDownY) > 10) {
        touchPendingTap = false;
      }
      if (isAnyModalOpen() || !touchActive) return;
    }
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.targetNx = (e.clientX / Math.max(width, 1)) * 2 - 1;
    pointer.targetNy = (e.clientY / Math.max(height, 1)) * 2 - 1;
  }, { passive: true });

  // Elements that belong to UI controls, plaques, cards, links, or text — clicking them must NOT trigger crystal jolt
  const UI_AND_TEXT_SELECTOR = [
    'a',
    'button',
    'input',
    'textarea',
    'select',
    'label',
    'summary',
    'details',
    '[role="button"]',
    '[role="tab"]',
    '[tabindex]',
    '.site-header',
    '.header-pill',
    '.btn',
    '.majestic-tab',
    '.case-card',
    '.glass-card',
    '.review-card',
    '.faq-item',
    '.contacts-shell',
    '.contact-plaque',
    '.hero-photo-link',
    '.portfolio-bridge',
    '.modal-backdrop',
    '.modal-dialog',
    '.toast',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'p',
    'span',
    'strong',
    'em',
    'small',
    'li',
    'ul',
    'ol',
    'blockquote',
    '.hero-overline',
    '.hero-title',
    '.hero-lead',
    '.metric-col',
    '.metric-number',
    '.metric-caption',
    '.section-title',
    '.footer-inner > div',
    '.site-footer'
  ].join(', ');

  function isDirectHitOnHeroFgCrystal(clientX, clientY, targetEl) {
    if (!fgCanvas || cachedScrollY >= height * 1.1) return false;
    if (isAnyModalOpen()) return false;
    if (targetEl && targetEl.closest && targetEl.closest('.site-header, .btn, a')) return false;
    const dist = Math.hypot(clientX - heroFgCrystal.lastScreenX, clientY - heroFgCrystal.lastScreenY);
    return dist <= heroFgCrystal.hitRadius;
  }

  function isDirectHitOnBackgroundCrystal(clientX, clientY, targetEl) {
    if (width > 820 || isAnyModalOpen()) return false;
    if (
      targetEl &&
      targetEl.closest &&
      targetEl.closest(
        '.site-header, a, button, input, textarea, select, label, [role="button"], [role="tab"], .majestic-tab, .case-card, .review-card, .faq-item, .contacts-shell, .glass-card, .contact-plaque, .modal-backdrop, .modal-dialog, .toast, .site-footer'
      )
    ) {
      return false;
    }
    for (let i = 0; i < orderedCrystals.length; i++) {
      const c = orderedCrystals[i];
      if (!c.mobile || c.lastScreenX < -5000) continue;
      if (Math.hypot(clientX - c.lastScreenX, clientY - c.lastScreenY) <= c.hitRadius) {
        return true;
      }
    }
    return false;
  }

  function shouldTriggerCrystalShockwave(e) {
    if (isAnyModalOpen()) return false;
    if (e.pointerType !== 'touch' && e.button !== undefined && e.button !== 0) return false;
    const target = e.target;
    if (isDirectHitOnHeroFgCrystal(e.clientX, e.clientY, target)) {
      return true;
    }
    if (isDirectHitOnBackgroundCrystal(e.clientX, e.clientY, target)) {
      return true;
    }
    if (target && target.closest && target.closest(UI_AND_TEXT_SELECTOR)) {
      return false;
    }
    return true;
  }

  window.addEventListener('pointerdown', (e) => {
    if (isAnyModalOpen()) return;
    if (!shouldTriggerCrystalShockwave(e)) return;
    if (e.pointerType === 'touch') {
      touchDownX = e.clientX;
      touchDownY = e.clientY;
      const directHit =
        isDirectHitOnHeroFgCrystal(e.clientX, e.clientY, e.target) ||
        isDirectHitOnBackgroundCrystal(e.clientX, e.clientY, e.target);
      if (!directHit) {
        // Defer background touch shockwave until pointerup so starting a scroll never fires a false pulse
        touchPendingTap = true;
        return;
      }
      touchPendingTap = false;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.targetNx = (e.clientX / Math.max(width, 1)) * 2 - 1;
      pointer.targetNy = (e.clientY / Math.max(height, 1)) * 2 - 1;
      touchActive = true;
      touchGlow = 1;
    }
    shockwave.x = e.clientX;
    shockwave.y = e.clientY;
    shockwave.strength = e.pointerType === 'touch' ? 0.95 : 0.85;
  }, { passive: true });

  window.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch') {
      if (touchPendingTap && !isAnyModalOpen() && Math.hypot(e.clientX - touchDownX, e.clientY - touchDownY) <= 10) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.targetNx = (e.clientX / Math.max(width, 1)) * 2 - 1;
        pointer.targetNy = (e.clientY / Math.max(height, 1)) * 2 - 1;
        touchGlow = 0.85;
        shockwave.x = e.clientX;
        shockwave.y = e.clientY;
        shockwave.strength = 0.9;
      }
      touchPendingTap = false;
      touchActive = false;
    }
  }, { passive: true });

  window.addEventListener('pointercancel', (e) => {
    if (e.pointerType === 'touch') {
      touchPendingTap = false;
      touchActive = false;
    }
  }, { passive: true });

  window.ObsidianCrystals = {
    pulse(x, y, force = 0.9) {
      shockwave.x = x ?? width * 0.5;
      shockwave.y = y ?? height * 0.5;
      shockwave.strength = force;
    },
    pause() {
      isExternallyPaused = true;
      resetTouchState();
      stopCrystalLoop();
    },
    resume() {
      isExternallyPaused = false;
      startCrystalLoop();
    }
  };

  resize();
  window.addEventListener('load', syncFgRect, { passive: true });
  if (document.fonts) {
    if (document.fonts.ready) {
      document.fonts.ready.then(syncFgRect);
    }
    if (document.fonts.addEventListener) {
      document.fonts.addEventListener('loadingdone', syncFgRect);
    }
  }
  const siteWrapperEl = document.querySelector('.site-wrapper');
  if (siteWrapperEl) {
    const onIntroTransformEnd = (e) => {
      if (e.target === siteWrapperEl && e.propertyName === 'transform') {
        siteWrapperEl.removeEventListener('transitionend', onIntroTransformEnd);
        syncFgRect();
      }
    };
    siteWrapperEl.addEventListener('transitionend', onIntroTransformEnd);
  }
  // Yield one frame so initial DOM/app.js bootstrap paints cleanly before first 3D frame
  requestAnimationFrame(() => {
    startCrystalLoop();
  });
})();
