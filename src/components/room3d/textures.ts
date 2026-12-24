import * as THREE from "three";

/** small deterministic random so textures look the same every load */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function make(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** matte painted wall: flat colour with fine grain and soft uneven patches */
export function paintTexture(base: string, repeat: [number, number]) {
  const r = rng(11);
  const t = make(512, 512, (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = r() * w;
      const y = r() * h;
      const rad = 80 + r() * 160;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      const c = r() > 0.5 ? "255,255,255" : "0,0,0";
      gr.addColorStop(0, `rgba(${c},0.035)`);
      gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    }
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
      g.fillRect(r() * w, r() * h, 1.5, 1.5);
    }
  });
  t.repeat.set(...repeat);
  return t;
}

/** oak with long grain, growth rings and the odd knot */
export function woodTexture(base: string, repeat: [number, number] = [1, 1], seed = 3) {
  const r = rng(seed);
  const t = make(1024, 256, (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      const a = 0.04 + Math.abs(Math.sin(y * 0.11 + r() * 0.6)) * 0.07;
      g.fillStyle = `rgba(60,35,10,${a})`;
      g.fillRect(0, y, w, 1);
    }
    for (let i = 0; i < 70; i++) {
      const y0 = r() * h;
      g.strokeStyle = `rgba(70,40,12,${0.05 + r() * 0.1})`;
      g.lineWidth = 0.6 + r() * 1.4;
      g.beginPath();
      g.moveTo(0, y0);
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y0 + Math.sin(x * 0.012 + i) * (3 + r() * 5));
      g.stroke();
    }
    for (let i = 0; i < 3; i++) {
      const x = r() * w;
      const y = r() * h;
      const gr = g.createRadialGradient(x, y, 0, x, y, 16 + r() * 10);
      gr.addColorStop(0, "rgba(60,32,8,0.45)");
      gr.addColorStop(1, "rgba(60,32,8,0)");
      g.fillStyle = gr;
      g.fillRect(x - 40, y - 40, 80, 80);
    }
  });
  t.repeat.set(...repeat);
  return t;
}

/** large stone-effect floor tiles with grout lines and veining */
export function tileTexture(repeat: [number, number]) {
  const r = rng(29);
  const t = make(1024, 1024, (g, w, h) => {
    const n = 4;
    const s = w / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const l = 82 + r() * 6;
        g.fillStyle = `hsl(36 22% ${l}%)`;
        g.fillRect(i * s, j * s, s, s);
        for (let k = 0; k < 5; k++) {
          g.strokeStyle = `rgba(120,100,80,${0.05 + r() * 0.07})`;
          g.lineWidth = 0.8 + r() * 1.5;
          g.beginPath();
          const x0 = i * s + r() * s;
          const y0 = j * s + r() * s;
          g.moveTo(x0, y0);
          g.bezierCurveTo(x0 + 60 * (r() - 0.5), y0 + 90, x0 + 110 * (r() - 0.5), y0 + 160, x0 + 80 * (r() - 0.5), y0 + 240);
          g.stroke();
        }
      }
    }
    g.strokeStyle = "rgba(150,132,108,0.95)";
    g.lineWidth = 5;
    for (let i = 0; i <= n; i++) {
      g.beginPath();
      g.moveTo(i * s, 0);
      g.lineTo(i * s, h);
      g.moveTo(0, i * s);
      g.lineTo(w, i * s);
      g.stroke();
    }
  });
  t.repeat.set(...repeat);
  return t;
}

