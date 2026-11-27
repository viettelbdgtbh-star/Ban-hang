/**
 * Pháo hoa nhẹ trên một canvas phủ toàn màn hình (không chặn chuột).
 * Mỗi sản phẩm có một kiểu riêng: 12 hình dạng x 8 bảng màu = 24 tổ hợp khác nhau,
 * đủ để 24 sản phẩm trong danh mục không trùng nhau.
 */

type Particle = {
  x: number; y: number; vx: number; vy: number;
  life: number; max: number; color: string; size: number;
  gravity: number; drag: number; trail: boolean; twinkle: boolean;
  px: number; py: number;
};
type Rocket = { x: number; y: number; tx: number; ty: number; t: number; dur: number; sx: number; sy: number; style: number; palette: string[] };

export const PALETTES: string[][] = [
  ["#0A5CC2", "#3F8CFF", "#1E40AF"],                       // xanh thương hiệu
  ["#F28C28", "#FF6B00", "#FFB13B"],                       // cam
  ["#E11D48", "#F59E0B", "#FB923C"],                       // đỏ vàng
  ["#059669", "#10B981", "#0891B2"],                       // xanh ngọc
  ["#9333EA", "#DB2777", "#C026D3"],                       // tím hồng
  ["#EF4444", "#F59E0B", "#22C55E", "#3B82F6", "#A855F7"], // cầu vồng
  ["#D4A017", "#B8860B", "#F2C14E"],                       // vàng kim
  ["#0EA5E9", "#2563EB", "#06B6D4"],                       // xanh băng
];

export const STYLE_NAMES = [
  "Mẫu đơn", "Cúc vạn thọ", "Vòng tròn", "Vòng đôi", "Trái tim", "Ngôi sao",
  "Liễu rủ", "Kim tuyến", "Cây cọ", "Xoắn ốc", "Nổ chùm", "Kim cương",
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[(Math.random() * a.length) | 0];

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let parts: Particle[] = [];
let rockets: Rocket[] = [];
let raf = 0;
let lastT = 0;
const MAX = 1400;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: "60" });
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  resize();
  window.addEventListener("resize", resize);
}
function resize() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function add(p: Partial<Particle> & { x: number; y: number; vx: number; vy: number; color: string }) {
  if (parts.length >= MAX) return;
  const max = p.max ?? rand(55, 80);
  parts.push({ life: max, max, size: 2.8, gravity: 0.05, drag: 0.965, trail: false, twinkle: false, px: p.x, py: p.y, ...p });
}

/** Tạo vụ nổ tại (x, y) theo kiểu `style` và bảng màu `pal`. Vận tốc tính theo px/khung hình 60fps. */
function explode(x: number, y: number, style: number, pal: string[]) {
  const S = (Math.min(1, innerWidth / 900) * 0.35 + 0.75) * 1.3; // co nhỏ trên màn hình hẹp
  const radial = (n: number, sp: () => number, o: Partial<Particle> = {}, colorAt?: (i: number) => string) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05), s = sp() * S;
      add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, color: colorAt ? colorAt(i) : pick(pal), ...o });
    }
  };
  const shape = (pts: [number, number][], scale: number, o: Partial<Particle> = {}) => {
    pts.forEach(([px, py], i) => add({ x, y, vx: px * scale * S, vy: py * scale * S, color: pal[i % pal.length], drag: 0.95, gravity: 0.02, max: rand(60, 75), ...o }));
  };
  switch (style % 12) {
    case 0: radial(70, () => rand(1.2, 4.6)); break;                                         // mẫu đơn
    case 1: radial(80, () => rand(3.2, 4.6), { trail: true, max: rand(70, 90), size: 2.2 }); break; // cúc
    case 2: radial(56, () => 4, { gravity: 0.025, drag: 0.955 }); break;                     // vòng tròn
    case 3: radial(44, () => 4.8, { gravity: 0.025, drag: 0.955 }, () => pal[0]);            // vòng đôi
            radial(32, () => 2.6, { gravity: 0.025, drag: 0.955 }, () => pal[1 % pal.length]); break;
    case 4: { // trái tim
      const pts: [number, number][] = [];
      for (let i = 0; i < 60; i++) { const t = (i / 60) * Math.PI * 2; pts.push([16 * Math.sin(t) ** 3 / 16, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]); }
      shape(pts, 4.4); break;
    }
    case 5: { // ngôi sao 5 cánh
      const v: [number, number][] = [];
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 0.42 : 1; v.push([Math.cos(a) * r, Math.sin(a) * r]); }
      const pts: [number, number][] = [];
      for (let k = 0; k < 10; k++) { const [ax, ay] = v[k], [bx, by] = v[(k + 1) % 10]; for (let j = 0; j < 7; j++) pts.push([ax + (bx - ax) * j / 7, ay + (by - ay) * j / 7]); }
      shape(pts, 4.6); break;
    }
    case 6: radial(60, () => rand(1.5, 3.4), { trail: true, gravity: 0.035, drag: 0.975, max: rand(100, 130), size: 2 }); break; // liễu rủ
    case 7: radial(80, () => rand(1, 4.2), { twinkle: true, size: 2.6, max: rand(70, 100) }); break; // kim tuyến
    case 8: for (let k = 0; k < 7; k++) { // cây cọ
              const a = -Math.PI / 2 + (k - 3) * 0.48, c = pal[k % pal.length];
              for (let j = 0; j < 7; j++) { const s = (2 + j * 0.55) * S; add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, color: c, trail: true, size: 3.2 - j * 0.2, gravity: 0.06, max: 80 }); }
            } break;
    case 9: for (let i = 0; i < 72; i++) { // xoắn ốc
              const a = i * 0.42, s = (0.6 + i * 0.055) * S;
              add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, color: pal[i % pal.length], gravity: 0.015, drag: 0.96, max: 70 });
            } break;
    case 10: // nổ chùm: một vụ chính + 3 vụ nhỏ quanh
      radial(36, () => rand(1, 3));
      for (let k = 0; k < 3; k++) { const a = rand(0, Math.PI * 2), d = rand(30, 55) * S; setTimeout(() => {
        for (let i = 0; i < 22; i++) { const b = (i / 22) * Math.PI * 2, s = rand(1, 2.4) * S; add({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, vx: Math.cos(b) * s, vy: Math.sin(b) * s, color: pal[k % pal.length], max: 45 }); }
        start();
      }, 140 + k * 110); }
      break;
    case 11: { // kim cương (hình thoi)
      const v: [number, number][] = [[0, -1.15], [0.8, 0], [0, 1.15], [-0.8, 0]];
      const pts: [number, number][] = [];
      for (let k = 0; k < 4; k++) { const [ax, ay] = v[k], [bx, by] = v[(k + 1) % 4]; for (let j = 0; j < 13; j++) pts.push([ax + (bx - ax) * j / 13, ay + (by - ay) * j / 13]); }
      shape(pts, 4.2); radial(14, () => rand(0.5, 1.5), { max: 50 }, () => pal[0]); break;
    }
  }
  // chớp sáng ở tâm
  add({ x, y, vx: 0, vy: 0, color: pal[0], size: 7 * S, gravity: 0, max: 10, drag: 1 });
}

