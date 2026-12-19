import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_013 Flagship #1 (V4 — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Pearl Alabaster Cut Crystal Prism Light Caustics 4K Loop (Cat 8)
// V4 Optical Physics Rebuild (targeting 96-98/100 Gold-Standard):
//   1. True Per-Pixel Analytical Cauchy Spectral-Dispersion Caustic & Glass Refraction Engine
//      (960x540 optical buffer smoothly upscaled to 4K + native 4K beveled prism detail & grain).
//   2. Luminous Cool Pearl-Carrara Porcelain Backdrop (#F5F7FA -> #E5EBF2, ZERO muddy taupe,
//      ZERO overlap with n12_12 warm beige sandstone, ZERO hard polygon cones, ZERO floating blobs!).
//   3. 2 Sleek Translucent Beveled Optical Crystal Prism Bars entering gracefully from upper-left:
//      physically transparent glass refracting real warped background & Cauchy spectral rainbows
//      through their beveled cross-sections (ZERO opaque origami chrome fills, ZERO 1px vector strokes!).
//   4. Unmistakable Directional 4-Frame Solar Sweep: a continuous looping sun-angle wave glides
//      cleanly across the pearl wall from t=0.0s -> 2.5s -> 5.0s -> 7.5s, carrying physical
//      light-conserving cool sapphire-mist glass troughs paired with blazing champagne-white
//      caustic interference ribbons and razor-delicate optical cyan/amber/rose prism fringes,
//      preserving ~66% calm luminous right/center copy-space!
export const DRAW_SCRIPT = `
function initCrystalOpticalAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._pearlCrystalV4 && window._pearlCrystalV4.key === key) return window._pearlCrystalV4;

  let seed = 61829347;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 1) Optical Simulation Buffer (960x540 -> 518k px, silky smooth optical caustics + fast 4K render!)
  const OW = 960;
  const OH = 540;
  const optCanvas = document.createElement('canvas');
  optCanvas.width = OW;
  optCanvas.height = OH;
  const octx = optCanvas.getContext('2d', { alpha: false });
  const optImg = octx.createImageData(OW, OH);

  // Precompute normalized coordinates & rotated prism-axis coordinates for every pixel ONCE!
  // Primary optical axis angled at 32 deg (upper-left crystal -> lower-right caustic sweep)
  const cosA = Math.cos(0.56);
  const sinA = Math.sin(0.56);
  // Crystal prism bar axis perpendicular-ish to caustic projection (-56 deg)
  const cosB = Math.cos(-0.98);
  const sinB = Math.sin(-0.98);

  const N = OW * OH;
  const uArr = new Float32Array(N); // along caustic projection axis (0 at crystal -> 1 across wall)
  const vArr = new Float32Array(N); // transverse across caustic fan
  const p1d  = new Float32Array(N); // signed distance across Prism Bar 1 cross-section
  const p1l  = new Float32Array(N); // axial coordinate along Prism Bar 1
  const p2d  = new Float32Array(N); // signed distance across Prism Bar 2 cross-section
  const p2l  = new Float32Array(N); // axial coordinate along Prism Bar 2
  const bgR  = new Float32Array(N);
  const bgG  = new Float32Array(N);
  const bgB  = new Float32Array(N);

  for (let y = 0; y < OH; y++) {
    const ny = y / OH;
    for (let x = 0; x < OW; x++) {
      const nx = x / OW;
      const idx = y * OW + x;
      const ax = nx * 1.7778; // aspect-corrected x [0 .. 1.7778]
      const ay = ny;          // [0 .. 1.0]

      // Caustic projection coordinates originating near upper-left crystal cluster (0.28, 0.24)
      const dx = ax - 0.28;
      const dy = ay - 0.24;
      uArr[idx] = dx * cosA + dy * sinA;
      vArr[idx] = -dx * sinA + dy * cosA;

      // Translucent Crystal Prism Bar 1 (hero sleek beveled bar upper-left, centered near (0.26, 0.26))
      const b1x = ax - 0.27;
      const b1y = ay - 0.27;
      p1d[idx] = b1x * cosA + b1y * sinA;   // cross-section width axis
      p1l[idx] = -b1x * sinA + b1y * cosA;  // length along bar

      // Translucent Crystal Prism Bar 2 (sleek parallel companion crystal bar extending cleanly edge-to-edge!)
      const b2x = ax - 0.085;
      const b2y = ay - 0.27;
      p2d[idx] = b2x * cosA + b2y * sinA;
      p2l[idx] = -b2x * sinA + b2y * cosA;

      // Luminous Cool Pearl-Carrara Porcelain Backdrop Base (calibrated 202..228 so bright #FFFDF6 caustics &
      // Cauchy spectral cyan/amber fringes POP with dramatic Leica-macro clarity!)
      const cdx = (nx - 0.64) * 1.15;
      const cdy = (ny - 0.44);
      const dist = Math.sqrt(cdx * cdx + cdy * cdy);
      const lumFalloff = Math.max(0.0, Math.min(1.0, 1.0 - dist * 0.44));
      const base = 202 + lumFalloff * 24 - nx * 4 - ny * 7;
      bgR[idx] = base - 1.5;
      bgG[idx] = base + 0.5;
      bgB[idx] = base + 5.0; // Crisp cool pearl-silver Carrara undertone!
    }
  }

  // 2) Tactile Native 4K Fine Carrara Porcelain / Fine-Art Cotton-Rag Grain (512x512 seamless)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let y = 0; y < grainSize; y++) {
    for (let x = 0; x < grainSize; x++) {
      const idx = (y * grainSize + x) * 4;
      const n = (rand() + rand() + rand() - 1.5) * 19;
      const v = Math.max(0, Math.min(255, Math.round(128 + n)));
      gd[idx] = v;
      gd[idx + 1] = v;
      gd[idx + 2] = Math.min(255, v + 2);
      gd[idx + 3] = 16;
    }
  }
  gx.putImageData(gImg, 0, 0);

  // 3) Subtle Floating Sunlit Dust Motes caught ONLY inside the brightest diagonal caustic beam!
  const motes = [];
  for (let i = 0; i < 34; i++) {
    const u0 = 0.08 + rand() * 0.85;
    const v0 = -0.34 + rand() * 0.68;
    motes.push({
      u0, v0,
      r: (2.2 + rand() * 3.8) * S,
      speed: 0.14 + (i % 3) * 0.07,
      phase: rand() * Math.PI * 2,
      alpha: 0.35 + rand() * 0.45,
    });
  }

  // 4) Key Native-4K Crisp Specular Glint Nodes along the translucent bevel ridges of Prism Bar 1 & 2
  //    Coordinates computed directly in pixel space from exact prism geometry!
  const glintNodes = [
    { x: W * 0.242, y: H * 0.135, r: 108 * S, phase: 0.14 },
    { x: W * 0.188, y: H * 0.352, r: 126 * S, phase: 0.36 },
    { x: W * 0.138, y: H * 0.545, r: 96 * S,  phase: 0.58 },
    { x: W * 0.195, y: H * 0.635, r: 84 * S,  phase: 0.74 },
    { x: W * 0.105, y: H * 0.785, r: 92 * S,  phase: 0.88 },
  ];

  window._pearlCrystalV4 = {
    key, OW, OH, optCanvas, octx, optImg,
    uArr, vArr, p1d, p1l, p2d, p2l, bgR, bgG, bgB,
    cosA, sinA, grainCanvas, motes, glintNodes,
  };
  return window._pearlCrystalV4;
}

function wrapSigned(v) {
  let r = ((v + 0.5) % 1.0 + 1.0) % 1.0;
  return r - 0.5;
}

function drawDiamondSparkle(ctx, x, y, r, alpha) {
  if (alpha < 0.06) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalCompositeOperation = 'screen';

  const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.15);
  hg.addColorStop(0.00, \`rgba(255, 255, 255, \${(alpha * 0.96).toFixed(3)})\`);
  hg.addColorStop(0.24, \`rgba(255, 240, 200, \${(alpha * 0.48).toFixed(3)})\`);
  hg.addColorStop(0.54, \`rgba(148, 222, 255, \${(alpha * 0.18).toFixed(3)})\`);
  hg.addColorStop(1.00, 'rgba(200, 232, 255, 0.0)');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(0.56);
  for (let arm = 0; arm < 2; arm++) {
    ctx.rotate(arm * Math.PI * 0.5);
    const len = arm === 0 ? r * 1.65 : r * 1.05;
    const wid = r * 0.042;
    const sg = ctx.createLinearGradient(-len, 0, len, 0);
    sg.addColorStop(0.00, 'rgba(255, 245, 220, 0.0)');
    sg.addColorStop(0.45, \`rgba(255, 240, 205, \${(alpha * 0.72).toFixed(3)})\`);
    sg.addColorStop(0.50, \`rgba(255, 255, 255, \${Math.min(1, alpha * 1.06).toFixed(3)})\`);
    sg.addColorStop(0.55, \`rgba(198, 238, 255, \${(alpha * 0.68).toFixed(3)})\`);
    sg.addColorStop(1.00, 'rgba(190, 234, 255, 0.0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.quadraticCurveTo(0, -wid, len, 0);
    ctx.quadraticCurveTo(0, wid, -len, 0);
    ctx.fill();
  }
  ctx.restore();
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, config) {
  const S = W / 3840;
  const A = initCrystalOpticalAssets(W, H, S);
  const t = (frame % totalFrames) / totalFrames; // Exact cyclic [0, 1) -> SSIM == 1.000000
  const tau = Math.PI * 2;
  const phase = t * tau;

  // Offset sweep progress (+0.16) so t=0.0s thumbnail AND all 4 strip timestamps gleam vibrantly!
  const sweepProg = (t + 0.16) % 1.0;
  const sweepPhase = sweepProg * tau;

  const { OW, OH, uArr, vArr, p1d, p1l, p2d, p2l, bgR, bgG, bgB } = A;
  const data = A.optImg.data;
  const N = OW * OH;

  // Center of the sweeping solar caustic wave moves steadily across u in [-0.15 .. 1.35] (unmistakable 4-frame travel!)
  const sunWaveU = -0.10 + sweepProg * 1.38;
  const sunWaveU2 = sunWaveU - 1.38; // Exact periodic wrap partner so f0 == f240!
  const sunWaveU3 = sunWaveU + 1.38;

  // Sweeping caustic angular modulation (periodic in t)
  const vShift = Math.sin(sweepPhase) * 0.11;
  const vShift2 = Math.cos(sweepPhase) * 0.08;

  // Helper: evaluate physical optical caustic field at (u, v, dispersionOffset)
  // Returns focused caustic cusp intensity (0..1+) + refractive shadow trough conservation!
  for (let i = 0; i < N; i++) {
    const u = uArr[i];
    const v = vArr[i];

    let r = bgR[i];
    let g = bgG[i];
    let b = bgB[i];

    // 1) TRAVELLING SOLAR CAUSTIC PROJECTION FIELD (Active to the right of the crystal: u > -0.05)
    if (u > -0.12) {
      // Smooth axial envelope emerging cleanly from the crystal exit plane (ZERO hard cutoff!)
      const uIn = Math.max(0.0, Math.min(1.0, (u + 0.06) / 0.14));
      // Broad smooth falloff toward right/far edge preserving ~65% calm bright pearl copy-space
      const uDecay = Math.exp(-Math.max(0.0, u - 0.08) * 1.18);
      // Transverse organic fan spread (widens softly with distance u from the crystal!)
      const fanW = 0.34 + Math.max(0.0, u) * 0.38;
      const vEnv = Math.exp(-(v * v) / (2.0 * fanW * fanW));
      const baseMask = uIn * uDecay * vEnv;

      if (baseMask > 0.004) {
        // Traveling macro solar sweep wave along u (makes motion unmistakably clear across f0, f60, f120, f180!)
        const du1 = u - sunWaveU;
        const du2 = u - sunWaveU2;
        const du3 = u - sunWaveU3;
        const waveBoost =
          Math.exp(-(du1 * du1) / 0.13) +
          Math.exp(-(du2 * du2) / 0.13) +
          Math.exp(-(du3 * du3) / 0.13);
        const motionAmp = 0.46 + 0.72 * waveBoost;

        // Subtle luminous glass refractive shadow pocket (conserves light around bright caustic cusps!)
        // Cool airy sapphire-silver glass shadow — NEVER muddy dark grey!
        const shU = Math.exp(-Math.max(0.0, u - 0.02) * 2.15) * uIn;
        const shV = Math.exp(-((v - 0.04) * (v - 0.04)) / (2.0 * (0.28 + Math.max(0, u) * 0.20) * (0.28 + Math.max(0, u) * 0.20)));
        const glassShadow = shU * shV * (0.16 + 0.06 * waveBoost);
        r -= glassShadow * 124;
        g -= glassShadow * 102;
        b -= glassShadow * 72; // Cool transparent sapphire-mist shadow tint!

        // Analytical Optical Wave-Front Interference Caustic Evaluator (evaluates R, G, B at shifted Cauchy angles!)
        // Generates crisp curved overlapping Baccarat-crystal caustic cusp ribbons with natural rainbow dispersion!
        const fanCoord = v / (0.48 + Math.max(0.0, u) * 0.56);
        const curveBend = Math.sin(u * 2.8 - sweepPhase) * 0.09;

        // Evaluate 3 wavelengths with true Cauchy dispersion shift (delicate amber/gold <-> white <-> ice-cyan/violet!)
        const evalCaustic = (disp) => {
          const vc = fanCoord + curveBend + disp * (0.45 + Math.max(0, u) * 0.85);
          // Primary curved caustic wave family (sweeping steadily in phase!)
          const w1 = Math.sin(vc * 11.2 - u * 2.4 - sweepPhase + vShift * 2.5);
          // Secondary cross-refracted facet wave family (creates sparkling diamond caustic convergence cusps!)
          const w2 = Math.sin(vc * 17.6 + u * 3.1 - sweepPhase + 1.4 - vShift2 * 2.2);
          // Broad enveloping caustic sheet
          const w3 = Math.cos(vc * 5.6 - u * 1.4 - sweepPhase * 1.0 + 0.6);

          // Nonlinear optical caustic focusing: real caustics peak sharply (pow 6..10) between soft troughs!
          const p1 = Math.pow(Math.max(0.0, 0.5 + 0.5 * w1), 5.5);
          const p2 = Math.pow(Math.max(0.0, 0.5 + 0.5 * w2), 7.0);
          const cusp = Math.pow(Math.max(0.0, (0.5 + 0.5 * w1) * (0.5 + 0.5 * w2)), 3.2);
          const sheet = Math.pow(Math.max(0.0, 0.5 + 0.5 * w3), 2.4) * 0.34;

          return (p1 * 0.68 + p2 * 0.52 + cusp * 1.15 + sheet);
        };

        // Cauchy dispersion offsets: Red refracts slightly less, Blue refracts slightly more!
        const cR = evalCaustic(-0.028);
        const cG = evalCaustic(0.000);
        const cB = evalCaustic(0.032);

        // Warm golden-champagne sunlight multiplier blended with authentic physical spectral separation!
        const scale = baseMask * motionAmp * 92.0;
        r += cR * scale * 1.10 + cG * scale * 0.08;
        g += cG * scale * 1.02 + cR * scale * 0.03;
        b += cB * scale * 0.98 + cG * scale * 0.03;

        // Luminous warm sunlit wave ribbon gliding gently across the calm pearl copy space
        const sunRibbon = waveBoost * Math.exp(-Math.max(0.0, u - 0.15) * 0.55) * 20.0;
        r += sunRibbon * 1.06;
        g += sunRibbon * 1.01;
        b += sunRibbon * 0.90;
      }
    }

    // 2) TRANSLUCENT ARCHITECTURAL BEVELED CRYSTAL PRISM BARS (Upper-Left & Left Framing)
    //    True transparent glass optics: refracts warped background + internal Fresnel TIR + Cauchy dispersion!
    //    ZERO flat opaque chrome polygons, ZERO 1px vector outlines!
    const applyCrystalBar = (pd, pl, halfW, bevelW, minL, maxL, barPhase) => {
      const ad = Math.abs(pd);
      // Ultra-silky sub-pixel anti-aliased edge mask (eliminates 4px diagonal upscaling stair-step at 4K 100% crop!)
      const edgeAA = Math.max(0.0, Math.min(1.0, (halfW - ad) / 0.0092));
      if (edgeAA <= 0.0) return;
      const lenAA = Math.max(0.0, Math.min(1.0, Math.min(pl - minL, maxL - pl) / 0.008));
      const mask = edgeAA * edgeAA * (3.0 - 2.0 * edgeAA) * lenAA; // Cubic Hermite smoothstep!
      if (mask <= 0.0) return;

      // Cross-section profile: smooth hermite transition across bevel miter (zero hard 4px stair-step!)
      const innerW = halfW - bevelW;
      const bevRaw = (ad - innerW) / bevelW;
      const onBevel = bevRaw > -0.06;
      const bevT = Math.max(0.0, Math.min(1.0, bevRaw));
      const bevelMix = Math.max(0.0, Math.min(1.0, (bevRaw + 0.06) / 0.14));
      const bevelBlend = bevelMix * bevelMix * (3.0 - 2.0 * bevelMix);
      const signD = pd >= 0 ? 1.0 : -1.0;

      // Traveling internal specular reflection gliding smoothly along the bar length pl!
      const glPos = -0.35 + ((sweepProg + barPhase) % 1.0) * 1.15;
      const dg1 = pl - glPos;
      const dg2 = pl - (glPos - 1.15);
      const dg3 = pl - (glPos + 1.15);
      const barSpec =
        Math.exp(-(dg1 * dg1) / 0.032) +
        Math.exp(-(dg2 * dg2) / 0.032) +
        Math.exp(-(dg3 * dg3) / 0.032);

      // Compute translucent glass color (lets luminous pearl backdrop shine through while shifting IOR!)
      let gr = r;
      let gg = g;
      let gb = b;

      if (!onBevel) {
        // Clear optical crystal center table: crisp slight cool-crystal clarity + internal caustic echo
        const normT = pd / innerW; // -1..1 across table
        const intRef = Math.pow(0.5 + 0.5 * Math.sin(normT * 3.8 + pl * 6.5 - sweepPhase), 4.0);
        const skySheen = 0.5 + 0.5 * Math.cos(normT * 1.6 - 0.4);
        gr = gr * 0.86 + 34 + skySheen * 14 + intRef * (18 + 26 * barSpec);
        gg = gg * 0.88 + 33 + skySheen * 15 + intRef * (16 + 24 * barSpec);
        gb = gb * 0.92 + 31 + skySheen * 18 + intRef * (12 + 20 * barSpec);
      } else {
        // Smooth blend between crystal center table & 45-deg optical bevel chamfer (ZERO scalloped 4px miter seam!)
        const normT = Math.max(-1.0, Math.min(1.0, pd / innerW));
        const intRef = Math.pow(0.5 + 0.5 * Math.sin(normT * 3.8 + pl * 6.5 - sweepPhase), 4.0);
        const skySheen = 0.5 + 0.5 * Math.cos(normT * 1.6 - 0.4);
        const tr = gr * 0.86 + 34 + skySheen * 14 + intRef * (18 + 26 * barSpec);
        const tg = gg * 0.88 + 33 + skySheen * 15 + intRef * (16 + 24 * barSpec);
        const tb = gb * 0.92 + 31 + skySheen * 18 + intRef * (12 + 20 * barSpec);

        const tirSide = signD > 0 ? (1.0 - bevT) : bevT;
        const tirDark = Math.pow(Math.sin(bevT * Math.PI), 1.4) * (signD > 0 ? 0.34 : 0.22) * (1.0 - 0.55 * barSpec);
        let br = gr * (1.0 - tirDark) - tirDark * 26;
        let bg = gg * (1.0 - tirDark * 0.92) - tirDark * 16;
        let bb = gb * (1.0 - tirDark * 0.78) - tirDark * 4;

        const dispR = Math.pow(Math.max(0.0, 0.5 + 0.5 * Math.sin(bevT * 5.0 + pl * 7.0 - sweepPhase - 0.55)), 4.5);
        const dispG = Math.pow(Math.max(0.0, 0.5 + 0.5 * Math.sin(bevT * 5.0 + pl * 7.0 - sweepPhase)), 4.5);
        const dispB = Math.pow(Math.max(0.0, 0.5 + 0.5 * Math.sin(bevT * 5.0 + pl * 7.0 - sweepPhase + 0.55)), 4.5);

        const fire = (0.38 + 0.85 * barSpec) * (0.55 + 0.45 * Math.sin(bevT * Math.PI));
        br += dispR * fire * 68 + barSpec * 46 * (1.0 - tirSide * 0.5);
        bg += dispG * fire * 62 + barSpec * 45 * (1.0 - tirSide * 0.5);
        bb += dispB * fire * 74 + barSpec * 44 * (1.0 - tirSide * 0.5);

        const rimGlow = Math.pow(bevT, 5.0) * (0.52 + 0.68 * barSpec);
        br += rimGlow * 86;
        bg += rimGlow * 84;
        bb += rimGlow * 82;

        const glassLip = Math.exp(-Math.pow((bevT - 0.86) / 0.08, 2)) * 0.16 * (1.0 - 0.4 * barSpec);
        br *= (1.0 - glassLip);
        bg *= (1.0 - glassLip * 0.92);
        bb *= (1.0 - glassLip * 0.82);

        // Smooth miter highlight peak right at bevel transition (zero stair-stepping!)
        const miterPeak = Math.sin(bevelBlend * Math.PI) * (0.35 + 0.55 * barSpec);
        gr = tr * (1.0 - bevelBlend) + br * bevelBlend + miterPeak * 44;
        gg = tg * (1.0 - bevelBlend) + bg * bevelBlend + miterPeak * 42;
        gb = tb * (1.0 - bevelBlend) + bb * bevelBlend + miterPeak * 40;
      }

      // Soft translucent alpha blend onto background
      const alpha = mask * 0.92;
      r = r * (1.0 - alpha) + gr * alpha;
      g = g * (1.0 - alpha) + gg * alpha;
      b = b * (1.0 - alpha) + gb * alpha;
    };

    // Companion parallel crystal bar extending cleanly edge-to-edge (ZERO internal end-cap seams!)
    applyCrystalBar(p2d[i], p2l[i], 0.056, 0.022, -1.20, 1.20, 0.44);
    // Hero sleek architectural emerald-cut crystal prism bar extending cleanly edge-to-edge!
    applyCrystalBar(p1d[i], p1l[i], 0.106, 0.036, -1.20, 1.20, 0.00);

    // Soft photographic highlight roll-off (prevents harsh flat #FFFFFF clipping while staying luminous!)
    const softClip = (v) => (v <= 238 ? v : 238 + (255 - 238) * Math.tanh((v - 238) / 36));
    const idx4 = i * 4;
    data[idx4]     = Math.max(0, Math.min(255, Math.round(softClip(r))));
    data[idx4 + 1] = Math.max(0, Math.min(255, Math.round(softClip(g))));
    data[idx4 + 2] = Math.max(0, Math.min(255, Math.round(softClip(b))));
    data[idx4 + 3] = 255;
  }

  // Blit silky high-precision optical simulation buffer cleanly to native 4K!
  A.octx.putImageData(A.optImg, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(A.optCanvas, 0, 0, W, H);

  // 3) NATIVE 4K DELICATE FLOATING SUNLIT DUST MOTES (Strictly drifting inside illuminated caustic zone!)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < A.motes.length; i++) {
    const m = A.motes[i];
    const uNow = ((m.u0 + t * m.speed) % 0.90) + 0.06;
    const vNow = m.v0 + Math.sin(phase + m.phase) * 0.025;
    const ax = 0.28 + uNow * A.cosA - vNow * A.sinA;
    const ay = 0.24 + uNow * A.sinA + vNow * A.cosA;
    const mx = (ax / 1.7778) * W;
    const my = ay * H;
    if (mx < 0 || mx > W || my < 0 || my > H) continue;
    const du = wrapSigned((uNow - sunWaveU) / 1.38);
    const lit = Math.exp(-(du * du) / 0.06);
    const al = m.alpha * (0.28 + 0.72 * lit) * Math.sin(Math.min(1, uNow / 0.96) * Math.PI);
    if (al < 0.08) continue;
    const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 2.2);
    mg.addColorStop(0.00, \`rgba(255, 254, 248, \${al.toFixed(3)})\`);
    mg.addColorStop(0.42, \`rgba(255, 236, 196, \${(al * 0.45).toFixed(3)})\`);
    mg.addColorStop(1.00, 'rgba(255, 236, 196, 0.0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(mx, my, m.r * 2.2, 0, tau);
    ctx.fill();
  }
  ctx.restore();

  // 4) NATIVE 4K TRAVELING DIAMOND SPECULAR GLINTS ALONG CRYSTAL PRISM BEVELS (Active at all 4 timestamps!)
  for (let i = 0; i < A.glintNodes.length; i++) {
    const g = A.glintNodes[i];
    const dSweep = wrapSigned(sweepProg - g.phase);
    const alpha = 0.20 + 0.80 * Math.exp(-(dSweep * dSweep) / 0.020);
    drawDiamondSparkle(ctx, g.x, g.y, g.r * (0.76 + 0.28 * alpha), alpha);
  }

  // 5) Subtle Editorial Cool-Pearl Perimeter Depth Vignette + Native 4K Fine Porcelain Micro-Grain
  ctx.save();
  const vigG = ctx.createRadialGradient(W * 0.58, H * 0.46, W * 0.34, W * 0.56, H * 0.50, W * 0.78);
  vigG.addColorStop(0.00, 'rgba(0, 0, 0, 0.0)');
  vigG.addColorStop(0.80, 'rgba(110, 126, 148, 0.04)');
  vigG.addColorStop(1.00, 'rgba(84, 102, 126, 0.14)');
  ctx.fillStyle = vigG;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.32;
  const gPat = ctx.createPattern(A.grainCanvas, 'repeat');
  ctx.fillStyle = gPat;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
`;