/** a vinyl record: fine grooves, a soft sheen and a red label */
export function vinylTexture() {
  return make(512, 512, (g, w, h) => {
    g.fillStyle = "#101114";
    g.beginPath();
    g.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
    g.fill();
    for (let rad = 150; rad < 250; rad += 2.2) {
      g.strokeStyle = `rgba(255,255,255,${0.03 + ((rad * 7) % 5) * 0.008})`;
      g.lineWidth = 0.8;
      g.beginPath();
      g.arc(w / 2, h / 2, rad, 0, Math.PI * 2);
      g.stroke();
    }
    const sheen = (a0: number, a1: number, op: number) => {
      g.fillStyle = `rgba(255,255,255,${op})`;
      g.beginPath();
      g.moveTo(w / 2, h / 2);
      g.arc(w / 2, h / 2, 250, a0, a1);
      g.closePath();
      g.fill();
    };
    sheen(-0.5, -0.1, 0.08);
    sheen(Math.PI - 0.5, Math.PI - 0.1, 0.06);
    g.fillStyle = "#c0392b";
    g.beginPath();
    g.arc(w / 2, h / 2, 82, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#f6efdf";
    g.beginPath();
    g.arc(w / 2 + 40, h / 2, 9, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#1a1a1a";
    g.beginPath();
    g.arc(w / 2, h / 2, 7, 0, Math.PI * 2);
    g.fill();
  });
}

/** a round woven rug with soft rings */
export function rugTexture() {
  return make(512, 512, (g, w, h) => {
    g.fillStyle = "#b9c4b0";
    g.fillRect(0, 0, w, h);
    const rings: [number, string][] = [[250, "#b9c4b0"], [225, "#f1ead9"], [205, "#9fb09a"], [150, "#b9c4b0"], [128, "#e9dfc7"], [90, "#a8b8a2"]];
    for (const [rad, col] of rings) {
      g.fillStyle = col;
      g.beginPath();
      g.arc(w / 2, h / 2, rad, 0, Math.PI * 2);
      g.fill();
    }
    const r = rng(5);
    for (let i = 0; i < 14000; i++) {
      g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)";
      g.fillRect(r() * w, r() * h, 2, 2);
    }
  });
}

/** soft glow blob (used for steam and the TV backlight) */
export function glowTexture() {
  return make(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.4, "rgba(255,255,255,0.35)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, false);
}

/** the window's view: sky gradient + skyline; `night` adds stars, a moon and lit windows */
export function skyTexture(night: boolean) {
  const r = rng(night ? 41 : 43);
  return make(512, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    if (night) {
      gr.addColorStop(0, "#050a1a");
      gr.addColorStop(1, "#22355e");
    } else {
      gr.addColorStop(0, "#6fb2ec");
      gr.addColorStop(1, "#dcecf9");
    }
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    if (night) {
      for (let i = 0; i < 70; i++) {
        g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`;
        g.fillRect(r() * w, r() * h * 0.6, 1.6, 1.6);
      }
      g.fillStyle = "#f4f1e3";
      g.beginPath();
      g.arc(w * 0.28, h * 0.2, 26, 0, Math.PI * 2);
      g.fill();
    } else {
      const sun = g.createRadialGradient(w * 0.7, h * 0.22, 0, w * 0.7, h * 0.22, 140);
      sun.addColorStop(0, "rgba(255,248,210,1)");
      sun.addColorStop(0.25, "rgba(255,244,190,0.7)");
      sun.addColorStop(1, "rgba(255,244,190,0)");
      g.fillStyle = sun;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++) {
        g.fillStyle = "rgba(255,255,255,0.55)";
        g.beginPath();
        g.ellipse(60 + r() * 400, 120 + r() * 260, 70 + r() * 40, 18 + r() * 8, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
    // skyline in two layers
    for (let layer = 0; layer < 2; layer++) {
      let x = -10;
      while (x < w) {
        const bw = 36 + r() * 52;
        const bh = (layer === 0 ? 260 : 170) + r() * (layer === 0 ? 300 : 160);
        g.fillStyle = night ? (layer === 0 ? "#0b1326" : "#141f38") : layer === 0 ? "#8da3bd" : "#b4c5d8";
        g.fillRect(x, h - bh, bw, bh);
        if (night && layer === 0) {
          for (let wy = h - bh + 14; wy < h - 12; wy += 22) {
            for (let wx = x + 8; wx < x + bw - 10; wx += 16) {
              if (r() > 0.55) {
                g.fillStyle = r() > 0.2 ? "#ffd978" : "#bfe3ff";
                g.fillRect(wx, wy, 7, 10);
              }
            }
          }
        }
        x += bw + 4;
      }
    }
  });
}