function frame(t: number) {
  if (!ctx || !canvas) return;
  const dt = Math.min(3, lastT ? (t - lastT) / 16.67 : 1); lastT = t;
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  rockets = rockets.filter((r) => {
    r.t += dt * 16.67;
    const k = Math.min(1, r.t / r.dur), e = 1 - (1 - k) ** 3;
    const nx = r.sx + (r.tx - r.sx) * e, ny = r.sy + (r.ty - r.sy) * e;
    ctx!.strokeStyle = r.palette[0]; ctx!.lineWidth = 2; ctx!.lineCap = "round";
    ctx!.beginPath(); ctx!.moveTo(r.x, r.y + 6); ctx!.lineTo(nx, ny); ctx!.stroke();
    if (Math.random() < 0.6) add({ x: nx, y: ny, vx: rand(-0.4, 0.4), vy: rand(0.3, 1), color: pick(r.palette), size: 1.8, max: 18 });
    r.x = nx; r.y = ny;
    if (k >= 1) { explode(r.tx, r.ty, r.style, r.palette); return false; }
    return true;
  });

  for (const p of parts) {
    p.px = p.x; p.py = p.y;
    const d = Math.pow(p.drag, dt);
    p.vx *= d; p.vy = p.vy * d + p.gravity * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.life -= dt;
    const a = Math.max(0, p.life / p.max);
    if (p.twinkle && Math.random() < 0.35) continue;
    ctx.globalAlpha = a;
    if (p.trail) {
      ctx.strokeStyle = p.color; ctx.lineWidth = p.size; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(p.px - p.vx * 2.5, p.py - p.vy * 2.5); ctx.lineTo(p.x, p.y); ctx.stroke();
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.4, p.size * (0.4 + a * 0.6)), 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  parts = parts.filter((p) => p.life > 0);

  if (parts.length || rockets.length) raf = requestAnimationFrame(frame);
  else { raf = 0; lastT = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}
function start() { if (!raf) raf = requestAnimationFrame(frame); }

/** Kiểu pháo hoa ổn định cho một sản phẩm (theo số thứ tự). */
export function styleFor(key: number) {
  const i = Math.abs(key);
  return { style: i % 12, palette: PALETTES[i % PALETTES.length] };
}

/** Bắn một quả pháo: bay lên từ (fromX, fromY) rồi nổ tại (x, y). */
export function launch(x: number, y: number, key: number, fromY?: number) {
  ensureCanvas();
  const { style, palette } = styleFor(key);
  if (fromY == null || fromY - y < 40) explode(x, y, style, palette);
  else rockets.push({ x, y: fromY, sx: x, sy: fromY, tx: x, ty: y, t: 0, dur: Math.min(380, 160 + (fromY - y) * 1.2), style, palette });
  start();
}

/** Tia lấp lánh nhỏ đi theo con trỏ khi đang di chuột trên thẻ. */
export function sparkle(x: number, y: number, key: number) {
  ensureCanvas();
  const pal = styleFor(key).palette;
  for (let i = 0; i < 2; i++) add({ x, y, vx: rand(-0.8, 0.8), vy: rand(-0.8, 0.4), color: pick(pal), size: rand(1.6, 2.6), gravity: 0.04, max: rand(22, 34) });
  start();
}