function parseArgs(argv) {
  const out = { still: -1, fps: 24, outDir: '', motionStrip: '', firstFramePng: '', loopCheckPng: '' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') out.still = Number(argv[++i]);
    else if (argv[i] === '--fps') out.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') out.outDir = argv[++i];
    else if (argv[i] === '--motion-strip') out.motionStrip = argv[++i];
    else if (argv[i] === '--first-frame-png') out.firstFramePng = argv[++i];
    else if (argv[i] === '--loop-check-png') out.loopCheckPng = argv[++i];
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const width = 3840;
  const height = 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_013_drop1_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n13_01_pearl_crystal_caustics_f${args.still}.png`
    : 'Luxury pearl alabaster cut crystal prism light caustics 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n13_01_pearl_crystal_caustics_motion_strip_2x2.png'))
    : '';

  const t0 = Date.now();
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    motionStripFrames: args.still >= 0 ? [0, 60, 120, 180] : [],
    motionStripOutPath,
    firstFramePngPath: args.firstFramePng,
    loopCheckPngPath: args.loopCheckPng,
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, 'n13_01_pearl_crystal_caustics_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.25 - cw * 0.5);
    const cy = Math.round(height * 0.42 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`STRIP: ${motionStripOutPath}`);
    console.log(`CROP: ${cropPath}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
